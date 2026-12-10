-- ==========================================================
-- CareviaEGT — Supabase schema
-- شغّل الملف ده كله مرة واحدة من SQL Editor في مشروع Supabase.
-- بيعمل: الجداول + الصلاحيات (RLS) + التريجرز + التحديث اللحظي.
-- ==========================================================

-- ---------- 1) الملفات الشخصية ----------
create table if not exists public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  name        text not null,
  email       text not null,
  phone       text,
  role        text not null check (role in ('patient','doctor','hospital','pharmacy','laboratory','radiology','admin')),
  status      text not null default 'approved' check (status in ('pending','approved','rejected')),
  entity_id   int,
  created_at  timestamptz not null default now()
);

-- ---------- 2) الحجوزات ----------
create table if not exists public.bookings (
  id           uuid primary key default gen_random_uuid(),
  number       text unique not null,
  patient_id   uuid not null references public.profiles(id) on delete cascade,
  patient_name text not null,
  patient_phone text not null,
  provider_id  uuid references public.profiles(id) on delete set null,
  entity_id    int not null,
  entity_name  text not null,
  kind         text not null,
  date         date not null,
  time         text not null,
  status       text not null default 'pending' check (status in ('pending','confirmed','rejected','cancelled','completed')),
  extra        text,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

-- منع حجز نفس الميعاد عند نفس الجهة مرتين (إلا لو الحجز ملغي)
create unique index if not exists bookings_slot_unique
  on public.bookings (provider_id, date, time)
  where status <> 'cancelled';

create index if not exists bookings_patient_idx on public.bookings (patient_id, created_at desc);
create index if not exists bookings_provider_idx on public.bookings (provider_id, created_at desc);

-- ---------- 3) الرسائل (محادثة لكل حجز) ----------
create table if not exists public.messages (
  id          uuid primary key default gen_random_uuid(),
  booking_id  uuid not null references public.bookings(id) on delete cascade,
  sender_id   uuid not null references public.profiles(id) on delete cascade,
  sender_role text not null check (sender_role in ('patient','provider')),
  body        text not null check (char_length(body) between 1 and 2000),
  created_at  timestamptz not null default now()
);
create index if not exists messages_booking_idx on public.messages (booking_id, created_at);

-- ---------- 4) التقييمات ----------
create table if not exists public.reviews (
  id          uuid primary key default gen_random_uuid(),
  booking_id  uuid unique not null references public.bookings(id) on delete cascade,
  provider_id uuid references public.profiles(id) on delete set null,
  patient_id  uuid not null references public.profiles(id) on delete cascade,
  entity_id   int not null,
  kind        text not null,
  entity_name text not null,
  stars       int not null check (stars between 1 and 5),
  body        text not null check (char_length(body) between 5 and 1000),
  created_at  timestamptz not null default now()
);
create index if not exists reviews_entity_idx on public.reviews (entity_id, kind);

-- ---------- 5) مواعيد عمل الجهات ----------
create table if not exists public.provider_schedule (
  provider_id  uuid primary key references public.profiles(id) on delete cascade,
  closed_days  date[] not null default '{}',
  closed_slots text[] not null default '{}',
  updated_at   timestamptz not null default now()
);

-- ---------- 6) المفضلة ----------
create table if not exists public.favorites (
  user_id   uuid not null references public.profiles(id) on delete cascade,
  kind      text not null,
  entity_id int not null,
  name      text,
  href      text,
  created_at timestamptz not null default now(),
  primary key (user_id, kind, entity_id)
);

-- ---------- 7) الإشعارات ----------
create table if not exists public.notifications (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references public.profiles(id) on delete cascade,
  title      text not null,
  body       text,
  kind       text,
  ref        text,
  read       boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists notifications_user_idx on public.notifications (user_id, created_at desc);

-- ==========================================================
-- دوال مساعدة
-- ==========================================================
create or replace function public.my_role()
returns text language sql stable security definer set search_path = public as $$
  select role from public.profiles where id = auth.uid();
$$;

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select coalesce((select role = 'admin' from public.profiles where id = auth.uid()), false);
$$;

-- إنشاء ملف شخصي تلقائيًا بعد التسجيل
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, name, email, phone, role, status, entity_id)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'name', split_part(new.email, '@', 1)),
    new.email,
    new.raw_user_meta_data->>'phone',
    case when new.raw_user_meta_data->>'role' in ('doctor','hospital','pharmacy','laboratory','radiology')
         then new.raw_user_meta_data->>'role' else 'patient' end,
    'approved',
    case when new.raw_user_meta_data->>'role' in ('doctor','hospital','pharmacy','laboratory','radiology')
         then coalesce(nullif(new.raw_user_meta_data->>'entity_id','')::int, 1) else null end
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- إشعار الجهة عند حجز جديد
create or replace function public.notify_new_booking()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.provider_id is not null then
    insert into public.notifications (user_id, title, body, kind, ref)
    values (new.provider_id, 'حجز جديد رقم ' || new.number,
            new.patient_name || ' — ' || new.date || ' ' || new.time, 'booking', new.id::text);
  end if;
  return new;
