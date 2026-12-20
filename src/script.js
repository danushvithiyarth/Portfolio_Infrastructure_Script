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

// Real deploy + edge status, read from this page's own HTTP response headers.
// Nothing is hard-coded: if a header is missing (e.g. opened locally), that item stays hidden.
async function loadSiteStatus(){
  if(location.protocol !== 'https:' && location.protocol !== 'http:') return;
  try{
    const res = await fetch(location.pathname, { method: 'HEAD', cache: 'no-store' });
    if(!res.ok) return;

    // Last deploy = when the file was last uploaded to S3 (Last-Modified header)
    const lm = res.headers.get('last-modified');
    const deployItem = document.getElementById('deployItem');
    if(lm && deployItem){
      const d = new Date(lm);
      if(!isNaN(d)){
        const fmt = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Europe/Riga', day: '2-digit', month: 'short', year: 'numeric',
          hour: '2-digit', minute: '2-digit', hour12: false
        }).format(d).replace(',', '').toUpperCase();
        document.getElementById('deployTime').textContent = fmt + ' RIX';
        document.getElementById('deployDot').classList.add('dot--live');
        deployItem.hidden = false;
      }
    }

    // Edge location + cache result, added by CloudFront on every response
    const pop = res.headers.get('x-amz-cf-pop');
    const xcache = res.headers.get('x-cache') || '';
    const edgeItem = document.getElementById('edgeItem');
    if(pop && edgeItem){
      document.getElementById('edgePop').textContent = pop.toUpperCase();
      const cacheEl = document.getElementById('edgeCache');
      cacheEl.textContent = /hit/i.test(xcache) ? 'HIT' : (/miss/i.test(xcache) ? 'MISS' : '--');
      edgeItem.hidden = false;
    }
  }catch(e){ /* stay hidden */ }
}
loadSiteStatus();

// Recent public GitHub activity: real data, hidden if the request fails or is empty.
async function loadGithubFeed(){
  try{
    const res = await fetch('https://api.github.com/users/danushvithiyarth/events/public?per_page=30');
    if(!res.ok) return;
    const pushes = (await res.json()).filter(e => e.type === 'PushEvent' && e.payload.commits && e.payload.commits.length).slice(0,5);
    if(!pushes.length) return;
    const list = document.getElementById('ghList');
    pushes.forEach(e => {
      const li = document.createElement('li');
      const repo = document.createElement('strong'); repo.textContent = e.repo.name.split('/')[1];
      const msg = document.createElement('span'); msg.textContent = e.payload.commits[0].message.split('\n')[0];
      const day = document.createElement('span'); day.textContent = e.created_at.slice(0,10);
      li.append(repo, msg, day); list.appendChild(li);
    });
    document.getElementById('ghFeed').hidden = false;
  }catch(err){ /* stay hidden */ }
}
loadGithubFeed();
