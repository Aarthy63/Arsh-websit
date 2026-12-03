# Siyaab Lawn Hub

https://siyaablawnhub.in/?fbclid=PAT01DUAV8deRleHRuA2FlbQIxMABwZG9mAnNydGMGYXBwX2lkDzU2NzA2NzM0MzM1MjQyNwABp0EEALqXHztjefj5Mgkc6B1VGKIbmgzhO_v2L-dySfmHLWZ_C-hSKwQ8NQtM_aem_mL8GuRxkJ4yKtOx9-hZD1g  


// so  i need in one website and this refercnce website base in  same design and   and this upload of image in this my  web logo and this  this  doument wise in product iamge in show of my  my site and this  site and

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/e593b197-c6eb-4d56-a0f5-33591d16fda0).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Project layout

| Folder | Purpose |
| --- | --- |
| `client/` | Customer storefront (routes, shop UI, data, assets) |
| `admin/` | Admin panel (pages, catalogue tools) — wired via `client/routes/admin/` |

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run sync:images   # downloads logo + product photos into public/images (skip if already present)
npm run dev
```

### Catalogue images (logo + products)

Uploaded photos are tracked in `client/assets/**/*.asset.json`. For local `npm run dev`, the site serves the actual image files from:

| What | Folder |
|------|--------|
| Logo | `public/images/arsh-by-bushraa-sharif-logo.png` |
| Product gallery (20 files) | `public/images/products/product-01.jpeg` … `product-20.jpeg` |

Each product in `client/data/products.ts` references photo numbers **1–20**. To import a new WhatsApp image folder locally:

```sh
npm run import:whatsapp -- "C:\path\to\extracted\images"
```

Then restart `npm run dev`. For Lovable-hosted assets, run `npm run sync:images` after uploads there.

### Dress-only photos (remove rug / floor background)

Flat-lay WhatsApp shots often include a white rug and blue cloth. To show **only the outfit** on the site:

```sh
npm run sync:images          # if JPEGs are not in public/images/products yet
npm run cutout:products      # writes product-01-cutout.webp … product-20-cutout.webp
```

The shop prefers `*-cutout.webp` automatically and falls back to the original JPEG if a cutout is missing.
