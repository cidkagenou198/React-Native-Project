-- A6: CampusStore schema. Run ONCE in the Supabase SQL Editor (own dev project).
-- One category has many products (one-to-many): products.category_id -> category.id

create table public.category (
  id         bigint generated always as identity primary key,
  name       text not null unique,
  image      text not null,
  created_at timestamptz not null default now()
);

create table public.products (
  id           bigint generated always as identity primary key,
  name         text not null,
  image        text not null,
  quantity     text not null,                       -- pack size, e.g. '500 ml'
  price        numeric(10,2) not null check (price >= 0),
  category_id  bigint not null references public.category (id) on delete restrict,
  stock        integer not null default 0 check (stock >= 0),
  is_available boolean not null default true,
  created_at   timestamptz not null default now()
);

create index products_category_id_idx on public.products (category_id);

-- RLS on; no write policies are created anywhere in this project.
alter table public.category enable row level security;
alter table public.products enable row level security;

-- Controlled constraint tests (run separately; each should FAIL):
-- insert into public.products (name,image,quantity,price,category_id) values ('x','https://x.y','1',-5,1);      -- negative price
-- insert into public.products (name,image,quantity,price,category_id) values ('x','https://x.y','1',5,999999);  -- invalid category
-- delete from public.category where id = (select min(id) from public.category);                                 -- FK restrict
