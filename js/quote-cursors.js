/* The two quotes under the mentors each give the pointer a shape of its own:
   - Tagore ("A lamp can never light another lamp..."): a burning diya, a clay oil lamp, with a flickering flame.
   - Confucius ("When I walk along with two others..."): three people walking side by side, "I" in white in the
     middle and the two companions, the teachers, in gold: a man and a woman. They keep walking the whole time the pointer
     is over the quote, facing the way it last moved.
   A CSS cursor image cannot animate, so with a mouse or trackpad each shape is an element that follows the pointer
   while the real cursor is hidden over its quote (css .quote-cursor). Phones and tablets have no hover, so there
   each shape stands to the right of its quote instead (css .quote-figure), and the walkers turn around every three
   seconds. The animation holds still for reduced motion. `tip` is the pointer's hot spot in the drawing. */
(function () {
  if (!window.matchMedia) return;
  var canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  var LAMP =
    '<span class="lamp-glow"></span>' +
    '<svg viewBox="0 0 48 48" width="48" height="48" focusable="false">' +
      '<defs>' +
        '<linearGradient id="lamp-flame" x1="0" y1="1" x2="0" y2="0">' +
          '<stop offset="0" stop-color="#ff7a1a"/><stop offset=".55" stop-color="#fdbb30"/><stop offset="1" stop-color="#fff2b0"/>' +
        '</linearGradient>' +
        '<linearGradient id="lamp-clay" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0" stop-color="#d9833f"/><stop offset="1" stop-color="#8f4317"/>' +
        '</linearGradient>' +
      '</defs>' +
      '<g class="lamp-flame">' +
        '<path d="M24 5C27.5 12 30.5 16.5 30.5 21.5 30.5 25.6 27.6 28.5 24 28.5S17.5 25.6 17.5 21.5C17.5 16.5 20.5 12 24 5Z" fill="url(#lamp-flame)"/>' +
        '<path d="M24 14C25.8 18 27 20.4 27 23 27 25 25.7 26.5 24 26.5S21 25 21 23C21 20.4 22.2 18 24 14Z" fill="#fffbe6"/>' +
      '</g>' +
      '<path d="M23.4 28.6h1.2v2.4h-1.2z" fill="#3a2a1a"/>' +
      '<path d="M5 31C9.5 41.5 38.5 41.5 43 31 37 33.5 11 33.5 5 31Z" fill="url(#lamp-clay)" stroke="#6b3110" stroke-width=".8"/>' +
      '<ellipse cx="24" cy="31.6" rx="19" ry="2.6" fill="#f0a24f" stroke="#6b3110" stroke-width=".8"/>' +
      '<ellipse cx="24" cy="31.6" rx="14" ry="1.5" fill="#4a2410"/>' +
    '</svg>';

  // One walker standing on the ground line G, scaled by s, x at the middle of the body; who is 'man' or 'woman'
  // (the two teachers, in gold) or 'me' (white). Far arm and leg first, then the body and its clothes, the head,
  // and the near leg and arm on top. Each limb is an upper part that turns at the shoulder or hip and a lower part
  // that turns at the elbow or knee; d staggers their steps. They face right; css mirrors them for the left.
  var G = 43;
  function n(v) { return +v.toFixed(2); }
  function at(x, y) { return ' style="transform-origin:' + n(x) + 'px ' + n(y) + 'px"'; }
  function seg(x1, y1, x2, y2, extra) {
    return '<line x1="' + n(x1) + '" y1="' + n(y1) + '" x2="' + n(x2) + '" y2="' + n(y2) + '"' + (extra || '') + '/>';
  }
  function path(cls, d) { return '<path class="' + cls + '" d="' + d.replace(/-?\d+\.\d+/g, function (v) { return n(+v); }) + '"/>'; }
  function limb(cls, x, top, mid, end, foot) {
    return '<g class="' + cls + '"' + at(x, top) + '>' + seg(x, top, x, mid) +
      '<g class="lower"' + at(x, mid) + '>' + seg(x, mid, x, end) + (foot ? seg(x, end, x + 2.4, end) : '') +
      '</g></g>';
  }
  function walker(x, s, who, d) {
    var foot = G - 1.3, head = G - 35 * s, r = 3.6 * s, sh = G - 28.5 * s, hip = G - 17 * s,
        knee = G - 8.5 * s, elbow = sh + 6.2 * s, hand = elbow + 6 * s, hx = x + 0.4;
    var back = '', clothes = '', front = '';
    if (who === 'man') {
      // Broad shoulders, a belted tunic to mid-thigh and short hair.
      clothes = path('robe', 'M' + (x - 3.2) + ' ' + sh + 'L' + (x + 3.2) + ' ' + sh + 'L' + (x + 3.9) + ' ' + (hip + 4.5) +
        'L' + (x - 3.9) + ' ' + (hip + 4.5) + 'Z') + seg(x - 3.5, hip - 1.5, x + 3.5, hip - 1.5, ' class="belt"');
      front = path('hair', 'M' + (hx - r - 0.2) + ' ' + (head + 1.2) + 'A' + (r + 0.2) + ' ' + (r + 0.2) + ' 0 0 1 ' +
        (hx + r + 0.1) + ' ' + (head - 1.0) + 'Z');
    } else if (who === 'woman') {
      // A long dress that flares to the calf, a bun and hair falling down her back.
      back = path('hair', 'M' + (hx - 0.5) + ' ' + (head - r) + 'Q' + (hx - r - 2.4) + ' ' + (head + 1) + ' ' +
        (hx - 3.2) + ' ' + (sh + 3) + 'L' + (hx - 1.2) + ' ' + (sh + 2) + 'Q' + (hx - 1.6) + ' ' + head + ' ' + hx + ' ' + head + 'Z') +
        '<circle class="hair" cx="' + n(hx - r) + '" cy="' + n(head - r * 0.6) + '" r="' + n(1.9 * s) + '"/>';
      clothes = path('robe', 'M' + (x - 2.2) + ' ' + sh + 'L' + (x + 2.2) + ' ' + sh + 'L' + (x + 2.8) + ' ' + (hip - 1.5) +
        'Q' + (x + 5.8) + ' ' + (knee + 3) + ' ' + (x + 5.6) + ' ' + (knee + 4.5) + 'Q' + x + ' ' + (knee + 5.8) + ' ' +
        (x - 5.6) + ' ' + (knee + 4.5) + 'Q' + (x - 5.8) + ' ' + (knee + 3) + ' ' + (x - 2.8) + ' ' + (hip - 1.5) + 'Z') +
        seg(x - 2.8, hip - 2.6, x + 2.8, hip - 2.6, ' class="belt"');
    }
    return '<g class="walker walker-' + who + '" style="--d:' + d + 's">' +
      '<g class="walker-body"' + at(x, G) + '><g class="walker-bob">' +
        limb('arm side-b far', x, sh, elbow, hand) +
        limb('leg side-b far', x, hip, knee, foot, true) +
        back + seg(x, sh, x, hip, ' class="torso"') + clothes +
        '<circle cx="' + n(hx) + '" cy="' + n(head) + '" r="' + n(r) + '"/>' + front +
        limb('leg side-a', x, hip, knee, foot, true) +
        limb('arm side-a', x, sh, elbow, hand) +
      '</g></g></g>';
  }
  var WALK =
    '<svg viewBox="0 0 84 46" width="76" height="42" focusable="false">' +
      walker(15, 1.03, 'man', -0.1) + walker(69, 0.97, 'woman', -0.22) + walker(42, 0.92, 'me', 0) +
    '</svg>';

  var shapes = [
    { zone: '.quote-lamp', cls: 'lamp-cursor', html: LAMP, tip: [24, 5] },
    { zone: '.quote-walk', cls: 'walk-cursor', html: WALK, tip: [38, 7] }
  ];

  if (!canHover) {
    var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    shapes.forEach(function (s) {
      var zone = document.querySelector(s.zone);
      if (!zone) return;
      var fig = document.createElement('div');
      fig.className = 'quote-figure ' + s.cls + ' is-on';
      fig.setAttribute('aria-hidden', 'true');
      fig.innerHTML = s.html;
      zone.classList.add('has-figure');
      zone.appendChild(fig);
      if (s.cls === 'walk-cursor' && !still) {
        setInterval(function () { fig.classList.toggle('is-left'); }, 3000);
      }
    });
    return;
  }

  shapes.forEach(function (s) {
    var zone = document.querySelector(s.zone);
    if (!zone) return;
    var el = document.createElement('div');
    el.className = 'quote-cursor ' + s.cls;
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = s.html;
    document.body.appendChild(el);

    var x = 0, y = 0, lastX = null, queued = false;
    function place() {
      queued = false;
      el.style.transform = 'translate(' + (x - s.tip[0]) + 'px,' + (y - s.tip[1]) + 'px)';
    }
    function off() { zone.classList.remove('is-lit'); el.classList.remove('is-on'); }
    function move(e) {
      x = e.clientX; y = e.clientY;
      // The walkers face the way the pointer last went.
      if (lastX !== null && Math.abs(x - lastX) > 0.5) el.classList.toggle('is-left', x < lastX);
      lastX = x;
      if (!queued) { queued = true; requestAnimationFrame(place); }
    }
    zone.addEventListener('pointerenter', function (e) {
      if (e.pointerType !== 'mouse') return;
      x = e.clientX; y = e.clientY; lastX = x; place();
      zone.classList.add('is-lit');
      el.classList.add('is-on');
    });
    zone.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse') move(e); });
    zone.addEventListener('pointerleave', off);
    // Scrolling under a still pointer can carry the quote away without a pointerleave.
    window.addEventListener('scroll', function () {
      if (!el.classList.contains('is-on')) return;
      var r = zone.getBoundingClientRect();
      if (x < r.left || x > r.right || y < r.top || y > r.bottom) off();
    }, { passive: true });
  });
})();
