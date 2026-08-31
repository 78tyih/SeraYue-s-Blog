# Sara Yue Digital Shelf — Zeabur Service

Standalone Node/Express storefront service for Sara Yue's digital tool shelf.

## Current commerce modes

- `affiliate`: redirect to a configured referral/affiliate URL.
- `inquiry`: no checkout; customer asks for current availability and delivery terms.
- `guide`: editorial/tutorial content.

No supplier credentials, upstream cookies, payment secrets, or private inventory data should be committed to this repository.

## Zeabur deployment

1. Create a Zeabur project.
2. Deploy a new service from GitHub.
3. Select repository `78tyih/SeraYue-s-Blog`.
4. Set **Root Directory** to `sara-shop`.
5. Zeabur should detect Node.js and run `npm start`.
6. Add variables from `.env.example` in the service **Variables** tab.
7. Bind a `*.zeabur.app` preview domain first; bind the final custom domain after review.

The app listens on `process.env.PORT`, which Zeabur injects automatically.

## Current referral links

- Micu registration: configured via `MICU_AFF_URL`; current default is the Sara referral URL.
- Micu live pricing/model marketplace: `https://www.micuapi.ai/pricing`.
- KTM: configured via `KTM_AFF_URL`.
- Typeless: reserved via `TYPELESS_AFF_URL` until Sara's personal affiliate URL is available.

## Next production layer

When real direct-sale products are enabled, add a server-side data layer rather than exposing suppliers in client code:

`Storefront -> Sara Product API -> Supplier Router -> Approved supplier adapters`

Recommended production additions:

- PostgreSQL: products, public prices, order states, tutorials, referrals.
- Server-only supplier configuration.
- Admin authentication.
- Availability/price sync jobs.
- Human approval before any supplier-side purchase or irreversible order action.
- Payment integration only after merchant/payment credentials and refund policy are confirmed.
