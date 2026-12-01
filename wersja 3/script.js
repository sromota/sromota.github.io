/* Skrypt wspólny dla wszystkich podstron: język, rozmiar czcionki, kontrast, menu mobilne, filtry wyników */
(function(){
  var root = document.documentElement, body = document.body;

  /* Język PL/EN (zapamiętywany między podstronami) */
  function setLang(l){
    root.setAttribute('data-lang', l);
    root.setAttribute('lang', l);
    document.querySelectorAll('[data-set-lang]').forEach(function(b){
      b.setAttribute('aria-pressed', b.dataset.setLang === l ? 'true' : 'false');
    });
    try{ localStorage.setItem('lang', l); }catch(e){}
  }
  document.querySelectorAll('[data-set-lang]').forEach(function(b){
    b.addEventListener('click', function(){ setLang(b.dataset.setLang); });
  });
  try{ var saved = localStorage.getItem('lang'); if(saved){ setLang(saved); } }catch(e){}

  /* Rozmiar czcionki */
  var size = 16;
  try{ size = parseInt(localStorage.getItem('fs'), 10) || 16; }catch(e){}
  function applySize(){
    root.style.setProperty('--base-size', size + 'px');
    try{ localStorage.setItem('fs', size); }catch(e){}
  }
  applySize();
  document.getElementById('fs-plus').onclick  = function(){ size = Math.min(22, size + 1); applySize(); };
  document.getElementById('fs-minus').onclick = function(){ size = Math.max(13, size - 1); applySize(); };
  document.getElementById('fs-reset').onclick = function(){ size = 16; applySize(); };

  /* Wysoki kontrast */
  try{ if(localStorage.getItem('hc') === '1'){ body.classList.add('hc'); } }catch(e){}
  document.getElementById('hc-toggle').onclick = function(){
    var on = body.classList.toggle('hc');
    try{ localStorage.setItem('hc', on ? '1' : '0'); }catch(e){}
  };

  /* Menu mobilne */
  var nav = document.getElementById('mainNav'), tg = nav.querySelector('.nav-toggle');
  tg.addEventListener('click', function(){
    var open = nav.classList.toggle('open');
    tg.setAttribute('aria-expanded', open);
  });

  /* Filtry w „Wyniki i publikacje” (tylko na stronie wyniki.html) */
  var tabs = document.querySelectorAll('#outputTabs button');
  tabs.forEach(function(t){
    t.addEventListener('click', function(){
      tabs.forEach(function(x){ x.setAttribute('aria-selected', x === t ? 'true' : 'false'); });
      var f = t.dataset.filter;
      document.querySelectorAll('#outputList .output-item').forEach(function(li){
        li.hidden = !(f === 'all' || li.dataset.type === f);
      });
    });
  });

  var y = document.getElementById('year');
  if(y){ y.textContent = new Date().getFullYear(); }
})();
