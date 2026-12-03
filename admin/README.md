# ARSH admin folder

Product catalogue management — separate from the customer app in `client/`.

## Layout

```
admin/
  README.md           ← you are here
  index.ts            ← import `@/admin` from client hooks/routes
  lib/
    catalogue.ts      ← save/load products, session, storefront merge
    folders.ts        ← stitched / unstitched folder groups
  components/
    AdminShell.tsx    ← layout + sidebar + folder nav
    AdminProductForm.tsx
    AdminProductRow.tsx
    ProductImageUpload.tsx
  pages/
    DashboardPage.tsx
    LoginPage.tsx
    ProductsPage.tsx
    NewProductPage.tsx
    EditProductPage.tsx
```

## URLs (wired in `client/routes/admin/`)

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