
const $$ = s => [...document.querySelectorAll(s)];
$$('[data-photo]').forEach(i => i.src = SITE.photo);
$$('[data-link]').forEach(a => {
  const k = a.dataset.link, v = SITE[k];
  if (!v) return a.remove();
  a.href = k === 'email' ? 'mailto:' + v : v;
  if (k !== 'email') { a.target = '_blank'; a.rel = 'noopener'; }
});
const menu = document.querySelector('.menu'), side = document.querySelector('.side');
menu.onclick = () => menu.setAttribute('aria-expanded', side.classList.toggle('open'));
$$('.side a').forEach(a => a.addEventListener('click', () => { side.classList.remove('open'); menu.setAttribute('aria-expanded', false); }));

const links = $$('.side li a[href^="#"]');
const seen = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.hash === '#' + e.target.id));
}), { rootMargin: '-30% 0px -60% 0px' });
$$('main section[id]').forEach(s => seen.observe(s));

const box = document.querySelector('dialog');
$$('.shot').forEach(b => b.onclick = () => { const i = b.querySelector('img'); box.querySelector('img').src = i.src; box.querySelector('img').alt = i.alt; box.showModal(); });
box.onclick = e => { if (e.target.tagName !== 'IMG') box.close(); };

$$('.tabs button').forEach(b => b.onclick = () => {
  $$('.tabs button').forEach(x => x.setAttribute('aria-pressed', x === b));
  $$('[data-brand]').forEach(p => p.hidden = p.dataset.brand !== b.dataset.tab);
});

const hero = document.querySelector('.phone video');
if (hero && matchMedia('(prefers-reduced-motion: reduce)').matches) { hero.removeAttribute('autoplay'); hero.pause(); hero.controls = true; }

const certs = document.getElementById('certs');
if (certs && SITE.certificates.length) {
  certs.innerHTML = '';
  SITE.certificates.forEach(c => {
    const d = document.createElement('div'), h = document.createElement('h4'), p = document.createElement('p');
    h.textContent = c.name; p.textContent = c.by + ', ' + c.year; d.append(h, p);
    if (c.link) { const a = document.createElement('a'); a.href = c.link; a.textContent = 'View certificate'; d.append(a); }
    certs.append(d);
  });
}

const form = document.querySelector('form');
if (form) form.onsubmit = async e => {
  e.preventDefault();
  const f = new FormData(form), note = document.getElementById('note');
  const text = `Name: ${f.get('name')}\nBusiness: ${f.get('business')}\nService: ${f.get('service')}\n\n${f.get('message')}`;
  if (SITE.email) {
    location.href = `mailto:${SITE.email}?subject=${encodeURIComponent('Project enquiry from ' + f.get('name'))}&body=${encodeURIComponent(text)}`;
    note.textContent = 'Your email app is opening. Press send there to deliver the message.';
  } else {
    try { await navigator.clipboard.writeText(text); note.innerHTML = 'Message copied. <a href="' + SITE.instagram + '" target="_blank" rel="noopener">Open Instagram</a> and paste it in a DM.'; }
    catch { note.textContent = 'Please send this message by Instagram DM:\n' + text; }
  }
};
