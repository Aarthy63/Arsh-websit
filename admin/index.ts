/**
 * ARSH admin module — product catalogue management (separate from customer `client/routes`).
 * Storefront reads merged catalogue via `useCatalogue()` / exports from this barrel.
 */
export * from "./lib/catalogue";
export * from "./lib/folders";
export { AdminShell } from "./components/AdminShell";
export { ProductImageUpload } from "./components/ProductImageUpload";