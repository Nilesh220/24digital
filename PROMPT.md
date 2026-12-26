# Prompt — continue the 24digital website

Paste this into a new chat with the project zip attached.

---

You're working on the website for **24digital**, a digital agency in Mumbai. The attached project is
Next.js 16 (App Router) + TypeScript + plain CSS, with no UI or animation libraries. Read `README.md`
first, then `lib/content.ts` (all copy and data) and `app/globals.css` (tokens).

**The business.** One team that builds Android/iOS apps (Flutter), websites, admin panels and internal
tools; runs hosting, domains and business email; sends bulk SMS and email; runs Meta/Google ads and
social; and does brand identity, college activations, corporate activations and creator campaigns.

**Contact.** support@24digital.store · +91 82358 49776 · +91 86992 60386 · Mumbai, India.
Site: https://www.24digital.store. Hosting prices are never published — "DM for pricing".

**Rules that must hold:**
1. **Both phone numbers are equal.** Never label one as "main", "marketing", "apps" or similar, and never
   show only one in a prominent place. Call/WhatsApp buttons open the shared chooser
   (`useContact().open({ mode, message })` or `<ContactButton>`), which lists both the same way.
2. **Real projects only:** Tooranto (ride-hailing: rider app, captain app, admin portal, Tooranto Pay,
   Tooranto Trip, tooranto.com; launching from Patna), Tooranto Pay (wallet, in development),
   Goti (game app: Ludo, Points Race, Saanp Seedhi, Carrom; in development — never mention cash
   tables or real-money play), Mail Studio (internal tool for VigorLaunchpad's BD team, in use) and the
   24digital brand + site. WeDecodes and Green Store are **not** 24digital projects.
3. **No invented numbers** — no fake stats, client counts, uptime or testimonials.
4. Use real app screens in `public/images/` for any app imagery; no AI-looking illustrations.
5. Use a generic chat icon for WhatsApp buttons, not the WhatsApp logo.
6. Brand: ink #121212, paper #F4F1EA, blue #2733FF, coral #FF6A3D; Bricolage Grotesque (display) +
   Inter Tight (body). The logo is hand-drawn SVG in `components/brand/Logo.tsx` — don't redraw it.
7. Keep it mobile-first: check 390px and 1440px, no horizontal scroll, tap targets ≥ 44px, respect
   reduced motion. New effects go through `components/fx/Effects.tsx` (data attributes + CSS vars).

**What I want next:** [describe the change]
