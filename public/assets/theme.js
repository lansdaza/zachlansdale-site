/* Light by day, dark by night. Loaded in <head> so the first paint is already right.
   Sunrise and sunset are worked out from the date and the visitor's clock (no location asked):
   their time zone stands in for longitude, and its region gives a rough latitude. Close enough to feel right. */
(function () {
  var KEY = 'zl-theme', R = Math.PI / 180, DAY = 864e5;
  var LAT = (function () {
    var z = ''; try { z = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) { }
    if (/^(Australia|Pacific\/Auckland)/.test(z)) return -35;
    if (/^America\/(Sao_Paulo|Argentina|Santiago|Montevideo)|^Africa\/Johannesburg/.test(z)) return -28;
    if (/^Europe\/(Oslo|Stockholm|Helsinki|Tallinn|Riga)|^Atlantic\/Reykjavik/.test(z)) return 60;
    if (/^Europe/.test(z) || /^America\/(Vancouver|Edmonton|Winnipeg)/.test(z)) return 51;
    if (/^Asia\/(Singapore|Jakarta|Kuala_Lumpur|Bangkok|Manila)|^America\/(Bogota|Lima|Caracas)|^Africa\/(Lagos|Nairobi)/.test(z)) return 5;
    if (/^Asia\/(Kolkata|Dubai|Riyadh|Hong_Kong)|^America\/(Mexico_City|Puerto_Rico)|^Pacific\/Honolulu/.test(z)) return 22;
    return 40;
  })();
  function sun(d) {
    var y = d.getFullYear(), start = new Date(y, 0, 1), n = Math.floor((d - start) / DAY) + 1;
    var lat = LAT * R, dec = 23.44 * R * Math.sin(2 * Math.PI * (284 + n) / 365);
    var c = (Math.sin(-0.833 * R) - Math.sin(lat) * Math.sin(dec)) / (Math.cos(lat) * Math.cos(dec));
    var half = Math.acos(Math.max(-1, Math.min(1, c))) / R / 15;                     // hours from noon to sunset
    var B = 2 * Math.PI * (n - 81) / 364, eot = 9.87 * Math.sin(2 * B) - 7.53 * Math.cos(B) - 1.5 * Math.sin(B);
    var jan = new Date(y, 0, 1).getTimezoneOffset(), jul = new Date(y, 6, 1).getTimezoneOffset();
    var dst = d.getTimezoneOffset() < Math.max(jan, jul) ? 1 : 0;                      // clocks are ahead in summer
    var noon = 12 - eot / 60 + dst, mid = new Date(y, d.getMonth(), d.getDate()).getTime();
    return { rise: mid + (noon - half) * 36e5, set: mid + (noon + half) * 36e5 };
  }
  function auto(t) { var s = sun(new Date(t)); return t >= s.rise && t < s.set ? 'light' : 'dark'; }
  // the next moment the sky changes, for "dark until sunrise" and for overrides that expire
  function next(t) {
    var s = sun(new Date(t));
    if (t < s.rise) return { at: s.rise, to: 'light' };
    if (t < s.set) return { at: s.set, to: 'dark' };
    return { at: sun(new Date(t + DAY)).rise, to: 'light' };
  }
  function pinned() {
    try { var o = JSON.parse(localStorage.getItem(KEY) || 'null'); if (o && o.until > Date.now()) return o; localStorage.removeItem(KEY); } catch (e) { }
    return null;
  }
  function want() { var p = pinned(); return p ? p.t : auto(Date.now()); }
  function apply(t) {
    var el = document.documentElement; el.setAttribute('data-theme', t);
    var m = document.querySelector('meta[name=theme-color]'); if (m && !el.style.getPropertyValue('--tint')) m.setAttribute('content', t === 'dark' ? '#0f0f0f' : '#ffffff');
  }
  function pin(t) {
    // A tap holds until the sky next changes, then the clock takes over again.
    if (t === auto(Date.now())) { try { localStorage.removeItem(KEY); } catch (e) { } return; }
    try { localStorage.setItem(KEY, JSON.stringify({ t: t, until: next(Date.now()).at })); } catch (e) { }
  }
  apply(want());
  window.ZLT = { sun: sun, auto: auto, next: next, want: want, apply: apply, pin: pin, pinned: pinned, get: function () { return document.documentElement.getAttribute('data-theme') || 'light'; } };
})();
/* First visit in a tab: cover the page until the colour line has swept in and lifted away (site.js runs it). */
(function () {
  try {
    if (/^\/studio/.test(location.pathname) || /[?&]preview/.test(location.search) || window.top !== window) return;
    if (sessionStorage.getItem('zl-intro') || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    sessionStorage.setItem('zl-intro', '1');
    document.documentElement.classList.add('intro');
  } catch (e) { }
})();
