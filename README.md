# Racing Cars 🏎️

Ein klassisches Rennspiel im Intellivision-Stil, entwickelt mit HTML5 Canvas und Vanilla JavaScript.

## 🎮 Features

- **Retro-Grafik**: Authentischer Intellivision-Look mit einfachen geometrischen Formen
- **Einzelspieler**: Eine zentrale Fahrspur mit herausforderndem Gameplay
- **Steuerung**: 4-Wege-Kontrolle (Links/Rechts + Beschleunigen/Bremsen)
- **Scoring-System**: Punkte für ausgewichene Gegner-Autos
- **High Score**: Persistente Speicherung im Browser (localStorage)
- **Progressive Schwierigkeit**: Mehr Gegner und höhere Geschwindigkeit über Zeit
- **Game States**: Start, Pause, Game Over mit Restart-Funktion

## 🕹️ Steuerung

| Taste | Funktion |
|-------|----------|
| `←` / `→` | Links/Rechts steuern |
| `↑` / `↓` | Beschleunigen/Bremsen |
| `SPACE` | Spiel starten |
| `P` | Pause/Fortsetzen |
| `R` | Neustart (nach Game Over) |

## 🚀 Spiel starten

Das Spiel läuft direkt im Browser - keine Installation notwendig!

```bash
# Im Browser öffnen
open index.html

# Oder mit lokalem Server
python3 -m http.server 8000
# Dann öffnen: http://localhost:8000
```

## 📁 Projektstruktur

```
racing-cars/
├── index.html      # HTML-Struktur und UI
├── style.css       # Retro-Styling
├── game.js         # Game-Logic (Player, Enemies, Collision)
└── README.md       # Diese Datei
```

## 🎨 Spieldesign

- **Spielfeld**: 400x600 Pixel Canvas
- **Fahrspur**: 200 Pixel breit (zentral positioniert)
- **Spieler-Auto**: Weißes Rechteck (30x50px)
- **Gegner-Autos**: Farbige Rechtecke (Rot, Blau, Gelb)
- **Hintergrund**: Grüne Ränder (Gras) + schwarze Straße mit weißen Mittelstreifen

## 🏆 High Score

Der High Score wird automatisch im Browser gespeichert (localStorage) und bleibt auch nach dem Schließen des Browsers erhalten.

## 🧪 Technologie

- **HTML5 Canvas** für Grafik-Rendering
- **Vanilla JavaScript** (keine Dependencies)
- **CSS3** für UI-Styling
- **RequestAnimationFrame** für smooth 60fps Gameplay

## 📝 Entwicklung

Das Projekt wurde mit [Claude Code](https://claude.com/claude-code) entwickelt und basiert auf dem klassischen Intellivision-Spiel "Racing Cars" (1979).

---

🤖 Generated with Claude Code | © 2025