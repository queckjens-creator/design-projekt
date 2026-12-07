# Design-Projekt

Arbeitsrepository mit vorinstallierten Claude-Code-Skills für UI-Design.

## Enthaltene Skills

- **impeccable** (`.claude/skills/impeccable`): Design bauen, bewerten und verfeinern.
  Start mit `/impeccable init`, danach z. B. `/impeccable critique`, `/impeccable polish`.
- **emil-design-eng** (`.claude/skills/emil-design-eng`): Leitlinien für Interaktionen,
  Animationen und UI-Details.

Die Hooks in `.claude/settings.local.json` lassen Impeccables Design-Prüfung automatisch
nach Änderungen laufen. Das Impeccable-Programm wird beim ersten Aufruf heruntergeladen
(dafür muss `impeccable.style` im Netzwerk erlaubt sein).
