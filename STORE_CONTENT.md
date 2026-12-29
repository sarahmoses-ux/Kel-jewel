# Adding Kel Jewel products and contact details

The storefront reads this file: `src/data/storeData.js`.

## Add a product

1. Put the real product photo in `public/products/` (for example, `public/products/amara-necklace.jpg`).
2. Add a product object to the `products` array in `src/data/storeData.js`:

```js
{
  id: 'replace-with-product-id',
  name: 'Replace with the real product name',
  category: 'necklaces',
  price: null, // replace with the confirmed numeric price
  currency: 'NGN',
  image: '/products/replace-with-photo-filename.jpg',
  alt: 'Describe the actual product photo',
  description: 'Add the confirmed product description.',
  material: 'Add the confirmed material or finish.',
  sizes: [],
  colours: [],
}
```

Use a category slug from this list: `necklaces`, `earrings`, `bracelets`, `rings`, `watches`, `jewellery-sets`, `anklets`, `mens-jewellery`, `fashion-jewellery`, or `occasion`. Only enter prices, materials, sizes, colours, and claims supplied by Kel Jewel. Products show automatically on Shop and their matching category page.

## Add contact details

Fill in any confirmed values in the `contactInfo` object. For example, set `email: 'the verified address'`. Leave unknown fields as empty strings. Filled details appear on Contact and in the footer.

The contact form still needs a delivery connection (such as an email service or backend endpoint) before messages can be sent. Its current notice makes that clear to customers.
