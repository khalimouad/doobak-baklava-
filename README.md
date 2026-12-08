# Doobak Baklava — Artisan Persian Patisserie Web Experience

A warm, tactile, scroll-choreographed web application inspired by [Doobak Baklava](https://doobak.ae/) (`Est. 1994`, Dubai). Built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS**, **Motion (Framer Motion)**, and **Lenis** smooth scrolling.

## Key Features

- **Large Sliding Baklava Hero & Showcase (`HeroShowcase.tsx`)**: An oversized hammered-brass platter of diamond pistachio baklava glides horizontally and diagonally across the viewport with scrubbed rotation, scale, foreground floating pistachio depth parallax, and dual-stage editorial transitions.
- **Exploded-to-Assembled Craft Choreography (`CraftAssemblySection.tsx`)**: Bidirectional scroll-scrubbed disassembly and assembly of Doobak's four signature elements—forty-sheet golden phyllo, floating Iranian pistachios, the hand-rolled pistachio-walnut crown, and saffron rosewater honey—docking seamlessly into the finished plated masterpiece. Scrolling back up smoothly reverses the animation.
- **Reduced Motion Accessibility (`prefers-reduced-motion: reduce`)**: Automatically bypasses Lenis smooth scroll hijacking and renders clean, scannable static architectural layouts with all content visible.
- **Filterable Signature Collection & Tasting Box Drawer (`CollectionSection.tsx`, `OrderDrawer.tsx`)**: Filterable menu across Baklava, Kunafa, and Gift Boxes with live tasting box state, Pickup/Delivery toggle, itemized AED calculations, one-click WhatsApp order handoff (`+971 58 873 7095`), and clipboard summary copy.
- **Heritage Story, FAQs & Event Inquiry (`StorySection.tsx`, `InquirySection.tsx`)**: High-contrast roasted-espresso heritage section, accessible FAQ accordion, and bespoke corporate/wedding gifting inquiry form.

## Tech Stack

- **Framework:** Next.js 16 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS v4 with custom editorial design tokens (`Cormorant Garamond` + `Plus Jakarta Sans`)
- **Motion & Smooth Scroll:** `motion/react` (`useScroll`, `useSpring`, `useTransform`, `useReducedMotion`) + `lenis` (`requestAnimationFrame`)
- **Icons:** `lucide-react`

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

For linting and production verification:

```bash
npm run lint
npm run build
npm run start
```

---

## Live (`doobak.ae`) vs. Placeholder / Confirmation Checklist

All product photography and core brand details were sourced directly from `https://doobak.ae/` and stored locally inside `public/images/` for fast Next.js image optimization. Review the table below before final domain cutover:

| Item | Status | Source / Notes |
| --- | --- | --- |
| Brand Identity & Heritage (`Doobak Baklava`, `Since 1994`, `20+ years`, `4.9 ★`) | **Live** | Sourced from `https://doobak.ae/` |
| Contact Details (`info@doobak.ae`, `+971 58 873 7095`, `08:00 AM – 01:30 AM` daily) | **Live** | Sourced from `https://doobak.ae/` |
| Flagship Boutique District (`JVC` vs `JLT`) | **Needs Confirmation** | Live `doobak.ae` footer lists **Jumeirah Village Circle (JVC)** while the live FAQ mentions **JLT, Dubai**. Confirm the canonical address in `src/data/brand.ts`. |
| Menu Categories, Product Names & Piece Pricing (`AED 8.50`, `Price on request`) | **Live** | Sourced from `https://doobak.ae/menu/`. Gift box pricing (`500g` / `1kg` / `Luxury`) is currently `"Price on request"` (`unitPrice: null`) and can be updated anytime in `src/data/menu.ts`. |
| Tasting Notes & Layer Metrics (`0.2 mm phyllo`, `68°C syrup`, `40 layers`) | **Editorial Copy** | Crafted for storytelling in `src/data/brand.ts`, `src/data/menu.ts`, and `src/data/craft.ts`. |
| Product & Motion Assets (`public/images/*`) | **Live Assets (Local Copy)** | Official RGBA cutouts & photography from `doobak.ae` saved locally and optimized as WebP (`public/images/`). |
| Social Profile URLs (`Instagram`, `Facebook`) | **Placeholder** | Point to platform homepages in `src/data/brand.ts` (`SOCIAL_LINKS`); swap with exact handles when ready. |

## How to Swap Copy, Pricing, or Photography

1. **Swap Studio Photos:** Drop new high-resolution files directly into `public/images/` keeping the same filenames (or update the `image` property in `src/data/menu.ts`). Keep transparent backgrounds (`WebP` or `PNG` with alpha) on `hero-platter.webp`, `floating-pistachios.webp`, `pastry-crown.webp`, and `plated-masterpiece.webp` for the scroll animations.
2. **Update Prices or Add Products:** Edit `MENU_ITEMS` in `src/data/menu.ts`. Setting `unitPrice` to a number automatically includes it in the Tasting Box AED subtotal; setting `unitPrice: null` keeps it as `"Price on request"`.
3. **Update Address, Hours, or WhatsApp:** Edit `BRAND_INFO` in `src/data/brand.ts`.
