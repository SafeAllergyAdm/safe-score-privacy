// Sumário das páginas públicas do Safe Score. Sem JavaScript a página funciona igual;
// isto só abre o sumário em telas largas, fecha ao escolher um item no celular e marca a seção atual.
(function () {
  var caixa = document.querySelector('.sumario details');
  if (!caixa) return;

  var largo = window.matchMedia('(min-width: 960px)');
  function ajustar() { caixa.open = largo.matches; }
  ajustar();
  largo.addEventListener('change', ajustar);

  caixa.addEventListener('click', function (evento) {
    if (evento.target.closest('a') && !largo.matches) caixa.open = false;
  });

  if (!('IntersectionObserver' in window)) return;
  var links = {};
  caixa.querySelectorAll('a[href^="#"]').forEach(function (a) {
    links[decodeURIComponent(a.getAttribute('href').slice(1))] = a;
  });

  var observador = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
      if (!entrada.isIntersecting) return;
      var atual = links[entrada.target.id];
      if (!atual) return;
      Object.keys(links).forEach(function (id) { links[id].removeAttribute('aria-current'); });
      atual.setAttribute('aria-current', 'location');
    });
  }, { rootMargin: '-15% 0px -75% 0px' });

  document.querySelectorAll('.texto section[id]').forEach(function (secao) { observador.observe(secao); });
})();
