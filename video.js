// Video na úvode: po kliknutí sa otvorí okno a prehrá sa so zvukom. Dovtedy sa nič nesťahuje.
// Úvodné stránky majú do 10. 1. 2027 novoročnú verziu, potom sa sama vráti bežná.
(function () {
  var b = document.querySelector('.video-vstup');
  if (!b) return;
  var pf = b.getAttribute('data-pf'), q = location.search, sviatky = Date.now() < Date.parse('2027-01-11T00:00:00+01:00');
  if (/[?&]pf=0/.test(q)) sviatky = false;
  if (pf && sviatky) {
    b.href = pf;
    b.querySelector('i').textContent = b.getAttribute('data-pf-info');
  }
  if (!window.HTMLDialogElement) return;
  b.addEventListener('click', function (e) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault();
    var d = document.createElement('dialog'), v = document.createElement('video'), x = document.createElement('button');
    d.className = 'video-okno';
    d.setAttribute('aria-label', b.querySelector('b').textContent);
    v.controls = true;
    v.setAttribute('playsinline', '');
    if (pf && sviatky) v.style.background = '#000'; // novoročná verzia nabieha z čiernej, náhľad by pred ňou blikol
    else v.poster = b.getAttribute('data-obal');
    v.src = b.href;
    x.type = 'button';
    x.textContent = '×';
    x.setAttribute('aria-label', b.getAttribute('data-zavriet'));
    x.onclick = function () { d.close(); };
    d.appendChild(v);
    d.appendChild(x);
    document.body.appendChild(d);
    d.addEventListener('click', function (k) { if (k.target === d) d.close(); });
    d.addEventListener('close', function () { v.pause(); v.removeAttribute('src'); v.load(); d.remove(); b.focus(); });
    d.showModal();
    var p = v.play();
    if (p && p.catch) p.catch(function () {});
  });
})();
