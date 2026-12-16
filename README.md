# Weihnachtslieder – das interaktive Langenhorner Liederbuch

Eine statische Web-App für die Lieder aus `Weihnachtslieder (2).pdf`. Die Titel behalten ihre Originalnummern (1–61) und sind den beiden Büchern zugeordnet:

- **Rotes Buch:** Nr. 1–29
- **Grünes Buch:** Nr. 30–61

## Funktionen

- Liedauswahl über Nummer, Titel, Text, Komponist oder Dichter
- Filter für rotes und grünes Buch, Anlass und Sprache
- Hochauflösende Notenbilder mit Zoom, Ganzseitenansicht und Nacht-Kontrast
- Lesbarer Liedtext mit anpassbarer Schriftgröße und Singmodus
- Hintergrundinformationen, Entstehungsdaten, Besetzung und Tonart
- Eingebettete YouTube- und Spotify-Player für hinterlegte Aufnahmen sowie Suchlinks für weitere Versionen
- Merkliste, Druckansicht, Tastaturkürzel und mobil nutzbares Layout

## Lokal starten

Unter Windows `start-local.bat` öffnen oder in PowerShell ausführen:

```powershell
.\start-local.ps1
```

Die App ist anschließend unter `http://localhost:8080` erreichbar.

## GitHub Pages

Das Repository enthält einen GitHub Actions Workflow unter `.github/workflows/pages.yml`. Sobald GitHub Pages für das Repository mit **GitHub Actions** als Quelle aktiviert ist, wird die statische App bei jedem Push auf `main` veröffentlicht.

1. Repository auf GitHub erstellen und den Projektinhalt hochladen.
2. Unter **Settings → Pages → Build and deployment** die Quelle **GitHub Actions** auswählen.
3. Den Workflow-Lauf abwarten; die veröffentlichte URL erscheint anschließend in den Repository-Einstellungen.

Die App benötigt weder einen Build-Schritt noch einen Server.

## Originalmaterial

Das Ausgangs-PDF und die daraus bereitgestellten Notenbilder sind in diesem Projekt enthalten. Vor einer Weiterverwendung oder Weiterverbreitung sind die jeweiligen Rechte an konkreten Noten, Arrangements und Liedtexten zu beachten.
