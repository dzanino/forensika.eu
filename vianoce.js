// Sneh na úvode a vločka s mierkou. Zmizne po 31. 12. 2026 o 23:59
(function () {
  var i, a, b, d = '', uvod = document.querySelector('main#top > .hero');
  function bod(r, u) { return (Math.cos(u) * r).toFixed(2) + ' ' + (Math.sin(u) * r).toFixed(2); }
  for (i = 0; i < 6; i++) {
    a = i * Math.PI / 3 - Math.PI / 2;
    d += 'M0 0L' + bod(20, a);
    [[7, 4.5], [11.5, 6], [16, 3.5]].forEach(function (k) {
      [-1, 1].forEach(function (z) { b = a + z * Math.PI / 3; d += 'M' + bod(k[0], a) + 'l' + bod(k[1], b); });
    });
    d += 'M' + bod(4.5, a) + 'L' + bod(4.5, a + Math.PI / 3);
  }
  var css = document.createElement('style');
  css.textContent = '.krystal{fill:none;stroke:#CFE6F7;stroke-width:1.3;stroke-linecap:round;stroke-linejoin:round}' +
    '.brand .krystal{width:22px;height:22px;margin-left:-2px;opacity:.8}' +
    '.sneh{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:0}main#top>.hero>.wrap{position:relative;z-index:1}' +
    '.sneh .krystal{position:absolute;top:-40px;animation:pad linear infinite}@keyframes pad{0%{transform:translate(0,0) rotate(0)}50%{transform:translate(26px,520px) rotate(70deg)}100%{transform:translate(-8px,1040px) rotate(150deg)}}' +
    '.stopa{position:absolute;right:max(20px,calc(50% - 540px));top:92px;width:132px;height:auto;opacity:.9;z-index:0;pointer-events:none}' +
    '.stopa text{font:600 7px ui-monospace,Menlo,monospace;fill:#CFE6F7}' +
    '@media (max-width:900px){.stopa{width:84px;top:26px;right:16px}}@media (max-width:700px){.sneh{opacity:.5}.sneh .krystal:nth-child(n+9){display:none}}' +
    '@media (prefers-reduced-motion:reduce){.sneh{display:none}}';
  document.head.appendChild(css);
  var kr = '<path d="' + d + '"/>';
  if (!uvod) document.querySelectorAll('header .brand').forEach(function (e) { e.insertAdjacentHTML('beforeend', '<svg class="krystal" viewBox="-22 -22 44 44" aria-hidden="true">' + kr + '</svg>'); });
  if (!uvod) return;
  var s = '', x = [4, 13, 22, 31, 43, 58, 67, 76, 85, 94, 9, 37, 71, 89], v = [15, 10, 20, 12, 9, 13, 10, 18, 12, 16, 9, 14, 11, 10];
  x.forEach(function (l, k) { s += '<svg class="krystal" viewBox="-22 -22 44 44" style="left:' + l + '%;width:' + v[k] + 'px;opacity:' + (.22 + v[k] / 60).toFixed(2) + ';animation-duration:' + (52 - v[k] * 1.3).toFixed(0) + 's;animation-delay:-' + (k * 7.3 % 41).toFixed(1) + 's">' + kr + '</svg>'; });
  // Mierka v tvare L ako pri fotografovaní stôp
  var m = '', t;
  for (t = 0; t <= 20; t++) {
    var h = t % 10 ? (t % 5 ? 3 : 4.5) : 6.5;
    m += 'M' + (14 + t * 4) + ' 97v-' + h + 'M13 ' + (96 - t * 4) + 'h' + h;
  }
  var stopa = '<svg class="stopa" viewBox="0 0 116 112" aria-hidden="true"><path d="M4 8v98h108v-9H13V8z" fill="#CFE6F7" fill-opacity=".16" stroke="#CFE6F7" stroke-width=".9"/><path d="' + m + '" stroke="#CFE6F7" stroke-width=".8"/><text x="51.5" y="104">1</text><text x="89" y="104">2 mm</text><g class="krystal" transform="translate(60 48) scale(1.7)">' + kr + '</g></svg>';
  uvod.insertAdjacentHTML('afterbegin', '<div class="sneh" aria-hidden="true">' + s + '</div>' + stopa);
})();
