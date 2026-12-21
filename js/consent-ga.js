/* Google Analytics 4 with Consent Mode v2 + cookie consent banner.
   No analytics/ad cookies are stored until the visitor approves. */
(function () {
  'use strict';

  var MEASUREMENT_ID = 'G-EM8SYH542C';
  var KEY = 'vainzof_cookie_consent_v1';

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = window.gtag || gtag;

  // Consent Mode v2: everything denied by default, before the tag loads.
  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied',
    wait_for_update: 500
  });

  function storedChoice() {
    try {
      var v = JSON.parse(localStorage.getItem(KEY) || 'null');
      return v && typeof v.analytics === 'boolean' ? v : null;
    } catch (e) { return null; }
  }

  function saveChoice(analytics) {
    var v = { necessary: true, analytics: !!analytics, updated: new Date().toISOString() };
    try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {}
    window.dispatchEvent(new CustomEvent('vainzof:consent', { detail: v }));
    return v;
  }

  function applyConsent(analytics) {
    gtag('consent', 'update', {
      analytics_storage: analytics ? 'granted' : 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });
  }

  var choice = storedChoice();
  if (choice) applyConsent(choice.analytics);

  // Load GA4. With consent denied it sends only cookieless pings.
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + MEASUREMENT_ID;
  document.head.appendChild(s);
  gtag('js', new Date());
  gtag('config', MEASUREMENT_ID);

  function banner() {
    if (storedChoice()) return;
    var ru = document.documentElement.lang === 'ru' ||
             /(^|\/)ru\//.test(location.pathname);
    var el = document.createElement('div');
    el.id = 'cookie-consent';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-label', ru ? 'Настройки cookie' : 'הגדרות עוגיות');
    el.dir = ru ? 'ltr' : 'rtl';
    el.style.cssText = 'position:fixed;z-index:99999;left:16px;right:16px;bottom:16px;' +
      'max-width:760px;margin:auto;background:#fff;color:#0f172a;' +
      'border:1px solid #cbd5e1;border-radius:14px;padding:18px;' +
      'box-shadow:0 12px 40px rgba(15,23,42,.25);font:inherit;text-align:start';
    el.innerHTML = ru
      ? '<strong>Конфиденциальность на сайте</strong>' +
        '<p style="margin:8px 0 14px">Мы используем Google Analytics, чтобы понять, какие страницы полезны, и улучшать сайт. Cookie статистики сохраняются только с вашего согласия.</p>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">' +
        '<button type="button" data-accept>Разрешить</button>' +
        '<button type="button" data-reject>Отклонить</button>' +
        '<a href="/ru/politika-konfidentsialnosti.html">Политика конфиденциальности</a></div>'
      : '<strong>פרטיות באתר</strong>' +
        '<p style="margin:8px 0 14px">האתר משתמש ב־Google Analytics כדי להבין אילו עמודים שימושיים ולשפר את האתר. עוגיות סטטיסטיקה יישמרו רק באישור שלך.</p>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">' +
        '<button type="button" data-accept>מאשר</button>' +
        '<button type="button" data-reject>דוחה</button>' +
        '<a href="/privacy.html">מדיניות פרטיות</a></div>';
    el.querySelectorAll('button').forEach(function (b) {
      b.style.cssText = 'padding:9px 14px;border:1px solid #1e3a5f;border-radius:8px;' +
        'background:#fff;color:#1e3a5f;cursor:pointer;font:inherit;font-weight:700';
    });
    document.body.appendChild(el);
    el.querySelector('[data-accept]').onclick = function () {
      saveChoice(true); applyConsent(true); el.remove();
    };
    el.querySelector('[data-reject]').onclick = function () {
      saveChoice(false); applyConsent(false); el.remove();
    };
  }

  // Conversion events. Sent only after analytics consent is granted.
  function track(name, params) {
    var c = storedChoice();
    if (!c || !c.analytics) return;
    gtag('event', name, params || {});
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (/wa\.me\//.test(href) || /api\.whatsapp\.com/.test(href)) {
      track('whatsapp_click', { page_path: location.pathname, link_text: (a.textContent || '').trim().slice(0, 60) });
    } else if (/^tel:/.test(href)) {
      track('phone_click', { page_path: location.pathname });
    } else if (/^mailto:/.test(href)) {
      track('email_click', { page_path: location.pathname });
    }
  }, true);

  document.addEventListener('submit', function (e) {
    var f = e.target;
    track('form_submit', {
      page_path: location.pathname,
      form_id: (f && (f.id || f.getAttribute('name'))) || ''
    });
  }, true);

  window.vainzofConsent = {
    get: storedChoice,
    setAnalytics: function (analytics) { saveChoice(analytics); applyConsent(analytics); },
    reset: function () { try { localStorage.removeItem(KEY); } catch (e) {} location.reload(); }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', banner);
  } else {
    banner();
  }
})();
