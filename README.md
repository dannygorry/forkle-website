# Forkle website

The one-page website for Forkle, the app that turns saved cooking videos, recipe links and cookbook photos into clean recipe cards. Coming soon to Google Play.

Plain HTML, CSS and JavaScript. There is no build step: open `index.html` in a browser.

## Hosting

The site is published with GitHub Pages by `.github/workflows/pages.yml` on every push to `main`, at https://dannygorry.github.io/forkle-website/.

One-time setup in the repository: **Settings > Pages > Build and deployment > Source: GitHub Actions**. Then re-run the workflow from the Actions tab (or push a commit).

| File | What it is |
| --- | --- |
| `index.html` | The page: hero, how it works, features, sample recipe, pricing, privacy, FAQ, sign-up, footer. The dish illustration is an inline SVG at the top of `<body>`. |
| `styles.css` | All styles. Brand tokens (colours for light and dark, spacing, radii, fonts) are at the top: use only those. |
| `main.js` | The sample recipe card (servings, metric/US, step timers, rating, favourite), the sign-up form check, smooth section links and the active nav item. |
| `og-image.png` | Link preview image, 1200×630. |
| `favicon.svg` | Tab icon. |
| `fonts/` | Barlow Condensed and Inter (latin subset, SIL Open Font Licence), served from the site so visitors don't connect to Google. |
| `privacy.html`, `terms.html`, `contact.html` | Legal and contact pages, built from `legal/*.md` by `tools/legal_pages.py`. |

## Sign-ups

The "Tell me when it's out" form adds the email to the `waitlist` table in the app's Supabase project (`recipe-maker`), through the `join_waitlist` function. The schema is in the app repo: `supabase/migrations/20261213130000_waitlist.sql`.

- The key in `main.js` is Supabase's publishable key, which is meant to be public. It can only call `join_waitlist`; nobody can read the list with it.
- Emails are stored lower-cased; signing up twice is ignored. A hidden field catches simple bots.
- To get the list: Supabase dashboard > Table Editor > `waitlist` > Export to CSV, or run `select email, created_at from waitlist order by created_at`.
- Sign-ups are limited to 5 an hour from one IP address and 200 an hour in all. IPs are kept only as a salted hash, for a day.
- **After the launch email:** record when you sent it, in the Supabase SQL editor: `insert into app_config (key, value) values ('launch_email_sent_at', now()::text);`. The daily clean-up job deletes the whole waitlist 6 months later, as the privacy policy promises. Remove anyone who asks sooner with `delete from waitlist where email = 'their@address';`.

## Privacy policy and terms

The texts live in the app repo (`recipe-maker-main/legal/`), which the app links to. To change them: edit them there, copy them into `legal/` here, then run `pip install markdown && python3 tools/legal_pages.py` and commit the rebuilt pages. Don't edit `privacy.html` or `terms.html` by hand.

## Before going live

- **Domain:** `og:image` and `twitter:image` in `index.html` point at the GitHub Pages address. If you move to your own domain, change them to the new full URL.
- **Pictures:** the food is a drawn illustration. Swap in real photography of the finished dish when you have it.
- **Price:** the pricing section says "Price coming soon". Update it when the subscription price is set.

## Brand rules

- Colours: background `#F4F3F0`, cards `#FFFFFF`, text `#111111`, muted `#6B6862`, borders `#DEDBD4`, panel `#E8E6E1`, warnings `#A63D2F` (warnings only, and always in words too). Dark mode: `#0E0E0D`, `#1A1A18`, `#F2F1EE`, `#9C9991`, `#2E2D2A`.
- Fonts: headings Barlow Condensed ExtraBold Italic, uppercase; labels Barlow Condensed SemiBold, uppercase, wide spacing; body Inter Regular 16 px.
- Pill buttons, 20 px card corners with a hairline border. Animations use only transform and opacity and switch off for reduced motion.
- Don't use TikTok or Instagram logos or colours, and don't invent reviews, user numbers or prices.
