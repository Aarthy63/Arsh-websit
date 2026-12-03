# ARSH admin folder

This folder is your **admin panel app** inside the repo (like a separate project area). The customer site lives in `src/routes`, `src/components/store`, etc.

## Layout

```
src/admin/
  README.md           ← you are here
  index.ts            ← import `@/admin` from storefront hooks
  lib/
    catalogue.ts      ← save/load products, session, storefront merge
    folders.ts        ← stitched / unstitched folder groups
  components/
    AdminShell.tsx    ← layout + sidebar + folder nav
    AdminProductForm.tsx
    AdminProductRow.tsx
  pages/
    DashboardPage.tsx
    LoginPage.tsx
    ProductsPage.tsx
    NewProductPage.tsx
    EditProductPage.tsx
```

## URLs (wired in `src/routes/admin/`)

| URL | Page |
|-----|------|
| `/admin/login` | Login |
| `/admin` | Dashboard |
| `/admin/products` | Products (folder view) |
| `/admin/products/new` | Add product |
| `/admin/products/:slug/edit` | Edit product |

## Storefront link

When you save in admin, `localStorage` updates and the shop/home refresh in the **same browser**. For a shared admin on another computer, connect a database via Lovable later.

## Preview login

PIN: `arsh4242` (change in `lib/catalogue.ts` → `ADMIN_PREVIEW_PIN`).