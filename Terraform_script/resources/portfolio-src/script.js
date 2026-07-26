// Live clock (Riga time)
function updateClock(){
  const el = document.getElementById('clock');
  if(!el) return;
  const now = new Date();
  const opts = { timeZone: 'Europe/Riga', hour:'2-digit', minute:'2-digit', second:'2-digit', hour12:false };
  try{
    el.textContent = new Intl.DateTimeFormat('en-GB', opts).format(now) + ' RIX';
  }catch(e){
    el.textContent = now.toLocaleTimeString() + ' RIX';
  }
}
updateClock();
setInterval(updateClock, 1000);

// Scroll percentage, progress bar, and subtle hero parallax
const scrollBar = document.getElementById('scrollBar');
const heroGhost = document.querySelector('.hero-name-ghost');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function updateScroll(){
  const el = document.getElementById('scrollPct');
  const h = document.documentElement;
  const scrollTop = h.scrollTop || document.body.scrollTop;
  const scrollHeight = (h.scrollHeight || document.body.scrollHeight) - h.clientHeight;
  const pct = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;

  if(el) el.textContent = pct.toFixed(2);
  if(scrollBar) scrollBar.style.width = pct.toFixed(2) + '%';
  if(heroGhost && !prefersReducedMotion){
    heroGhost.style.transform = `translateY(${scrollTop * 0.06}px)`;
  }
}
window.addEventListener('scroll', updateScroll, { passive: true });
updateScroll();

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navMobile = document.getElementById('navMobile');
if(navToggle && navMobile){
  navToggle.addEventListener('click', () => {
    const isOpen = navMobile.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen);
  });
  navMobile.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      navMobile.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Reveal on scroll
const revealEls = document.querySelectorAll('.reveal');
if('IntersectionObserver' in window){
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => io.observe(el));
}else{
  revealEls.forEach(el => el.classList.add('is-visible'));
}
