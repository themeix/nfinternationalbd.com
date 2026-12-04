# nfinternationalbd.com

## Editing content

| What you want to change | File |
| --- | --- |
| Nav links, homepage headings/buttons/hero text, SEO, **animation settings** | `src/data/site.ts` |
| Address, phones, email, stats, process steps, testimonials, team | `src/data/company.ts` |
| Products (specs, prices, images) | `src/data/products.ts` |
| Services | `src/data/services.ts` |
| Brand colors & fonts | `src/styles/global.css` (`@theme`) |

Product/service images live in `src/assets/products/` and are imported at the top of the data file.

## Animations (GSAP)

Global switches and timing are in `SITE.animations` (`src/data/site.ts`): set `enabled: false` to turn all motion off.
Visitors with "reduce motion" enabled never see animations.

Add motion to any element with data attributes (engine: `src/scripts/animations.ts`):

| Attribute | Effect |
| --- | --- |
| `data-anim="up\|down\|left\|right\|fade\|zoom\|clip"` | Reveal on scroll (`data-delay="0.3"` to postpone) |
| `data-stagger` | Children appear one after another |
| `data-split` | Headline reveals word by word |
| `data-count` | Number counts up (`250K+`, `12+`) |
| `data-parallax="0.1"` | Image drifts while scrolling |
| `data-magnetic` | Button follows the cursor slightly |
| `data-float` | Gentle endless bobbing |
