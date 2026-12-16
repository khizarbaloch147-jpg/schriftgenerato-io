# schriftgenerato.io

Kostenloser Unicode-Schriftgenerator auf Deutsch. Statische Astro-Seite, keine Datenbank, keine Anmeldung. Der Text wird im Browser umgewandelt.

## Lokal

```bash
npm install
npm run build
npm run preview
```

`npm run check` prüft die Typen. `npm run verify` prüft nach dem Build die HTML-Dateien, internen Links und die Umlaut-Umwandlung.

## Upload auf Hostinger

1. `npm run build` ausführen.
2. Den **Inhalt** von `dist/` in `public_html` laden, nicht den Ordner `dist` selbst.
3. Die Datei `dist/.htaccess` mit hochladen. Versteckte Dateien im FTP-Programm einblenden.
4. In hPanel SSL für `schriftgenerato.io` aktivieren und die Domain ohne `www` als Hauptdomain setzen.
5. Impressum, Datenschutz und Kontakt: jedes `[Platzhalter]` durch Name, Anschrift und E-Mail ersetzen, bevor die Seite öffentlich geht.

Die `.htaccess` leitet auf `https://schriftgenerato.io` um, ergänzt den Schrägstrich bei Ordnern, setzt Cache-Header und zeigt unbekannte Pfade über `/404.html`.

## Routen

- `/`
- `/instagram-schriftgenerator/`
- `/tattoo-schriftgenerator/`
- `/facebook-schriftgenerator/`
- `/whatsapp-schriftgenerator/`
- `/discord-schriftgenerator/`
- `/schreibschrift-generator/`
- `/symbole-schriftgenerator/`
- `/altdeutsch-schriftgenerator/`
- `/kleine-schrift-generator/`
- `/fett-schriftgenerator/`
- `/ueber-uns/`
- `/kontakt/`
- `/impressum/`
- `/datenschutz/`
