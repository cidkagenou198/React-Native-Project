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
