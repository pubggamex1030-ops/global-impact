// Live demo base URL. Change ONLY this line when the demo address changes.
window.NGO_DEMO = "https://arvexafilings.in/ngo-demo";
document.querySelectorAll('[data-demo]').forEach(function (a) {
  var base = (window.NGO_DEMO || '').replace(/\/+$/, '');
  if (base) a.href = base + '/' + (a.getAttribute('data-q') || '');
});