end;
$$;

drop trigger if exists on_booking_created on public.bookings;
create trigger on_booking_created
  after insert on public.bookings
  for each row execute function public.notify_new_booking();

-- إشعار المريض عند تغيير حالة الحجز
create or replace function public.notify_booking_status()
returns trigger language plpgsql security definer set search_path = public as $$
declare label text;
begin
  if new.status = old.status then return new; end if;
  label := case new.status
    when 'confirmed' then 'تم تأكيد الحجز'
    when 'rejected'  then 'تم رفض الحجز'
    when 'cancelled' then 'تم إلغاء الحجز'
    when 'completed' then 'تم إكمال الحجز'
    else 'تحديث على الحجز' end;
  insert into public.notifications (user_id, title, body, kind, ref)
  values (new.patient_id, label || ' ' || new.number, new.entity_name, 'booking', new.id::text);
  return new;
end;
$$;

drop trigger if exists on_booking_status on public.bookings;
create trigger on_booking_status
  after update on public.bookings
  for each row execute function public.notify_booking_status();

-- إشعار الطرف التاني عند وصول رسالة
create or replace function public.notify_new_message()
returns trigger language plpgsql security definer set search_path = public as $$
declare b record;
begin
  select * into b from public.bookings where id = new.booking_id;
  if new.sender_role = 'patient' then
    if b.provider_id is not null then
      insert into public.notifications (user_id, title, body, kind, ref)
      values (b.provider_id, 'رسالة من ' || b.patient_name, left(new.body, 60), 'message', b.id::text);
    end if;
  else
    insert into public.notifications (user_id, title, body, kind, ref)
    values (b.patient_id, 'رسالة من ' || b.entity_name, left(new.body, 60), 'message', b.id::text);
  end if;
  return new;
end;
$$;

drop trigger if exists on_message_created on public.messages;
create trigger on_message_created
  after insert on public.messages
  for each row execute function public.notify_new_message();

-- ==========================================================
-- حراسة التعديلات (عشان محدش يغيّر دوره أو يزوّر حجز)
-- ==========================================================
create or replace function public.guard_profile_update()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if public.is_admin() then return new; end if;
  if new.role is distinct from old.role or new.status is distinct from old.status
     or new.entity_id is distinct from old.entity_id or new.email is distinct from old.email then
    raise exception 'مش مسموح تغيّر الدور أو الحالة أو البريد';
  end if;
  return new;
end;
$$;
drop trigger if exists guard_profile on public.profiles;
create trigger guard_profile before update on public.profiles
  for each row execute function public.guard_profile_update();

create or replace function public.guard_booking_update()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if public.is_admin() then return new; end if;
  if new.patient_id is distinct from old.patient_id or new.provider_id is distinct from old.provider_id
     or new.number is distinct from old.number or new.entity_id is distinct from old.entity_id
     or new.kind is distinct from old.kind or new.date is distinct from old.date
     or new.time is distinct from old.time or new.patient_name is distinct from old.patient_name then
    raise exception 'مش مسموح تعدّل بيانات الحجز';
  end if;
  if auth.uid() = old.provider_id then
    return new; -- الجهة تغيّر الحالة بس
  end if;
  -- المريض: يلغي حجزه بس
  if new.status is distinct from old.status and new.status <> 'cancelled' then
    raise exception 'المريض يقدر يلغي الحجز بس';
  end if;
  return new;
end;
$$;
drop trigger if exists guard_booking on public.bookings;
create trigger guard_booking before update on public.bookings
  for each row execute function public.guard_booking_update();

-- تثبيت provider_id على الجهة الحقيقية بدل ما العميل يحدده
create or replace function public.set_booking_provider()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  select id into new.provider_id from public.profiles
   where role = new.kind and entity_id = new.entity_id limit 1;
  new.status := 'pending';
  return new;
end;
$$;
drop trigger if exists set_provider on public.bookings;
create trigger set_provider before insert on public.bookings
  for each row execute function public.set_booking_provider();

-- ==========================================================
-- الصلاحيات (RLS)
-- ==========================================================
alter table public.profiles          enable row level security;
alter table public.bookings          enable row level security;
alter table public.messages          enable row level security;
alter table public.reviews           enable row level security;
alter table public.provider_schedule enable row level security;
alter table public.favorites         enable row level security;
alter table public.notifications     enable row level security;

-- profiles: كل واحد بيشوف ملفه، والإدارة بتشوف الكل
drop policy if exists profiles_select on public.profiles;
create policy profiles_select on public.profiles for select
  using (id = auth.uid() or public.is_admin());

drop policy if exists profiles_update on public.profiles;
create policy profiles_update on public.profiles for update
  using (id = auth.uid() or public.is_admin())
  with check (id = auth.uid() or public.is_admin());

