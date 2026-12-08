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
