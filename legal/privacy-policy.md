# Privacy Policy for Forkle

> **Draft.** This policy has not yet been checked by a lawyer and may change before Forkle launches.

Effective date: 13 December 2026

Forkle ("the app", "we", "us") is made by Daniel Gorry. You can contact us about privacy at
forklerecipes@gmail.com.

This policy explains what the app and the Forkle website do with information about you. In short: there are no accounts, your
recipe book stays on your phone, and what you share to make a recipe is sent to an AI company only to write
that recipe, and only after you agree.

## 1. What stays on your phone

Your recipes, their photos, your shopping list, your meal plan, your settings and any backups you make are
stored on your phone (and in a backup folder or file you choose). We don't receive them. If you delete the app,
they are deleted, apart from backups you saved elsewhere.

## 2. What is sent, and to whom

### To write a recipe (only after you agree)

When you add a recipe, the app sends what you shared so an AI can write the recipe:

- the video file you shared, or stills from it and the words the phone heard spoken in it;
- the post's caption and author name, when the app could read them;
- a recipe web page the post links to, or a recipe page you shared;
- photos you took or chose.

The app also sends recipe text when you ask for ingredient swaps, the shopping list or a change of measurements.

This goes through our server to **Google (Gemini API)** or, when Gemini can't help, **Anthropic (Claude API)**.
They process it on our behalf to write your recipe, under their paid-service terms, which don't allow them to
use it to train their AI models. They may keep it for a short time to detect abuse, as their terms describe.
Videos uploaded to Google are deleted after the recipe is made (and are removed by Google after 48 hours at most).

The app asks for your agreement before anything is sent ("Agree and continue"). You can withdraw it in
Settings > AI and your data. Without it the app can't make new recipes, but you can still use your book.

### Our server

Our server (hosted by **Supabase**, in the United Kingdom, in London)
passes requests to the AI companies, so the app never holds their keys. It knows your phone only by a random ID
the app makes when first started (shown in Settings as "Phone ID"). It stores:

- that random ID, your phone's platform (Android or iOS), and when it was first and last seen;
- whether you subscribe, and how many free recipes you have used;
- when you watch an ad for a recipe: AdMob's reference for that reward, the ad unit, and when it was earned and
  used;
- the result of Google Play Integrity (or Apple App Attest), which checks requests come from the real app;
- for each AI request: what kind of request it was, which AI and model, its size and cost, whether it worked,
  and a random reference to the recipe, so we can keep within the plan limits and the cost of the service.

It does **not** store your videos, photos, captions or recipes. Like any web service, our hosting provider
handles your IP address to connect you; we don't save it in our tables.

### Subscriptions

Purchases are made through **Google Play** or the **Apple App Store**; we never see your payment details.
**RevenueCat** manages subscriptions for us and receives the random ID, your purchase history for this app
and basic device information, to tell the app whether you subscribe.

### Ads (only if you choose to watch one)

Once your free recipes are used, you can watch a short ad to make another recipe. The app shows no other ads,
and none at all unless you tap "Watch an ad for a recipe". Ads are served by **Google AdMob** (Google LLC, or
Google Ireland Limited in the EEA, UK and Switzerland). When the app loads an ad, the Google Mobile Ads SDK on
your phone sends Google your IP address, your phone's advertising ID, basic device and app information, and how
you interact with the ad, to show the ad, measure it, prevent fraud and, if you agree, personalise ads. When you
finish an ad, Google tells our server, with the app's random ID, so the recipe can be added; our server never
receives your advertising ID.

If you are in the EEA, the UK or Switzerland (or another place where the law requires it), Google's consent form
asks you before any ad is loaded, and you can change your choice in Settings > Your plan > Ad privacy choices. You
can also reset or delete your advertising ID in your phone's settings. How Google uses this information is
explained at policies.google.com/technologies/partner-sites.

### Crash reports

If the app crashes, a report is sent to **Sentry** (Functional Software, Inc.) so we can fix it: the error,
the app version, your phone model and operating system. Reports don't include your IP address, the links you
add, or your recipes.

### Reading links and play-integrity checks

