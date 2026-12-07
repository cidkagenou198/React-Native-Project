-- A7: query exercises. Record your actual results in README.

-- 1. All categories, all products
select * from public.category order by id;
select * from public.products order by id;

-- 2. Products in one selected category (resolved by name)
select p.* from public.products p
where p.category_id = (select id from public.category where name = 'Snacks');

-- 3. Case-insensitive partial name
select * from public.products where name ilike '%bottle%';

-- 4. Priced below 100, and everything sorted by ascending price
select * from public.products where price < 100 order by price asc;
select * from public.products order by price asc;

-- 5. Join products to category names
select p.id, p.name, c.name as category, p.price
from public.products p
join public.category c on c.id = p.category_id
order by c.name, p.name;

-- 6. Count per category, including categories with no products
select c.name, count(p.id) as product_count
from public.category c
left join public.products p on p.category_id = c.id
group by c.id, c.name
order by c.name;

-- 7. Targeted update + verification (one row only)
update public.products
set image = 'https://picsum.photos/seed/notebook-v2/300/300'
where name = 'Ruled Notebook A4';

select id, name, image from public.products where name = 'Ruled Notebook A4';
