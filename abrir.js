/* Liga o nome do rodapé da página inicial do blog. */
(function () {
  /* a cena vem da versão escrita em versao.txt (o número do commit). Para atualizar: publique a cena e depois troque o número lá; o tema do blog não muda.
     Se o versao.txt não responder em 2,5 s, vale a versão abaixo. */
  var versao = 'eb2080c4d15beb0f16a5806ef419fc665eb757c1', raiz = document.currentScript.src.replace(/@[^\/]*\/abrir\.js.*$/, '@');
  function qual() {
    return new Promise(function (ok) {
      setTimeout(function () { ok(versao); }, 2500); if (!window.fetch) return ok(versao);
      fetch('https://raw.githubusercontent.com/Josperdias/josperd-blog/main/versao.txt').then(function (r) { return r.ok ? r.text() : ''; }).then(function (x) { x = x.trim(); ok(/^[0-9a-f]{40}$/.test(x) ? x : versao); }, function () { ok(versao); });
    });
  }
  function ligar() {
    var nome = document.querySelector('.site-infonbt a'), toques = 0, ultimo = 0, pronto = null;
    if (!nome || nome.hasAttribute('data-segredo') || location.pathname !== '/' || !window.Promise) return;
    nome.setAttribute('data-segredo', 'sim');
    function preparar() {
      if (!pronto) {
        pronto = qual().then(function (v) { return new Promise(function (ok, erro) { var base = window.JosperdCena = raiz + v + '/', s = document.createElement('script'); s.src = base + 'segredo.js'; s.onload = ok; s.onerror = erro; document.head.appendChild(s); var a = new Audio(base + 'segredo.mp3'); a.preload = 'auto'; }); });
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
