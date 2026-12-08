# CampusStore

A mobile campus-essentials browsing app (Expo + React Native + TypeScript + Expo Router) backed by a read-only Supabase/PostgreSQL catalogue. Browsing only: no checkout, cart, auth or persistence. ADD shows a product-specific placeholder alert.

## Setup
1. Create your **own** Supabase development project.
2. In the SQL Editor run, in order: `database/schema.sql`, `database/seed.sql`, `database/permissions.sql` (each once). `database/queries.sql` holds the exercises.
3. `copy .env.example .env` and fill in **Project URL** and **publishable key** (never the database password or secret/service-role key).
4. `npm install` then `npx expo start`.

## Architecture
```
Expo Router screens ──(supabase-js, publishable key)──> Supabase Data API ──> PostgreSQL (RLS + grants)
```
```
campusstore-mobile/
  database/ schema.sql seed.sql queries.sql permissions.sql
  utils/supabase.ts
  src/app/ _layout.tsx  (tabs)/{_layout,index,explore}.tsx  category/[id].tsx
  src/components/ CategoryCard.tsx ProductCard.tsx
  src/types/ category.ts product.ts
  .env.example  .gitignore
```
Navigation: Root Stack → `(tabs)` (Home, Explore) and `category/[id]` pushed from Home with `router.push({ pathname: '/category/[id]', params: { id } })`.

## Schema relationship (one-to-many)
`category (1) ──< products (many)` via `products.category_id → category.id` with `ON DELETE RESTRICT` (a category that still has products cannot be deleted). `price` is `numeric` with `CHECK (price >= 0)`; `quantity` is text (pack sizes like "500 ml"). Extra columns: `stock` (default 0, `>= 0`), `is_available` (default true).

## Security model
- The publishable key is safe in the app bundle because it only identifies the `anon` role; real protection is server-side.
- **Exposure**: the tables are visible through the Data API. **Grants**: `anon`/`authenticated` have `SELECT` only (no INSERT/UPDATE/DELETE). **RLS policies**: SELECT on `category`; SELECT on `products` only where `is_available = true`. No write policies exist.
- Database password and secret/service-role keys are never used in the client or committed.

## TypeScript models (normalized in the app)
```ts
type Category = { id: string; name: string; image: string };
type Product  = { id: string; name: string; image: string; category_id: string; quantity: string; price: number };
```
DB numeric ids become strings; `price` is converted with `Number()`.

## Screen states
Home: loading / error (incl. missing env) / empty / list. Category: loading / request error / category not found (unknown or non-numeric id) / valid empty / grid. Odd product counts get a layout-only spacer cell (not counted, not in the DB).

## Test scenarios
| # | Scenario | Expected |
|---|----------|----------|
| 1 | Open app with valid `.env` | Categories load from Supabase |
| 2 | Blank `.env` | Readable configuration error, no crash |
| 3 | Edit a category name/image in Supabase, reload Home | New data shown, no source edit |
| 4 | Open each category | Only its products; count matches; odd counts keep equal-width cards |
| 5 | Insert a product, reopen category | It appears |
| 6 | Temporary category with 0 products | "Nothing stocked yet" |
| 7 | `/category/999999` and `/category/abc` | "Category not found" |
| 8 | Airplane mode | Request-error state (distinct from empty) |
| 9 | Set `is_available=false` on a product | Disappears from the app; restore afterwards |
| 10 | ADD, Back, tabs, search preview | Alert names the product; others unchanged |
| 11 | Postman guest PATCH on products | Denied (401/403); row unchanged |

Known limitation: placeholder images come from picsum.photos; if the network blocks them, cards show a letter fallback.

## Evidence / screenshots
Put redacted Postman evidence, query results and screenshots in `docs/` and link them here.