To read a post you share, the phone asks the website it comes from (for example TikTok's official oEmbed
service, or a recipe site) for the page or its caption. Those sites see that request as they would any visit.
Google Play Integrity (Android) and Apple App Attest (iPhone) are used to check the app is genuine.

### Notifications and microphone

Notifications are shown by the phone itself and aren't sent through us. When a video has to be "listened to"
on the phone, the app uses the phone's speech recognition on the video's sound. It never records you. On some
phones, speech recognition is provided by Google or Apple and may be processed by them under their own terms.

### The website and its waitlist

The Forkle website is hosted by **GitHub Pages** (GitHub, Inc.), which handles your IP address to deliver the
pages and may keep it in its logs for security. Everything on the site, fonts included, comes from GitHub Pages,
except the waitlist form (below). The site uses no cookies, analytics or advertising trackers.

If you join the waitlist ("Tell me when it's out"), your browser sends your email address straight to our
server (Supabase, London), which also sees your IP address. We store your email address and the date you signed
up, and use them only to tell you when Forkle is out; we don't share them. To stop people signing up others in
bulk, we keep a scrambled (hashed) form of your IP address for up to a day. Supabase may also keep your IP
address in its logs for a short time for security.

## 3. Why we use it (legal bases)

- To provide the app you asked for, including making recipes and checking your plan: performance of our
  contract with you.
- To send your content to an AI company: your consent, which you can withdraw at any time.
- To prevent abuse, keep costs under control and fix crashes: our legitimate interests in running a
  reliable, affordable service.
- To show an ad you asked to watch and add the recipe it earns: performance of our contract with you. Google's
  use of your device's information and advertising ID for ads relies on your consent where the law requires it
  (the consent form above).
- To email you when Forkle is out, if you join the waitlist: your consent, which you can withdraw at any time.

## 4. How long we keep it

- The server's records under your random ID: while you use the app and for 24 months after your last use.
  Then they are deleted, except the random ID and the number of free recipes it has used, so the free recipes
  can't be claimed twice.
- Purchase records: we don't keep them ourselves. Google, Apple and RevenueCat keep them under their own
  policies, as long as the law requires (for example 6 years for tax).
- Crash reports: 90 days in Sentry.
- Videos uploaded for a recipe: deleted after the recipe is made, and at most 48 hours.
- Waitlist emails: until we have told you Forkle is out, then deleted automatically 6 months later, or sooner
  if you ask us to remove yours.
- Scrambled IP addresses from the waitlist form: up to a day.
- Ad rewards (AdMob's reference, ad unit and dates): 30 days. Google keeps ad data under its own policies.

## 5. Your rights

Depending on where you live (for example under the UK GDPR, the EU GDPR or Californian law) you can ask to see,
correct or delete the information about you, to object to or limit how it is used, and to receive a copy. Email
forklerecipes@gmail.com with the Phone ID shown in Settings, so we can find your records; we can't identify you
otherwise. For the website waitlist, email us from the address you signed up with. You can also complain to your data protection authority (in the UK: the Information Commissioner's
Office, ico.org.uk).

We don't sell your information. The only advertising in the app is the optional ad you can watch for a recipe,
described above; we don't share anything else with advertisers.

## 6. Transfers outside your country

Google (including AdMob), Anthropic, RevenueCat, Sentry and GitHub may process information in the United States and other
countries. We rely on the safeguards the law requires and the providers' data processing terms to protect it:
for people in the EU, the EU-US Data Privacy Framework or EU Standard Contractual Clauses; for people in the UK,
the UK Extension to the EU-US Data Privacy Framework or the UK International Data Transfer Addendum.

## 7. Children

The app isn't directed at children under 16, and we don't knowingly collect
information from them.

## 8. Security

Requests between the app and our server are encrypted (HTTPS). Only we can reach the server's records.
No method is perfectly secure, but we take reasonable steps to protect your information.

## 9. Changes

If we change this policy, we'll update the date at the top and, for important changes, tell you in the app.

## Contact

Daniel Gorry (Forkle), forklerecipes@gmail.com
