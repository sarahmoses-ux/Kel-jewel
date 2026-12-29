# Kel Jewel

A multi-page React storefront for Kel Jewel, built with Vite.

## Run locally

```sh
npm install
npm run dev
```

Vite prints the local preview address. Create a production build with `npm run build`.

## Pages

- Home with an editorial hero carousel
- Shop and jewellery category pages
- Collections and collection detail pages
- About, gifts, contact, and client care

## Product and contact content

Add verified products and official contact details in [`src/data/storeData.js`](src/data/storeData.js). See [`STORE_CONTENT.md`](STORE_CONTENT.md) for the product fields and image setup. Put product photos in `public/products/`.

The product catalogue, checkout, newsletter delivery, and contact form delivery need their store services connected before they can process customer activity.
