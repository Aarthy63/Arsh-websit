# Client (storefront)

Customer-facing site: routes, shop UI, cart/checkout flows, shared UI components, and catalogue data.

| Area | Folder |
| --- | --- |
| Pages (URLs) | `routes/` |
| Shop components | `components/store/` |
| shadcn UI | `components/ui/` |
| Product catalogue data | `data/` |
| Hooks & shared libs | `hooks/`, `lib/` |
| Asset metadata | `assets/` |

Admin panel code lives in the top-level `admin/` folder. Admin URLs are thin route files under `routes/admin/` that import from `@/admin/...`.