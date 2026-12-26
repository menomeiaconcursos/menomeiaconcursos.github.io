// Loja Me Nomeia: entrada ao rolar, busca da vitrine, barra fixa e zoom das páginas.
(function () {
  var els = document.querySelectorAll('.revela');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach(function (el, i) {
      el.style.transitionDelay = (i % 4) * 70 + 'ms';
      io.observe(el);
    });
  } else {
    els.forEach(function (el) { el.classList.add('visto'); });
  }

  // busca da vitrine
  var busca = document.getElementById('busca');
  if (busca) {
    var cards = document.querySelectorAll('.card');
    var vazio = document.querySelector('.sem-resultado');
    var tira = function (s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); };
    busca.addEventListener('input', function () {
      var q = tira(busca.value.trim()), n = 0;
      cards.forEach(function (c) {
        var ok = !q || tira(c.dataset.busca).indexOf(q) > -1;
        c.hidden = !ok; if (ok) n++;
      });
      if (vazio) vazio.hidden = n > 0;
    });
  }

  // barra fixa: aparece depois do topo da LP e some na seção de planos
  var barra = document.querySelector('.barra');
  var hero = document.querySelector('.hero');
  var planos = document.getElementById('planos');
  if (barra && hero && 'IntersectionObserver' in window) {
    var heroFora = false, planosVisivel = false;
    var atualiza = function () {
      var on = heroFora && !planosVisivel;
      barra.classList.toggle('on', on);
      document.body.classList.toggle('barra-on', on);
      barra.setAttribute('aria-hidden', on ? 'false' : 'true');
    };
    new IntersectionObserver(function (es) { heroFora = !es[0].isIntersecting; atualiza(); }).observe(hero);
    if (planos) new IntersectionObserver(function (es) { planosVisivel = es[0].isIntersecting; atualiza(); }, { threshold: 0.2 }).observe(planos);
  }

  // zoom das páginas de prévia
  var dlg = document.querySelector('.zoom');
  if (dlg && dlg.showModal) {
    var img = dlg.querySelector('img');
    document.querySelectorAll('.prev-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        img.src = b.dataset.img; img.alt = b.getAttribute('aria-label') || '';
        dlg.showModal();
      });
    });
    dlg.addEventListener('click', function (e) { if (e.target === dlg || e.target.classList.contains('zoom-x')) dlg.close(); });
  }
})();
