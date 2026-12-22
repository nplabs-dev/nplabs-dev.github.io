/* Google Analytics 4, loaded only after the visitor accepts. */
(function () {
  'use strict';
  var ID = 'G-DBHZBXV6T5', KEY = 'analytics-consent', MONTHS = 6;
  var PRIVACY = '/privacy/', ACCENT = '#8d021f', INK = '#fff', BG = '#121212';
  var STORES = { 'play.google.com': 'google_play', 'gumroad.com': 'gumroad', 'taptap.io': 'taptap', 'gamepix.com': 'gamepix', 'y8.com': 'y8', 'kongregate.com': 'kongregate', 'store.steampowered.com': 'steam', 'apps.apple.com': 'app_store' };
  var it = (document.documentElement.lang || '').slice(0, 2) === 'it';
  var T = it
    ? { label: 'Preferenze cookie', text: 'Vorremmo usare i cookie di Google Analytics per capire come viene usato questo sito e migliorarlo. Partono solo se accetti.', more: 'Informativa privacy', yes: 'Accetta', no: 'Rifiuta' }
    : { label: 'Cookie preferences', text: 'We would like to use Google Analytics cookies to understand how this website is used and improve it. They only start if you accept.', more: 'Privacy Policy', yes: 'Accept', no: 'Decline' };
  var loaded = false, bar = null, lastView = '';

  function read() {
    try {
      var v = JSON.parse(localStorage.getItem(KEY));
      if (v && Date.now() - v.t < MONTHS * 30 * 864e5) return v.c;
    } catch (e) {}
    return null;
  }
  function save(c) { try { localStorage.setItem(KEY, JSON.stringify({ c: c, t: Date.now() })); } catch (e) {} }

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }

  /* Address sent to Analytics: the path plus campaign tags, nothing else from the query string. */
  function address() {
    var out = new URLSearchParams();
    new URLSearchParams(location.search).forEach(function (v, k) { if (/^utm_/.test(k)) out.set(k, v); });
    var q = out.toString();
    return location.origin + path() + (q ? '?' + q : '');
  }
  function path() { return location.pathname.replace(/index\.html$/, ''); }

  function view() {
    var a = address();
    if (a === lastView) return;
    var prev = lastView; lastView = a;
    gtag('set', { page_location: a, page_title: document.title });
    if (prev) gtag('set', { page_referrer: prev });
    gtag('event', 'page_view');
  }
  function start() {
    window['ga-disable-' + ID] = false;
    if (loaded) return;
    loaded = true;
    gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
    /* The tag sends the first page_view by itself; view() is only for later in-page navigation. */
    lastView = address();
    gtag('set', { page_location: lastView });
    gtag('js', new Date());
    gtag('config', ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
    var s = document.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(s);
  }
  function stop() {
    window['ga-disable-' + ID] = true;
    document.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim();
      if (/^_ga/.test(n)) ['', ';domain=' + location.hostname, ';domain=.' + location.hostname].forEach(function (d) {
        document.cookie = n + '=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/' + d;
      });
    });
  }
  function choose(c) { save(c); if (bar) { bar.remove(); bar = null; } if (c === 'yes') start(); else stop(); }

  function banner() {
    if (bar) return;
    bar = document.createElement('div');
    bar.setAttribute('role', 'region'); bar.setAttribute('aria-label', T.label);
    bar.style.cssText = 'position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:620px;margin:0 auto;box-sizing:border-box;padding:18px 20px;background:' + BG + ';color:#fff;border:1px solid rgba(255,255,255,.18);border-radius:8px;box-shadow:0 12px 40px rgba(0,0,0,.5);font:400 14px/1.5 "Segoe UI",Roboto,Helvetica,Arial,sans-serif;text-align:left';
    var p = document.createElement('p');
    p.style.cssText = 'margin:0 0 14px;color:#e4e4e4;font-size:14px;max-width:none';
    p.textContent = T.text + ' ';
    var a = document.createElement('a');
    a.href = PRIVACY; a.textContent = T.more; a.style.cssText = 'color:#fff;text-decoration:underline';
    p.appendChild(a); bar.appendChild(p);
    var row = document.createElement('div'); row.style.cssText = 'display:flex;gap:10px';
    [['no', T.no], ['yes', T.yes]].forEach(function (b) {
      var x = document.createElement('button');
      x.type = 'button'; x.textContent = b[1];
      x.style.cssText = 'flex:1;min-height:44px;margin:0;padding:0 16px;border:0;border-radius:6px;background:' + ACCENT + ';color:' + INK + ';font:600 15px "Segoe UI",Roboto,Helvetica,Arial,sans-serif;cursor:pointer';
      x.onclick = function () { choose(b[0]); };
      row.appendChild(x);
    });
    bar.appendChild(row); document.body.appendChild(bar);
  }
  function footerLink() {
    var f = document.querySelector('footer .wrap') || document.querySelector('footer');
    if (!f) return;
    var box = document.createElement(f.className ? 'div' : 'span');
    if (!f.className) box.appendChild(document.createTextNode(' \u00b7 '));
    var b = document.createElement('a');
    b.href = '#'; b.textContent = T.label; b.style.color = 'inherit';
    b.onclick = function (e) { e.preventDefault(); banner(); };
    box.appendChild(b); f.appendChild(box);
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="http"]');
    if (!a || !loaded || window['ga-disable-' + ID]) return;
    var u = new URL(a.href), store = null;
    Object.keys(STORES).forEach(function (h) { if (u.hostname === h || u.hostname.slice(-h.length - 1) === '.' + h) store = STORES[h]; });
    if (!store) return;
    var card = a.closest('.game'), h = card && card.querySelector('h1,h2,h3');
    gtag('event', 'store_click', { store: store, item_name: ((h && h.textContent) || a.textContent || '').trim().slice(0, 100), link_url: u.origin + u.pathname + (u.searchParams.get('id') ? '?id=' + u.searchParams.get('id') : '') });
  }, true);

  function init() {
    footerLink();
    
    var c = read();
    if (c === 'yes') start(); else if (c === null) banner();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
