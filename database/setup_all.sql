-- CampusStore: run this ONCE in a NEW Supabase project (SQL Editor).
-- It is schema.sql + seed.sql + permissions.sql combined. Do not run it twice.

-- ===== schema.sql =====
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


-- ===== seed.sql =====
-- A7: Seed data. Run ONCE. Category IDs are resolved by name (never assumed sequential).
-- Images are TEMPORARY raster placeholders (picsum.photos), replace with real photos later.

insert into public.category (name, image) values
  ('Stationery',      'https://picsum.photos/seed/stationery/300/300'),
  ('Snacks',          'https://picsum.photos/seed/snacks/300/300'),
  ('Study Gear',      'https://picsum.photos/seed/studygear/300/300'),
  ('Bottles',         'https://picsum.photos/seed/bottles/300/300'),
  ('Room Essentials', 'https://picsum.photos/seed/roomessentials/300/300');

insert into public.products (category_id, name, image, quantity, price, stock)
select c.id, v.name, v.image, v.quantity, v.price, v.stock
from (values
  ('Stationery','Ruled Notebook A4',        'https://picsum.photos/seed/notebook/300/300',    '180 pages',   60, 40),
  ('Stationery','Gel Pens Pack',            'https://picsum.photos/seed/gelpens/300/300',     'Pack of 10',  90, 60),
  ('Stationery','Highlighter Set',          'https://picsum.photos/seed/highlighter/300/300', 'Pack of 5',   75, 30),
  ('Stationery','Sticky Notes Cube',        'https://picsum.photos/seed/stickynotes/300/300', '400 sheets',  55, 25),
  ('Snacks','Roasted Peanut Chikki',        'https://picsum.photos/seed/chikki/300/300',      '100 g',       35, 80),
  ('Snacks','Oats & Honey Granola Bar',     'https://picsum.photos/seed/granola/300/300',     'Box of 6',   120, 35),
  ('Snacks','Masala Makhana',               'https://picsum.photos/seed/makhana/300/300',     '60 g',        80, 45),
  ('Study Gear','Foldable Laptop Stand',    'https://picsum.photos/seed/laptopstand/300/300', '1 piece',    649, 15),
  ('Study Gear','Clip-on Study Lamp',       'https://picsum.photos/seed/studylamp/300/300',   '1 piece',    399, 20),
  ('Study Gear','Scientific Calculator',    'https://picsum.photos/seed/calculator/300/300',  '1 piece',    799, 12),
  ('Bottles','Steel Water Bottle',          'https://picsum.photos/seed/steelbottle/300/300', '750 ml',     299, 30),
  ('Bottles','Insulated Flask',             'https://picsum.photos/seed/flask/300/300',       '500 ml',     549, 18),
  ('Bottles','Sipper Bottle',               'https://picsum.photos/seed/sipper/300/300',      '1 litre',    199, 28),
  ('Room Essentials','Hostel Door Hooks',   'https://picsum.photos/seed/hooks/300/300',       'Pack of 4',  149, 50),
  ('Room Essentials','Compact Extension Board','https://picsum.photos/seed/extension/300/300','4 sockets',  449, 22),
  ('Room Essentials','Laundry Bag',         'https://picsum.photos/seed/laundry/300/300',     '1 piece',    179, 33),
  ('Room Essentials','Desk Organiser',      'https://picsum.photos/seed/organiser/300/300',   '1 piece',    229, 26)
) as v(category_name, name, image, quantity, price, stock)
join public.category c on c.name = v.category_name;
-- Counts: Stationery 4, Snacks 3 (odd), Study Gear 3 (odd), Bottles 3 (odd), Room Essentials 4 = 17.


-- ===== permissions.sql =====
-- A8: read-only public catalogue. Safe to re-run (idempotent).

-- Operation privileges (GRANT): SELECT only for client roles.
revoke all on public.category from anon, authenticated;
revoke all on public.products from anon, authenticated;
grant select on public.category to anon, authenticated;
grant select on public.products to anon, authenticated;

-- Row policies (RLS): inspect first with:  select * from pg_policies where schemaname = 'public';
drop policy if exists "category readable by clients" on public.category;
create policy "category readable by clients" on public.category
  for select to anon, authenticated using (true);

drop policy if exists "available products readable by clients" on public.products;
create policy "available products readable by clients" on public.products
  for select to anon, authenticated using (is_available = true);

-- Verification
select grantee, table_name, privilege_type
from information_schema.role_table_grants
where table_schema = 'public' and table_name in ('category','products')
  and grantee in ('anon','authenticated')
order by table_name, grantee, privilege_type;

select tablename, rowsecurity from pg_tables
where schemaname = 'public' and tablename in ('category','products');

select tablename, policyname, cmd, roles from pg_policies where schemaname = 'public';


