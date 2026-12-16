# AQUAÉ — Premium Water Brand eCommerce Website Template

A complete, premium, responsive eCommerce website template for a bottled water brand, built with **HTML5, CSS3, and Vanilla JavaScript**. The design follows a clean, luxurious, hydration-focused aesthetic suitable for a high-end mineral water brand.

## Brand Direction

- **Name:** AQUAÉ (Natural Mineral Water)
- **Tone:** Pure, premium, calm, trustworthy, modern
- **Palette:** Deep ocean blue (`#0a2f4a`), aqua accents (`#3aa7c9`), white/mist backgrounds
- **Typography:** Manrope (UI) + DM Sans (display/headings) via Google Fonts
- **Icons:** Font Awesome 6 (CDN)

## Pages Included

- `index.html` — Home page (hero, featured products, brand story, benefits, categories, testimonials, journal preview, newsletter, Instagram gallery)
- `about.html` — Brand story, mission/vision, values, source, quality process, sustainability, stats
- `products.html` — Product listing with category/price filters, sorting, grid/list view, quick view modal, pagination
- `single-product.html` — Product detail with gallery, variants, quantity, add-to-cart/buy-now, tabs, related products
- `cart.html` — Shopping cart with quantity updates, remove, coupon code, order summary (localStorage)
- `checkout.html` — Frontend checkout demo with validated billing/shipping/payment form and order summary
- `wishlist.html` — Saved products (localStorage)
- `blog.html` — Blog archive with featured post, category filters, search, and pagination UI
- `single-blog.html` — Article page with rich typography, share links, sidebar, and related posts
- `contact.html` — Contact info, validated contact form, map embed, FAQ teaser
- `faq.html` — Searchable, categorized accordion FAQ
- `search.html` — Site search page (products/articles/pages)
- `privacy-policy.html` — Privacy policy
- `terms-and-conditions.html` — Terms and conditions
- `404.html` — Custom not found page

## Project Structure

```text
Water-Brand/
├── index.html
├── about.html
├── products.html
├── single-product.html
├── cart.html
├── checkout.html
├── wishlist.html
├── blog.html
├── single-blog.html
├── contact.html
├── faq.html
├── search.html
├── privacy-policy.html
├── terms-and-conditions.html
├── 404.html
├── README.md
├── img/                          # Existing project images (kept, reused)
│   └── 1797404*.png
└── assets/
    ├── css/
    │   ├── style.css             # Design system, variables, base, utilities
    │   ├── components.css        # Header, nav, search overlay
    │   ├── components2.css       # Product/blog/feature cards
    │   ├── style2.css            # Hero, splits, quality band, categories, banners
    │   ├── style3.css            # Testimonials, newsletter, Instagram, footer, page hero
    │   ├── pages.css             # Shop, single product, tabs
    │   ├── pages2.css            # Cart, checkout, contact, FAQ
    │   ├── pages3.css            # Blog, article, legal, 404, modal, search results
    │   └── responsive.css        # Responsive breakpoints
    ├── js/
    │   ├── main.js               # Header, mobile nav, search overlay, toasts, badges, newsletter
    │   ├── cart.js               # Cart + wishlist (localStorage), cart/checkout/wishlist rendering
    │   ├── products.js           # Product data, quick view, filters/sort, single product page
    │   └── pages.js              # FAQ accordion, contact validation, blog filters, search, checkout validation
    └── icons/
        └── favicon.svg
```

## Image Asset Mapping (Existing `img/` Folder)

All existing images were preserved and reused (no filenames changed):

| Image | Primary Use |
|---|---|
| `img/1797404240803.png` | Shop hero/banner, product gallery support |
| `img/1797404242630.png` | Home hero (main), product gallery support |
| `img/1797404246458.png` | Sparkling product (500ml), category/gallery use |
| `img/1797404249378.png` | Reserve Glass product, category/gallery use |
| `img/1797404252697.png` | Sparkling product (1L), category/gallery use |
| `img/1797404256332.png` | Still product (500ml), featured product/gallery |
| `img/1797404258854.png` | Natural Mineral product (1L) |
| `img/1797404261428.png` | Still product (1L), still category |
| `img/1797404264317.png` | Sport Hydration product, Instagram/lifestyle |
| `img/1797404306607.png` | Water quality splash/visual, cart/search hero |
| `img/1797404382043.png` | Lifestyle/story imagery, blog imagery |
| `img/1797404430175.png` | Lifestyle banner, about hero, blog imagery |
| `img/1797404475152.png` | Source/mineral story imagery, blog imagery |
| `img/1797404517288.png` | Purity/wellness imagery, blog/FAQ/legal hero |
| `img/1797404561694.png` | Gift set product, about collection image |
| `img/1797404600838.png` | Product composition/lifestyle, wishlist hero |
| `img/1797404715923.png` | Blog featured/refreshment lifestyle |
| `img/1797404770942.png` | About CTA/contact hero, Instagram gallery |

## Key Features

- Premium responsive layout (desktop, laptop, tablet, mobile)
- Sticky header with dropdown navigation and mobile drawer
- Search overlay + dedicated search results page
- Product catalog with:
  - category filter
  - price filter
  - sort options
  - grid/list view
  - quick view modal
- Single product page with:
  - image gallery
  - variant selection
  - quantity selector
  - tabs (description/details/composition/shipping)
  - related products
- Cart functionality (localStorage):
  - add/remove/update quantity
  - coupon demo (`AQUAE10` for 10% off)
  - dynamic totals
- Wishlist functionality (localStorage)
- Checkout demo with client-side form validation (no real payment processing)
- Contact form validation
- Newsletter form validation
- FAQ accordion + category filter + search
- Blog category filter + search
- Toast notifications, back-to-top button, smooth anchor scrolling
- SEO-friendly metadata, semantic structure, accessible labels/ARIA where appropriate

## How to Run Locally

No build step is required.

1. Open the project folder.
2. Start a local static server (recommended) from the project root:

   ```bash
   python3 -m http.server 8000
   ```

3. Open `http://localhost:8000` in your browser.

You can also open `index.html` directly, but using a local server is recommended for consistent behavior.

## Notes

- This is a frontend template/demo. Checkout does **not** process real payments.
- Cart/wishlist data is stored in `localStorage` in the browser.
- The template is structured for easy future integration with WordPress/WooCommerce or a custom backend.
