// Forkle website: the sample recipe card (servings, units, timers, rating), the sign-up form,
// smooth section links and the active nav item. The page reads fine without it.
{
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');

  /* Sample recipe: amounts for 2 servings, metric. us/upl are the US names. */
  const ING = [
    { a: 300, u: 'g', n: 'beef rump steak', p: 'thinly sliced', s: 'beef' },
    { a: 3, u: 'tbsp', n: 'cornflour', us: 'cornstarch' },
    { a: 1, u: '', n: 'red pepper', pl: 'red peppers', us: 'red bell pepper', upl: 'red bell peppers', p: 'sliced' },
    { a: 4, u: '', n: 'spring onion', pl: 'spring onions', us: 'scallion', upl: 'scallions', p: 'sliced' },
    { a: 2, u: '', n: 'garlic clove', pl: 'garlic cloves', p: 'crushed' },
    { a: 1, u: '', n: 'red chilli', pl: 'red chillies', us: 'red chile', upl: 'red chiles', p: 'sliced' },
    { a: 3, u: 'tbsp', n: 'sweet chilli sauce', us: 'sweet chili sauce' },
    { a: 2, u: 'tbsp', n: 'soy sauce' },
    { a: 1, u: 'tbsp', n: 'rice vinegar' },
    { a: 200, u: 'ml', n: 'vegetable oil', p: 'for frying', s: 'oil' },
  ];
  // Method steps: {n} is ingredient n's amount and short name; the number is the timer in minutes (0: none).
  const METH = [
    ['Toss {0} with {1} and a pinch of salt until every strip is coated.', 0],
    ['Heat {9} in a wok until shimmering. Fry the beef in 2 batches until crisp, then drain on kitchen paper.', 4],
    ['Pour off most of the oil. Stir-fry {2}, {3}, {4} and {5}.', 2],
    ['Add {6}, {7} and {8}. Bubble, toss the beef back in and serve straight away.', 1],
  ];
  const st = { serv: 2, us: false, stars: 4, fav: true, timer: null };

  const frac = (x) => {
    const q = Math.round(x * 4) / 4,
      w = Math.floor(q),
      f = { 0: '', 0.25: '¼', 0.5: '½', 0.75: '¾' }[q - w];
    return (w ? String(w) : f ? '' : '¼') + f;
  };
  function amount(i) {
    const q = (i.a * st.serv) / 2;
    if (i.u === 'g') {
      if (!st.us) return Math.round(q / 5) * 5 + ' g';
      const oz = Math.round((q / 28.35) * 2) / 2;
      return oz >= 16 ? frac(oz / 16) + ' lb' : frac(oz) + ' oz';
    }
    if (i.u === 'ml') {
      if (!st.us) return Math.round(q / 10) * 10 + ' ml';
      const c = q / 236.6;
      return c >= 0.25 ? frac(c) + (c > 1.1 ? ' cups' : ' cup') : frac(q / 14.79) + ' tbsp';
    }
    return i.u ? frac(q) + ' ' + i.u : frac(q);
  }
  function name(i) {
    const many = (i.a * st.serv) / 2 > 1;
    return st.us && i.us ? (many && i.upl ? i.upl : i.us) : many && i.pl ? i.pl : i.n;
  }
  const clock = (s) => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');

  function render() {
    for (const c of $$('.rc')) {
      $('output', c).textContent = st.serv + (st.serv > 1 ? ' servings' : ' serving');
      $('[data-act=less]', c).disabled = st.serv <= 1;
      $('[data-act=more]', c).disabled = st.serv >= 8;
      for (const b of $$('.seg button', c)) b.setAttribute('aria-pressed', String((b.dataset.u === 'us') === st.us));
      $('.ing', c).innerHTML = ING.map(
        (i) => `<li><b>${amount(i)}</b><span>${name(i)}${i.p ? ', ' + i.p : ''}</span></li>`,
      ).join('');
      $('.meth', c).innerHTML = METH.map(([t, m], k) => {
        const on = st.timer && st.timer.k === k;
        const text = t.replace(/\{(\d)\}/g, (_, n) => `<b>${amount(ING[n])} ${ING[n].s || name(ING[n])}</b>`);
        const btn = m
          ? `<br><button class="btn sec tmr" data-act="timer" data-k="${k}" data-m="${m}" aria-pressed="${on}">${on ? 'Stop · ' + clock(st.timer.left) : 'Timer · ' + m + ' min'}</button>`
          : '';
        return `<li><div>${text}${btn}</div></li>`;
      }).join('');
      $('.swap', c).innerHTML =
        `<b>Swap:</b> no beef? Use ${amount(ING[0])} firm tofu, pressed dry and cut into strips.`;
      $$('.stars button', c).forEach((b, k) => {
        b.classList.toggle('on', k < st.stars);
        b.setAttribute('aria-pressed', String(k < st.stars));
      });
      $('[data-act=fav]', c).setAttribute('aria-pressed', String(st.fav));
    }
  }

  let tick = null;
  function timer(k, m) {
    clearInterval(tick);
    if (st.timer && st.timer.k === k) {
      st.timer = null;
      render();
      return;
    }
    st.timer = { k, left: m * 60 };
    render();
    tick = setInterval(() => {
      st.timer.left--;
      if (st.timer.left <= 0) {
        clearInterval(tick);
        st.timer = null;
      }
      render();
    }, 1000);
  }

  document.addEventListener('click', (e) => {
    const go = e.target.closest('[data-go]');
    if (go) {
      const t = document.getElementById(go.getAttribute('href').slice(1));
      if (!t) return;
      e.preventDefault();
      t.scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth' });
      history.replaceState(null, '', go.getAttribute('href'));
      if (go.hasAttribute('data-focus')) {
        const i = $('input', t);
        if (i) setTimeout(() => i.focus({ preventScroll: true }), reduce.matches ? 0 : 500);
      }
      return;
    }
    const b = e.target.closest('[data-act]');
    if (!b) return;
    const a = b.dataset.act;
    if (a === 'timer') {
      timer(+b.dataset.k, +b.dataset.m);
      return;
    }
    if (a === 'less') st.serv = Math.max(1, st.serv - 1);
    if (a === 'more') st.serv = Math.min(8, st.serv + 1);
    if (a === 'unit') st.us = b.dataset.u === 'us';
    if (a === 'star') st.stars = +b.dataset.n === st.stars ? 0 : +b.dataset.n;
    if (a === 'fav') st.fav = !st.fav;
    render();
  });

  // Sign-up: adds the email to the waitlist table in Forkle's Supabase project (supabase/migrations/*_waitlist.sql
  // in the app repo). The publishable key is meant to be public: it can only call join_waitlist(), not read the list.
  const WAITLIST = 'https://aygaiwxnofhbqrgmygan.supabase.co/rest/v1/rpc/join_waitlist';
  const KEY = 'sb_publishable_vZ4kisdifUgQyhbZbbdu9g_ZAzlPGPc';
  const say = (f, bad, html) => {
    const i = $('input[type=email]', f);
    f.classList.toggle('bad', bad);
    i.setAttribute('aria-invalid', String(bad));
    $('.msg', f).innerHTML = html;
    if (bad) i.focus();
  };
  document.addEventListener('submit', async (e) => {
    const f = e.target.closest('.signup');
    if (!f) return;
    e.preventDefault();
    const btn = $('button', f);
    if (btn.disabled) return;
    const email = $('input[type=email]', f).value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
      say(f, true, '<span><b>Check your email address.</b> It should look like name@example.com.</span>');
      return;
    }
    const done = () => {
      say(f, false, 'Thanks, you are on the list. We will email you when Forkle is out.');
      $('input[type=email]', f).value = '';
    };
    if ($('.hp', f).value) return done(); // filled in by a bot: pretend it worked
    btn.disabled = true;
    f.setAttribute('aria-busy', 'true');
    try {
      const r = await fetch(WAITLIST, {
        method: 'POST',
        headers: { apikey: KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify({ p_email: email }),
      });
      if (r.ok) done();
      else if (r.status === 400)
        say(f, true, '<span><b>That email address was not accepted.</b> Check it and try again.</span>');
      else if (r.status === 429)
        say(f, true, '<span><b>Too many sign-ups from your connection.</b> Please try again in an hour.</span>');
      else throw new Error(String(r.status));
    } catch {
      say(f, true, '<span><b>Could not sign you up just now.</b> Check your connection and try again.</span>');
    } finally {
      btn.disabled = false;
      f.removeAttribute('aria-busy');
    }
  });

  // Active nav item
  const spy = new IntersectionObserver(
    (es) => {
      for (const e of es)
        if (e.isIntersecting) {
          const k = e.target.id;
          $$('.nl').forEach((l) => l.setAttribute('aria-current', String(l.dataset.k === k)));
        }
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  $$('[data-sec]').forEach((s) => spy.observe(s));

  render();
}
