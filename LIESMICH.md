# EtikettenGenerator – App (v4.6)

Die App läuft komplett offline. Alle Schriften, Styles und Bibliotheken liegen im Ordner, nichts wird aus dem Internet geladen.

## Benutzen

**Schnell:** `index.html` doppelklicken. Alles funktioniert, nur „Als App installieren“ geht so nicht.

**Als echte App installieren (Desktop, Android, iPhone):**
Der Browser verlangt dafür, dass die Seite über `https://` kommt. Am einfachsten kostenlos:

1. Den Ordner bei **GitHub Pages** oder **Netlify Drop** (app.netlify.com/drop – Ordner einfach hineinziehen) hochladen.
2. Die Adresse in Chrome/Edge öffnen → in der Adressleiste auf **„App installieren“** klicken.
   Auf dem iPhone: Safari → Teilen → **„Zum Home-Bildschirm“**.
3. Danach startet die App wie ein eigenes Programm und läuft auch ohne Internet.

Zum Testen auf dem eigenen Rechner geht auch `http://localhost`, zum Beispiel mit
`python3 -m http.server` im Ordner.

**Wichtig:** Die Etiketten werden im Browser gespeichert. Wichtige Projekte trotzdem mit „Speichern“ als JSON sichern.
Der Browser-Speicher reicht nur für ein paar MB Bilder, und bei der Seite unter einer neuen Adresse ist er leer.

## Neu in v4.6: Look von CW Manufaktur

- Gleiches Aussehen wie Bildkatalog und WerkstattLabel: dunkles Raster, CW-Logo, blaue Leuchtlinie, Titelkarte mit Bild, Akzentfarbe CW-Blau. Aufbau und Funktionen sind gleich geblieben.
- Die App startet dunkel. Der Knopf ◐ oben rechts schaltet auf hell, die Wahl bleibt gespeichert.
- Neues App-Symbol: CW-Logo mit Schrauben-Etikett.
- Etiketten, Druck und SVG-Export sind unverändert.

## Neu in v4.5: Aussehen wie Gridfinity Generator und Werkzeug Shadowfoam

- Helle Oberfläche mit Roboto und orangen Hauptknöpfen, oben Menü (Schnell-Serie, Speichern, Laden, Anleitung) und ↶ ↷. Im dunklen Systemmodus wird sie automatisch dunkel.
- Links vier Schritte (Bauteil, Marke & Antrieb, Bild & Code, Format) mit „‹ Zurück“ und „Weiter ›“, rechts Vorschau und A4-Bogen.
- **Rückgängig / Wiederholen** (↶ ↷, Strg+Z / Strg+Y außerhalb von Textfeldern), auch für „Bogen leeren“.
- „Zurücksetzen“ stellt nur den Editor auf Anfang, der Bogen bleibt.
- „A4-Bogen drucken“ bei leerem Bogen zeigt einen Hinweis statt einer leeren Seite.
- Der Bogen passt sich der Fensterbreite an. Unten auf der Seite stehen Anleitung und Bogen-Übersicht.
- Auf dem Handy liegen Vorschau und Bogen oben, die Schritte darunter.
- Geprüft: alle Textfelder, Projektdateien und der SVG-Export mit präparierten Eingaben. Es wird nirgends Code ausgeführt.

## Wohin gespeichert wird (neu in v4.4)
In **Chrome und Edge am PC** öffnen „Speichern“ und „SVG speichern“ einen **„Speichern unter“-Dialog**.
Ordner und Dateinamen sind frei wählbar. Die App merkt sich den zuletzt benutzten Ordner,
getrennt für Projekte und für SVG-Dateien. „Laden“ startet im Projekt-Ordner.

In **Firefox, Safari und am Handy** gibt es diesen Dialog nicht. Dort landen die Dateien wie bisher im Download-Ordner.
Den kann man in den Browser-Einstellungen ändern oder dort „Immer fragen, wo gespeichert werden soll“ einschalten.

## Was gegenüber v4.1/v4.2 geändert wurde

### Sicherheit
- **Eingeschleuster Code über SVG-Dateien:** Beim Hochladen einer Etikettenform wurden nur `<script>`-Tags entfernt.
  Code in `onerror`/`onload`, `<foreignObject>`, `javascript:`-Links usw. lief trotzdem.
  Jetzt werden nur reine Zeichen-Elemente durchgelassen.
- **Eingeschleuster Code über Projektdateien (.json):** Farben, Bild-Adressen, IDs, Maße und SVG-Konturen aus
  geladenen Dateien gingen ungeprüft ins HTML. Eine präparierte Datei von Dritten konnte so Code ausführen.
  Jetzt wird jedes Feld geprüft (das gilt auch für den Browser-Speicher).
- **`<style>` in SVG-Dateien** galt für die ganze Seite (z. B. aus Illustrator/Inkscape: `.st0{…}`) und konnte
  Etiketten und Oberfläche verfärben. Jetzt gilt es nur für die eigene Grafik.
- Größenlimits für SVG- und Projektdateien.

### Fehler
- Häkchen „Markenfarbe automatisch übernehmen“ hat bei fischer/TOX **Bezeichnung und Norm überschrieben**.
- Etikett duplizieren, während ein späteres Etikett bearbeitet wird: „Änderung übernehmen“ traf **das falsche Etikett**.
- Offline-QR-Notlösung hat zu lange Inhalte **stillschweigend abgeschnitten** (falsche Nummer/URL im Code).
  Jetzt gibt es eine Meldung, und die vollständige QR-Bibliothek ist ohnehin lokal dabei.
- Wenn ein QR-Code nicht erzeugt werden konnte, fehlte er ohne Hinweis.
- Barcode-Ruhezone von 8 auf die vorgeschriebenen 10 Module vergrößert (bessere Lesbarkeit).
- JSON-Download: Link wurde zu früh freigegeben (Firefox/Safari brachen teilweise ab).
- Dateinamen bekamen das UTC-Datum, nach Mitternacht also den Vortag.
- Ein Titel, der mit `@asset:` beginnt, wurde beim Laden durch Bilddaten ersetzt.
- Rahmen-Einstellung wird jetzt mit im Projekt gespeichert.
- Esc schließt die Dialoge.

### App
- Tailwind wird nicht mehr zur Laufzeit vom CDN gebaut (das war langsam, nur für Tests gedacht und ging nicht ohne Internet).
- Schriften, QR- und Schrift-Bibliothek liegen lokal. Der SVG-Export funktioniert damit auch offline.
- Manifest, Icons und Service Worker: installierbar und offline nutzbar.

## Bekannte Grenzen (nicht geändert)
- Bilder im Browser-Speicher (localStorage, ca. 5 MB): Bei vielen Fotos warnt die App und man muss als JSON sichern.
  Eine Umstellung auf IndexedDB würde das beheben.
- Sehr lange Barcode-Texte werden schmaler gedrückt und sind dann eventuell nicht mehr lesbar. Kurze Artikelnummern nehmen.
- Der SVG-Export eines vollen Bogens liefert eine lange Seite statt mehrerer A4-Seiten.
- Herstellernamen und -farben sind für die eigene Werkstatt unproblematisch.
  Wer die App öffentlich anbietet, sollte die Marken-Presets aber prüfen (Markenrecht).

## Neue Version veröffentlichen
Nach Änderungen in `sw.js` den Wert `CACHE_VERSION` erhöhen. Sonst sehen installierte Apps weiter die alte Version.
