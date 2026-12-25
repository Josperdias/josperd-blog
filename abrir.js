/* Liga o nome do rodapé da página inicial do blog. */
(function () {
  /* a versão exata da cena: ao mudar segredo.js ou segredo.mp3, publique e troque este número pelo do novo commit */
  var versao = '47f9432dcdc5e2f5067006484545f6bdb0892171', base = document.currentScript.src.replace(/@[^\/]*\/abrir\.js.*$/, '@' + versao + '/');
  function ligar() {
    var nome = document.querySelector('.site-infonbt a'), toques = 0, ultimo = 0, pronto = null;
    if (!nome || nome.hasAttribute('data-segredo') || location.pathname !== '/' || !window.Promise) return;
    nome.setAttribute('data-segredo', 'sim'); window.JosperdCena = base;
    function preparar() {
      if (!pronto) {
        pronto = new Promise(function (ok, erro) { var s = document.createElement('script'); s.src = base + 'segredo.js'; s.onload = ok; s.onerror = erro; document.head.appendChild(s); var a = new Audio(base + 'segredo.mp3'); a.preload = 'auto'; });
        pronto['catch'](function () { pronto = null; });
      }
      return pronto;
    }
    nome.style.touchAction = 'manipulation'; nome.style.webkitUserSelect = nome.style.userSelect = 'none'; nome.style.webkitTapHighlightColor = 'transparent';
    if (window.IntersectionObserver) new IntersectionObserver(function (v, o) { if (v[0].isIntersecting) { o.disconnect(); preparar(); } }).observe(nome); /* chegou no rodapé: já vai baixando */
    nome.addEventListener('mousedown', function (e) { if (e.detail > 1) e.preventDefault(); });
    nome.addEventListener('click', function (e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button) return;
      e.preventDefault(); var t = Date.now(); toques = t - ultimo < 1200 ? toques + 1 : 1; ultimo = t;
      if (toques < 3) { preparar(); return; }
      toques = 0; if (window.Segredo) window.Segredo.abrir(); else preparar().then(function () { window.Segredo.abrir(); }, function () {});
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ligar); else ligar();
})();
