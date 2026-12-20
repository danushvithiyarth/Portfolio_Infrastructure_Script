(function(){
  var KEY='theme', root=document.documentElement, mq=window.matchMedia('(prefers-color-scheme: dark)');
  function stored(){ try{ return localStorage.getItem(KEY); }catch(e){ return null; } }
  function save(t){ try{ localStorage.setItem(KEY,t); }catch(e){} }
  function apply(t){
    root.setAttribute('data-theme',t);
    var m=document.querySelector('meta[name="theme-color"]'); if(m) m.setAttribute('content', t==='dark'?'#0e1116':'#ffffff');
    var b=document.getElementById('themeToggle');
    if(b){ b.setAttribute('aria-pressed', t==='dark'); b.setAttribute('aria-label', t==='dark'?'Switch to light theme':'Switch to dark theme'); }
  }
  apply(stored() || (mq.matches ? 'dark' : 'light'));
  mq.addEventListener && mq.addEventListener('change', function(e){ if(!stored()) apply(e.matches?'dark':'light'); });
  document.addEventListener('DOMContentLoaded', function(){
    var b=document.createElement('button'); b.type='button'; b.id='themeToggle'; b.className='theme-toggle';
    b.innerHTML='<svg class="icon-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg><svg class="icon-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
    var nav=document.querySelector('.nav');
    if(nav){ nav.insertBefore(b, document.getElementById('navToggle')); } else { b.className+=' theme-toggle--fixed'; document.body.appendChild(b); }
    b.addEventListener('click', function(){ var t=root.getAttribute('data-theme')==='dark'?'light':'dark'; save(t); apply(t); });
    apply(root.getAttribute('data-theme'));
  });
})();