-- بيانات الجهات العامة (بدون بريد/موبايل) للعرض في صفحات التفاصيل
create or replace view public.public_providers as
  select id, name, role, entity_id, status from public.profiles
  where role in ('doctor','hospital','pharmacy','laboratory','radiology');
grant select on public.public_providers to anon, authenticated;

-- bookings
drop policy if exists bookings_select on public.bookings;
create policy bookings_select on public.bookings for select
  using (patient_id = auth.uid() or provider_id = auth.uid() or public.is_admin());

drop policy if exists bookings_insert on public.bookings;
create policy bookings_insert on public.bookings for insert
  with check (patient_id = auth.uid());

drop policy if exists bookings_update on public.bookings;
create policy bookings_update on public.bookings for update
  using (patient_id = auth.uid() or provider_id = auth.uid() or public.is_admin())
  with check (patient_id = auth.uid() or provider_id = auth.uid() or public.is_admin());

-- messages: أطراف الحجز بس
drop policy if exists messages_select on public.messages;
create policy messages_select on public.messages for select
  using (exists (select 1 from public.bookings b where b.id = booking_id
                 and (b.patient_id = auth.uid() or b.provider_id = auth.uid())) or public.is_admin());

drop policy if exists messages_insert on public.messages;
create policy messages_insert on public.messages for insert
  with check (sender_id = auth.uid()
              and exists (select 1 from public.bookings b where b.id = booking_id
                          and ((sender_role = 'patient' and b.patient_id = auth.uid())
                            or (sender_role = 'provider' and b.provider_id = auth.uid()))));

-- reviews: القراءة للكل (بتظهر على صفحة الجهة)، والكتابة لصاحب حجز مكتمل
drop policy if exists reviews_select on public.reviews;
create policy reviews_select on public.reviews for select using (true);

drop policy if exists reviews_insert on public.reviews;
create policy reviews_insert on public.reviews for insert
  with check (patient_id = auth.uid()
              and exists (select 1 from public.bookings b where b.id = booking_id
                          and b.patient_id = auth.uid() and b.status = 'completed'
                          and b.entity_id = reviews.entity_id and b.kind = reviews.kind));

drop policy if exists reviews_delete on public.reviews;
create policy reviews_delete on public.reviews for delete using (public.is_admin());

-- provider_schedule: القراءة للكل (صفحة الحجز محتاجاها)، والكتابة لصاحبها
drop policy if exists schedule_select on public.provider_schedule;
create policy schedule_select on public.provider_schedule for select using (true);

drop policy if exists schedule_write on public.provider_schedule;
create policy schedule_write on public.provider_schedule for all
  using (provider_id = auth.uid()) with check (provider_id = auth.uid());

-- favorites
drop policy if exists favorites_all on public.favorites;
create policy favorites_all on public.favorites for all
  using (user_id = auth.uid()) with check (user_id = auth.uid());

-- notifications
drop policy if exists notifications_select on public.notifications;
create policy notifications_select on public.notifications for select
  using (user_id = auth.uid());

drop policy if exists notifications_update on public.notifications;
create policy notifications_update on public.notifications for update
  using (user_id = auth.uid()) with check (user_id = auth.uid());


-- ==========================================================
-- النسخة ٧: مخزون الصيدليات (اللي المرضى بيدوروا عليه بالاسم)
-- ==========================================================
create table if not exists public.pharmacy_stock (
  id uuid primary key default gen_random_uuid(),
  pharmacy_id int not null,
  medicine_name text not null,
  quantity int not null default 0 check (quantity >= 0),
  price numeric(10,2) not null default 0,
  updated_at timestamptz not null default now(),
  unique (pharmacy_id, medicine_name)
);
create index if not exists pharmacy_stock_medicine_idx on public.pharmacy_stock (lower(medicine_name));

alter table public.pharmacy_stock enable row level security;

drop policy if exists pharmacy_stock_read on public.pharmacy_stock;
create policy pharmacy_stock_read on public.pharmacy_stock for select using (true);

drop policy if exists pharmacy_stock_write on public.pharmacy_stock;
create policy pharmacy_stock_write on public.pharmacy_stock for all
  using (exists (
    select 1 from public.providers p
    where p.user_id = auth.uid() and p.role = 'pharmacy' and p.entity_id = pharmacy_stock.pharmacy_id
  ))
  with check (exists (
    select 1 from public.providers p
    where p.user_id = auth.uid() and p.role = 'pharmacy' and p.entity_id = pharmacy_stock.pharmacy_id
  ));

-- ==========================================================
-- التحديث اللحظي (Realtime)
-- ==========================================================
alter publication supabase_realtime add table public.bookings;
alter publication supabase_realtime add table public.messages;
alter publication supabase_realtime add table public.notifications;
alter publication supabase_realtime add table public.reviews;
alter publication supabase_realtime add table public.pharmacy_stock;
