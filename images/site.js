/* ---------- scroll reveal ---------- */
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } });
}, { threshold: .12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

/* ---------- mobile menu + dropdowns (slide-in drawer) ---------- */
(function () {
  const menu = document.getElementById('mainmenu');
  const btn = document.querySelector('.menu-btn');
  if (!menu || !btn) return;
  const isMobile = () => window.matchMedia('(max-width:920px)').matches;

  // header row (close ✕ on the right + logo) at the top of the mobile drawer
  if (!menu.querySelector('.drawer-head')) {
    const li = document.createElement('li');
    li.className = 'drawer-head';
    li.innerHTML = '<button type="button" class="drawer-close" aria-label="סגירה">✕</button>' +
                   '<a href="index.html" class="drawer-logo-link"><img src="images/ein-yahav-logo.webp" alt="עין יהב"></a>';
    menu.insertBefore(li, menu.firstChild);
    li.querySelector('.drawer-close').addEventListener('click', () => close());
  }

  function sync() {
    const open = menu.classList.contains('open');
    document.body.classList.toggle('nav-open', open && isMobile());
  }
  function close() {
    menu.classList.remove('open');
    menu.querySelectorAll('.has-drop.open').forEach(d => d.classList.remove('open'));
    sync();
  }

  // menu-btn has an inline toggle; run sync right after it fires
  btn.addEventListener('click', () => setTimeout(sync, 0));

  // dropdown parent toggles submenu on mobile instead of navigating
  menu.querySelectorAll('.has-drop > .drop-toggle').forEach(t => {
    t.addEventListener('click', e => {
      if (isMobile()) { e.preventDefault(); t.closest('.has-drop').classList.toggle('open'); }
    });
  });

  // real links close the drawer
  menu.querySelectorAll('a:not(.drop-toggle)').forEach(a =>
    a.addEventListener('click', close));

  // click on the dark overlay (outside the drawer) closes it
  document.addEventListener('click', e => {
    if (document.body.classList.contains('nav-open') &&
        !menu.contains(e.target) && !btn.contains(e.target)) close();
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  window.addEventListener('resize', () => { if (!isMobile()) close(); });
})();

/* ---------- carousel ---------- */
(function () {
  const car = document.getElementById('carousel');
  if (!car) return;
  const track = document.getElementById('carTrack');
  const slides = track.children;
  const dotsWrap = document.getElementById('carDots');
  let i = 0, timer;
  const n = slides.length;
  for (let k = 0; k < n; k++) {
    const b = document.createElement('button');
    b.setAttribute('aria-label', 'תמונה ' + (k + 1));
    b.addEventListener('click', () => go(k, true));
    dotsWrap.appendChild(b);
  }
  const dots = dotsWrap.children;
  function render() {
    track.style.transform = 'translateX(' + (-i * 100) + '%)';
    for (let k = 0; k < n; k++) dots[k].classList.toggle('on', k === i);
  }
  function go(k, user) { i = (k + n) % n; render(); if (user) restart(); }
  function next() { go(i + 1); }
  function restart() { clearInterval(timer); timer = setInterval(next, 5000); }
  car.querySelector('.car-next').addEventListener('click', () => { go(i + 1); restart(); });
  car.querySelector('.car-prev').addEventListener('click', () => { go(i - 1); restart(); });
  render(); restart();
  car.addEventListener('mouseenter', () => clearInterval(timer));
  car.addEventListener('mouseleave', restart);
})();
