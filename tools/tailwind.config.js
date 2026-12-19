// Baut css/app.css neu, wenn in index.html neue Tailwind-Klassen dazukommen:
//   npx tailwindcss@3.4.17 -c tools/tailwind.config.js -i tools/tailwind-input.css -o css/app.css --minify
// (im Hauptordner des Repos ausführen; danach CACHE_VERSION in sw.js erhöhen)
module.exports = { content: ['./index.html'], theme: { extend: {} }, plugins: [] };
