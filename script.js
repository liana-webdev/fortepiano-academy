const toggle = document.querySelector('.nav__toggle');
const links = document.querySelector('.nav__links');

toggle?.addEventListener('click', () => {
  const open = links.classList.toggle('is-open');
  toggle.setAttribute('aria-expanded', String(open));
});

// optional: smooth-scroll for same-page anchors
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', e=>{
    const id = a.getAttribute('href');
    const el = document.querySelector(id);
    if(el){ e.preventDefault(); el.scrollIntoView({behavior:'smooth', block:'start'}); }
    links.classList.remove('is-open');
    toggle.setAttribute('aria-expanded','false');
  });
});