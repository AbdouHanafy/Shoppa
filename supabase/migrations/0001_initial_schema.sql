-- Shoppa MVP schema
-- Run this file in the Supabase SQL editor.

create extension if not exists "pgcrypto";

create table if not exists public.shops (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  slug text not null unique,
  slogan text,
  description text,
  template text not null default 'modern' check (template in ('modern', 'classic', 'bold')),
  primary_color text not null default '#FF2D78',
  logo_url text,
  banner_url text,
  custom_domain text unique,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  shop_id uuid not null references public.shops(id) on delete cascade,
  name text not null,
  description text,
  price numeric(10, 3) not null check (price >= 0),
  stock integer not null default 0 check (stock >= 0),
  images text[] not null default '{}',
  category text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  shop_id uuid not null references public.shops(id) on delete cascade,
  customer_name text not null,
  customer_phone text not null,
  customer_address text not null,
  customer_city text not null,
  items jsonb not null,
  total numeric(10, 3) not null check (total >= 0),
  payment_method text not null check (payment_method in ('konnect', 'paymee', 'cod')),
  payment_status text not null default 'pending' check (payment_status in ('pending', 'paid', 'failed')),
  order_status text not null default 'new' check (order_status in ('new', 'confirmed', 'shipped', 'delivered', 'cancelled')),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists shops_user_id_idx on public.shops(user_id);
create index if not exists shops_slug_idx on public.shops(slug);
create index if not exists products_shop_id_idx on public.products(shop_id);
create index if not exists orders_shop_id_idx on public.orders(shop_id);
create index if not exists orders_created_at_idx on public.orders(created_at desc);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists shops_set_updated_at on public.shops;
create trigger shops_set_updated_at
before update on public.shops
for each row execute function public.set_updated_at();

drop trigger if exists products_set_updated_at on public.products;
create trigger products_set_updated_at
before update on public.products
for each row execute function public.set_updated_at();

drop trigger if exists orders_set_updated_at on public.orders;
create trigger orders_set_updated_at
before update on public.orders
for each row execute function public.set_updated_at();

alter table public.shops enable row level security;
alter table public.products enable row level security;
alter table public.orders enable row level security;

drop policy if exists "shop_owner_all" on public.shops;
create policy "shop_owner_all"
on public.shops
for all
using (user_id = auth.uid())
with check (user_id = auth.uid());

drop policy if exists "shop_public_read" on public.shops;
create policy "shop_public_read"
on public.shops
for select
using (is_active = true);

drop policy if exists "product_owner_all" on public.products;
create policy "product_owner_all"
on public.products
for all
using (
  shop_id in (
    select id from public.shops where user_id = auth.uid()
  )
)
with check (
  shop_id in (
    select id from public.shops where user_id = auth.uid()
  )
);

drop policy if exists "product_public_read" on public.products;
create policy "product_public_read"
on public.products
for select
using (
  is_active = true
  and shop_id in (
    select id from public.shops where is_active = true
  )
);

drop policy if exists "order_owner_all" on public.orders;
create policy "order_owner_all"
on public.orders
for all
using (
  shop_id in (
    select id from public.shops where user_id = auth.uid()
  )
)
with check (
  shop_id in (
    select id from public.shops where user_id = auth.uid()
  )
);

drop policy if exists "order_public_insert" on public.orders;
create policy "order_public_insert"
on public.orders
for insert
with check (
  shop_id in (
    select id from public.shops where is_active = true
  )
);
