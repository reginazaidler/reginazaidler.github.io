// Register the service worker quietly. No install banner is shown;
// visitors can add the site to their home screen from the browser menu.
if ('serviceWorker' in navigator) {
  window.addEventListener('load', function () {
    navigator.serviceWorker.register('/sw.js').catch(function () {});
  });
}
