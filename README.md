# CampusStore

A campus-essentials browsing app (Expo + React Native + TypeScript + Expo Router) backed by local mock data. Browsing only: no checkout, cart, auth, or persistence. `ADD` shows a product-specific alert.

## Run steps

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start Expo:
   ```bash
   npx expo start
   ```

## Navigation flow

Root Stack → `(tabs)` (Home, Explore) and `category/[id]` pushed from Home via `router.push({ pathname: '/category/[id]', params: { id: category.id } })`.

## Folder tree

```
campusstore-mobile/
  src/
    app/
      _layout.tsx
      (tabs)/
        _layout.tsx
        index.tsx
        explore.tsx
      category/
        [id].tsx
    components/
      CategoryCard.tsx
      ProductCard.tsx
    data/
      categories.ts
      products.ts
```

## TypeScript models

```ts
type Category = { id: string; name: string; image: string };
type Product = { id: string; categoryId: string; name: string; price: number; quantity: string; image: string };
```

## Test scenarios

| # | Scenario | Expected |
|---|----------|----------|
| 1 | Open Home | Header, search bar, 6 category cards render |
| 2 | Type in search & tap clear | Shows `Searching for: ...` preview; clear button resets input |
| 3 | Tap categories 1–5 | Opens `/category/[id]` with 2-column FlatList & count |
| 4 | Tap category 6 (`Coming Soon`) | Renders empty state (`Nothing stocked yet`) |
| 5 | Navigate to `/category/999` | Renders `Category not found` view (distinct from empty) |
| 6 | Tap `ADD` on any product | Shows `Alert` naming that product |
| 7 | Tap Back & switch tabs | Returns to Home; Home/Explore tabs work |

## Schema relationship (one-to-many)

`category (1) ──< products (many)` via `products.category_id → category.id` with `ON DELETE RESTRICT` (a category that still has products cannot be deleted). `price` is `numeric(10,2)` with `CHECK (price >= 0)`; `quantity` is text (pack sizes like "500 ml"). Extra columns: `stock` (default 0, `>= 0`), `is_available` (default true). RLS is enabled on both tables in `database/schema.sql`.

## Seed data and SQL queries

- `database/seed.sql` inserts 5 categories (`Stationery`, `Snacks`, `Study Gear`, `Bottles`, `Room Essentials`) and 17 products (4 + 3 + 3 + 3 + 4), resolving `category_id` dynamically by category name via a `JOIN` (never hardcoded IDs) and using temporary `picsum.photos` placeholder images.
- `database/queries.sql` covers 7 verification queries: listing all rows, filtering by category name, `ILIKE '%bottle%'` partial name match, `price < 100` and ascending price sort, inner `JOIN` with category names, `LEFT JOIN` counts per category, and a targeted `UPDATE` with `WHERE` verification.

## Security model

- **Exposure**: `public.category` and `public.products` are exposed through the Supabase Data API.
- **Grants**: `database/permissions.sql` revokes all privileges from `anon` and `authenticated`, then grants `SELECT` only on both tables.
- **RLS policies**: `SELECT` on `category` uses `using (true)`; `SELECT` on `products` uses `using (is_available = true)`. No `INSERT`, `UPDATE`, or `DELETE` policies exist, so guest write requests (e.g., Postman `PATCH`) are denied.
- A redacted Postman collection for verifying read endpoints and denied writes lives in `docs/campusstore.postman_collection.json`.

## Live categories (A9 note)

Home fetches categories from Supabase (`from('category').select('id, name, image')`) using `utils/supabase.ts` (`EXPO_PUBLIC_SUPABASE_URL` / `EXPO_PUBLIC_SUPABASE_KEY`, copy `.env.example` to `.env`). `CategoryScreen` still reads from local `src/data/*` (aligned with seeded IDs `1`–`5`) until A10 migrates products.

## Screenshots

Store captured device screenshots under `docs/`.
