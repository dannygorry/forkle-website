"""Builds privacy.html, terms.html and contact.html from legal/*.md.

The legal texts are kept in the app repo (recipe-maker-main/legal/). After changing them there, copy them into
legal/ here and run:  pip install markdown && python3 tools/legal_pages.py
"""
import html
import re
from pathlib import Path

import markdown

ROOT = Path(__file__).resolve().parent.parent
SITE = 'https://dannygorry.github.io/forkle-website/'
EMAIL = 'dannygorry97@gmail.com'

HEAD = '''<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>{title} · Forkle</title>
    <meta name="description" content="{desc}" />
    <link rel="canonical" href="{url}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Forkle" />
    <meta property="og:title" content="{title} · Forkle" />
    <meta property="og:description" content="{desc}" />
    <meta property="og:url" content="{url}" />
    <meta property="og:image" content="{site}og-image.png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="Forkle: Saved it? Now cook it. A bowl of crispy chilli beef." />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="{title} · Forkle" />
    <meta name="twitter:description" content="{desc}" />
    <meta name="twitter:image" content="{site}og-image.png" />
    <meta name="theme-color" content="#F4F3F0" media="(prefers-color-scheme: light)" />
    <meta name="theme-color" content="#0E0E0D" media="(prefers-color-scheme: dark)" />
    <link rel="icon" type="image/svg+xml" href="favicon.svg" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,600;1,800&family=Inter:wght@400;600&display=swap"
      rel="stylesheet"
    />
    <link rel="stylesheet" href="styles.css" />
  </head>
  <body>
    <header class="navb">
      <nav class="nav wrap" aria-label="Site">
        <a class="logo" href="./">Forkle</a>
        <ul>
          <li><a class="nl" href="./#how">How it works</a></li>
          <li><a class="nl" href="./#features">Features</a></li>
          <li><a class="nl" href="./#recipe">Sample</a></li>
          <li><a class="nl" href="./#pricing">Pricing</a></li>
          <li><a class="nl" href="./#faq">FAQ</a></li>
        </ul>
        <a class="btn pri" href="./#join">Get notified</a>
      </nav>
    </header>
    <main class="band">
      <article class="wrap doc">
'''

FOOT = '''      </article>
    </main>
    <footer class="foot inv">
      <div class="wrap">
        <a class="logo" href="./" style="margin-right: 0">Forkle</a>
        <ul>
{links}
        </ul>
        <small>© Forkle. Forkle is not made by or linked to TikTok or Instagram.</small>
      </div>
    </footer>
  </body>
</html>
'''

PAGES = [('privacy.html', 'Privacy policy'), ('terms.html', 'Terms'), ('contact.html', 'Contact')]


def page(file, title, desc, body):
    links = '\n'.join(
        f'          <li><a href="{f}"{" aria-current=\"page\"" if f == file else ""}>{t}</a></li>' for f, t in PAGES)
    out = HEAD.format(title=title, desc=html.escape(desc), url=SITE + file, site=SITE) + body + FOOT.format(links=links)
    (ROOT / file).write_text(out)


def legal(md_file, file, title, desc):
    text = (ROOT / 'legal' / md_file).read_text()
    body = markdown.markdown(text)
    body = body.replace(EMAIL, f'<a href="mailto:{EMAIL}">{EMAIL}</a>')
    # The first paragraph after the title is the effective date: show it as a label.
    body = re.sub(r'<p>(Effective date: [^<]+)</p>', r'<p class="lab mute">\1</p>', body, count=1)
    page(file, title, desc, '\n'.join('        ' + line for line in body.splitlines()) + '\n')


legal('privacy-policy.md', 'privacy.html', 'Privacy policy',
      'What Forkle and its website do with information about you, in plain words.')
legal('terms.md', 'terms.html', 'Terms', 'The terms of use for the Forkle app.')
page('contact.html', 'Contact', 'How to get in touch with Forkle.', f'''        <h1>Contact</h1>
        <p class="lede">Questions, ideas, or a recipe that didn't come out right? Email us and we'll get back to you.</p>
        <p class="mail"><a href="mailto:{EMAIL}">{EMAIL}</a></p>
        <h2>Privacy requests</h2>
        <p>
          To see, correct or delete what we hold about you, email us with the Phone ID shown in the app under
          Settings, so we can find your records. To leave the waitlist, email us from the address you signed up with.
          The <a href="privacy.html">privacy policy</a> explains what we keep and why.
        </p>
        <h2>Subscriptions and refunds</h2>
        <p>
          Subscriptions are bought and managed through Google Play (and later the Apple App Store), which also handle
          refunds. In the app, Settings &gt; Manage subscription takes you there.
        </p>
''')
print('built', ', '.join(f for f, _ in PAGES))
