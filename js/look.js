/* Hell/Dunkel-Ansicht im CW-Manufaktur-Look.
   Läuft im <head> vor dem ersten Zeichnen, damit nichts aufblitzt. Standard ist dunkel.
   Der Knopf ◐ in der Kopfleiste schaltet um; die Wahl bleibt in diesem Browser gespeichert. */
(function () {
  'use strict';
  var KEY = document.currentScript.getAttribute('data-key');
  var root = document.documentElement;

  function stored() {
    try { return localStorage.getItem(KEY) === 'light' ? 'light' : 'dark'; } catch (e) { return 'dark'; }
  }

  function apply(look) {
    root.setAttribute('data-look', look);
    var meta = document.querySelector('meta[name="theme-color"]'), btn = document.getElementById('lookBtn');
    if (meta) meta.setAttribute('content', look === 'light' ? '#f3f6f8' : '#151d25');
    if (btn) {
      btn.setAttribute('aria-pressed', String(look === 'light'));
      btn.title = look === 'light' ? 'Dunkel anzeigen' : 'Hell anzeigen';
    }
  }

  apply(stored());

  document.addEventListener('DOMContentLoaded', function () {
    apply(stored());
    document.getElementById('lookBtn').addEventListener('click', function () {
      var next = root.getAttribute('data-look') === 'light' ? 'dark' : 'light';
      try { localStorage.setItem(KEY, next); } catch (e) { /* privater Modus: gilt nur für diese Sitzung */ }
      apply(next);
    });
  });
})();
