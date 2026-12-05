(() => {
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const store = { get: k => { try { return localStorage.getItem(k) } catch { return null } }, set: (k, v) => { try { localStorage.setItem(k, v) } catch {} } };

  /* ---- Data: certificates (taken from uploaded files) ---- */
  const ey = (title, date, id, skills) => ({ org: 'EY', issuer: 'Ernst & Young Associates LLP', title, date, dur: '2 hours', id, skills });
  const certs = [
    { org: 'LinkedIn Learning', issuer: 'LinkedIn Learning', title: 'Master Microsoft Excel (Learning Path)', date: 'Dec 4, 2026', dur: '14 h 54 min', id: '7abc6ce4f5f3300ad79945f4000100b7ce08a59e85677a24910d073491f8d648', skills: ['Microsoft Excel'] },
    { org: 'LinkedIn Learning', issuer: 'LinkedIn Learning', title: 'Finance Foundations', date: 'Dec 5, 2026', dur: '3 h 43 min', id: '3ea3f055a1fcea0e2a1a0cd5601be0658781e04387eac92b85064ae11aaf1095', skills: ['Corporate Finance', 'Financial Accounting'] },
    { org: 'LinkedIn Learning', issuer: 'LinkedIn Learning', title: 'Financial Modeling Foundations', date: 'Dec 5, 2026', dur: '3 h 32 min', id: '9b8dae81dfa2e46de84448fbc33611dc5e44e6c5a731a43444afbc29e3e7a2d6', skills: ['Financial Modeling'] },
    { org: 'LinkedIn Learning', issuer: 'LinkedIn Learning', title: 'HR Foundations: Core Human Resources', date: 'Dec 5, 2026', dur: '54 min', id: '8a8211d00259cbe8f8a45255809cbd5bae533778c48eb8a9775bdc6f2a8d91b8', skills: ['Human Resources (HR)'], extra: 'HRCI pre-approved: 0.75 recertification credits' },
    ey('Entrepreneurship & Innovation', 'Dec 1, 2026', 'VX1BP6SDQECJX', ['Entrepreneurship', 'Innovation']),
    ey('Agentic AI', 'Dec 1, 2026', 'WU3W19U86PJ2W', ['Agentic AI']),
    ey('Information & Media Literacy', 'Nov 30, 2026', 'DEJFQGLV224TC', ['Media Literacy']),
    ey('Design Thinking & UX/UI Fundamentals', 'Nov 30, 2026', 'WR86X8D9HUN7N', ['Design Thinking', 'UX/UI']),
    ey('AI Powered Cybersecurity', 'Nov 30, 2026', '4SWME0UGLHV4W', ['Cybersecurity', 'AI']),
    ey('AI In Creativity', 'Nov 30, 2026', 'VTL1GJFCJ6GUV', ['AI', 'Creativity']),
    ey('AI In Spreadsheets', 'Nov 30, 2026', 'IK9TFRUQAMO1F', ['AI', 'Spreadsheets']),
    ey('Prompt Engineering for Study and Work', 'Nov 29, 2026', 'IJ4VAE9IEML8L', ['Prompt Engineering']),
    ey('AI for Productivity', 'Nov 29, 2026', '1NFXRMZ52KNDT', ['AI', 'Productivity']),
    ey('AI Literacy Essentials', 'Nov 28, 2026', 'IGZQ5MI7Z9VRU', ['AI Literacy']),
    ey('Responsible AI and Ethics', 'Dec 5, 2026', '4YO894NBXDVCY', ['Responsible AI', 'Ethics']),
    ey('AI for Career Readiness', 'Dec 5, 2026', 'TFXP42GGSMNS7', ['AI', 'Career Readiness']),
    { org: 'LinkedIn Learning', issuer: 'LinkedIn Learning', title: 'Corporate Financial Statement Analysis', date: 'Dec 5, 2026', dur: '3 h 47 min', id: '4271c5e1b75ec798380202f872adec37cbeac320c3230f1194552d950253e1f4', skills: ['Financial Statement Analysis'] },
    { org: 'LinkedIn Learning', issuer: 'LinkedIn Learning', title: 'AI and Data-Driven Decision-Making for HR', date: 'Dec 5, 2026', dur: '1 h 37 min', id: '0e720c7c83369725c09a5a29d6afcce39d1bdf18fcaf80a19b25bdb45699b74b', skills: ['Human Resources (HR)', 'Data-driven Decision Making', 'Artificial Intelligence (AI)'] },
    { org: 'LinkedIn Learning', issuer: 'LinkedIn Learning', title: 'The Role of Business Analysis in Data Analytics', date: 'Dec 5, 2026', dur: '50 min', id: 'b3d5ecfef325c77e7366702f6907903f7329e29ed72aabf44eaa5e20077118c3', skills: ['Data Analytics', 'Business Analysis'] },
    { org: 'LinkedIn Learning', issuer: 'LinkedIn Learning', title: 'Introduction to Business Analytics', date: 'Dec 5, 2026', dur: '58 min', id: 'bdad09c11d561c03e43df37fe42fb2174126b4f4f513dda1332e66c62278406c', skills: ['Business Analytics'] },
    { org: 'LinkedIn Learning', issuer: 'LinkedIn Learning', title: 'Human Resources: Payroll', date: 'Dec 5, 2026', dur: '34 min', id: 'b914e24e365bf0b480a6b1d4d324ee9876c3bd57c502713385e1055d7f0ccbc4', skills: ['Payroll Administration'] }
  ];
  const skillGroups = [
    ['Finance', [['Microsoft Excel', 'Proficient'], ['Financial modeling', 'Foundation'], ['Corporate finance & accounting', 'Foundation']]],
    ['Human resources', [['Recruitment & screening', 'Hands-on'], ['Employee & candidate records', 'Hands-on'], ['HR fundamentals', 'Foundation']]],
    ['AI & digital', [['Prompt engineering', 'Foundation'], ['AI for productivity', 'Foundation'], ['MS Word, Excel, PowerPoint', 'Proficient']]],
    ['Soft skills', [['Communication', 'Strong'], ['Teamwork', 'Strong'], ['Analytical thinking & problem solving', 'Strong']]]
  ];
  const lvl = { Proficient: 85, Strong: 85, 'Hands-on': 70, Foundation: 45 };
  const tools = ['Microsoft Excel', 'MS Word', 'MS PowerPoint', 'AI assistants', 'Spreadsheet AI'];

  /* ---- Render skills ---- */
  const sg = $('#skillGrid');
  skillGroups.forEach(([name, list]) => {
    sg.insertAdjacentHTML('beforeend', `<div class="card reveal"><h3>${name}</h3>${list.map(([s, v]) =>
      `<div class="skill"><span>${s}</span><span>${v}</span></div><div class="bar" role="img" aria-label="${s}: ${v}"><i data-w="${lvl[v]}"></i></div>`).join('')}</div>`);
  });
  sg.insertAdjacentHTML('beforeend', `<div class="card reveal"><h3>Tools &amp; technologies</h3><div class="chips">${tools.map(t => `<span class="chip">${t}</span>`).join('')}</div></div>`);

  /* ---- Render certificates ---- */
  const cg = $('#certGrid'); $('#cAll').textContent = certs.length;
  const certCard = c => `<article class="card cert reveal" data-org="${c.org}"><p class="org">${c.issuer}</p><h3>${c.title}</h3>
    <p class="meta">Completed ${c.date} &middot; ${c.dur}</p>${c.extra ? `<p class="meta">${c.extra}</p>` : ''}
    <div class="chips">${c.skills.map(s => `<span class="chip">${s}</span>`).join('')}</div>
    <p class="meta">Certificate ID: <code title="${c.id}">${c.id.length > 20 ? c.id.slice(0, 16) + '…' : c.id}</code></p></article>`;
  cg.innerHTML = certs.map(certCard).join('');
  $$('.tab').forEach(t => t.addEventListener('click', () => {
    $$('.tab').forEach(x => { x.classList.remove('on'); x.setAttribute('aria-selected', 'false') });
    t.classList.add('on'); t.setAttribute('aria-selected', 'true');
    $$('.cert', cg).forEach(c => c.hidden = t.dataset.f !== 'all' && c.dataset.org !== t.dataset.f);
  }));

  /* ---- Reveal + skill bars ---- */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    $$('.bar i', e.target).forEach(b => b.style.width = b.dataset.w + '%');
    io.unobserve(e.target);
  }), { threshold: .12 });
  $$('.reveal').forEach(el => io.observe(el));

  /* ---- Theme ---- */
  const root = document.documentElement, tbtn = $('#theme');
  const setTheme = t => { root.dataset.theme = t; tbtn.innerHTML = `<i class="fa-solid fa-${t === 'dark' ? 'sun' : 'moon'}"></i>`; store.set('theme', t) };
  setTheme(store.get('theme') || (matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light'));
  tbtn.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));

  /* ---- Mobile menu ---- */
  const menu = $('#menu'), burger = $('#burger');
  const closeMenu = () => { menu.classList.remove('show'); burger.setAttribute('aria-expanded', 'false') };
  burger.addEventListener('click', () => burger.setAttribute('aria-expanded', menu.classList.toggle('show')));
  $$('#menu a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => e.key === 'Escape' && closeMenu());

  /* ---- Active nav + back to top ---- */
  const links = $$('#menu a'), top = $('#top');
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(l => l.classList.toggle('active', l.hash === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  $$('main section').forEach(s => spy.observe(s));
  addEventListener('scroll', () => top.classList.toggle('show', scrollY > 600), { passive: true });
  top.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---- Project cards ---- */
  $$('.project').forEach(card => {
    const btn = $('.more', card);
    const toggle = () => { const o = card.classList.toggle('open'); btn.setAttribute('aria-expanded', o); btn.textContent = o ? 'Hide details' : 'View details' };
    btn.addEventListener('click', toggle);
  });

  /* ---- Typed text ---- */
  const words = ['Finance', 'Human Resources', 'AI-enabled decisions'], typed = $('#typed');
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) typed.textContent = words[0];
  else { let w = 0, i = 0, del = false;
    (function tick() {
      const cur = words[w]; typed.textContent = cur.slice(0, i);
      if (!del && i === cur.length) { del = true; return setTimeout(tick, 1400) }
      if (del && i === 0) { del = false; w = (w + 1) % words.length }
      i += del ? -1 : 1; setTimeout(tick, del ? 40 : 80);
    })(); }

  /* ---- Contact form validation ---- */
  const form = $('#form');
  const rules = [['name', 'eName', v => v.trim().length >= 2, 'Enter your name (at least 2 characters).'],
    ['email', 'eEmail', v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), 'Enter a valid email address.'],
    ['msg', 'eMsg', v => v.trim().length >= 10, 'Write a message of at least 10 characters.']];
  form.addEventListener('submit', e => {
    e.preventDefault(); let ok = true;
    rules.forEach(([id, eid, test, msg]) => {
      const f = $('#' + id), good = test(f.value);
      f.classList.toggle('bad', !good); f.setAttribute('aria-invalid', !good);
      $('#' + eid).textContent = good ? '' : msg; ok = ok && good;
    });
    if (!ok) return;
    const body = `${$('#msg').value}\n\nFrom: ${$('#name').value} (${$('#email').value})`;
    location.href = `mailto:shreyasingh25112@gmail.com?subject=${encodeURIComponent('Portfolio enquiry from ' + $('#name').value)}&body=${encodeURIComponent(body)}`;
    $('#status').textContent = 'Opening your email app to send the message.'; form.reset();
  });
  $('#year').textContent = new Date().getFullYear();
})();
