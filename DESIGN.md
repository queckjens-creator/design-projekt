---
name: DefenceTech Systems
description: Seekarte des Nachweises – Investorenseite für Barracuda USV
colors:
  water: "#f8fafb"
  white: "#ffffff"
  shoal: "#cfe5f2"
  shoal-2: "#e6f1f8"
  land: "#ecdca6"
  land-2: "#f4e9c6"
  land-ink: "#5a4a1c"
  ink: "#0f2533"
  ink-2: "#3a5263"
  coast: "#2c4555"
  contour: "#6a98bb"
  water-name: "#255f8a"
  rule: "#b8cad6"
  mag: "#a3135f"
  mag-dk: "#7f0e4a"
  mag-tint: "#f7e4ee"
typography:
  display:
    fontFamily: "Geologica, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 4.6vw, 4.25rem)"
    fontWeight: 720
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  display-water:
    fontFamily: "Geologica, system-ui, sans-serif"
    fontWeight: 380
    letterSpacing: "-0.02em"
    fontVariation: "oblique 10deg"
  headline:
    fontFamily: "Geologica, system-ui, sans-serif"
    fontSize: "clamp(2rem, 3.6vw, 3rem)"
    fontWeight: 640
    lineHeight: 1.08
    letterSpacing: "-0.022em"
  title:
    fontFamily: "Geologica, system-ui, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 640
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  lead:
    fontFamily: "Geologica, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 340
    lineHeight: 1.55
  body:
    fontFamily: "Geologica, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 340
    lineHeight: 1.6
  label:
    fontFamily: "Geologica, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 540
  figure:
    fontFamily: "Geologica, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    letterSpacing: "0.02em"
    fontFeature: "'tnum' 1"
  note:
    fontFamily: "Geologica, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 340
    lineHeight: 1.45
    fontVariation: "oblique 8deg"
rounded:
  control: "2px"
  mark: "50%"
spacing:
  section: "clamp(4.5rem, 9vw, 8rem)"
  gutter: "clamp(1.25rem, 4vw, 3rem)"
  wrap: "1240px"
  panel: "1.75rem"
  row: "1rem"
components:
  button-primary:
    backgroundColor: "{colors.mag}"
    textColor: "{colors.white}"
    rounded: "{rounded.control}"
    padding: "0.75rem 1.25rem"
    height: "3rem"
  button-primary-hover:
    backgroundColor: "{colors.mag-dk}"
    textColor: "{colors.white}"
  button-small:
    backgroundColor: "{colors.mag}"
    textColor: "{colors.white}"
    rounded: "{rounded.control}"
    padding: "0.5rem 1rem"
    height: "2.75rem"
  button-outline:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0.4rem 0.8rem"
    height: "2.75rem"
  input:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0.7rem 0.8rem"
    height: "3rem"
  input-invalid:
    backgroundColor: "{colors.mag-tint}"
    textColor: "{colors.ink}"
  lang-switch-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    size: "2.75rem"
  cartouche:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    padding: "clamp(1.5rem, 3vw, 2.25rem) clamp(1.5rem, 3vw, 2.5rem)"
  notice-box:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    padding: "1.5rem"
  placeholder:
    backgroundColor: "{colors.mag-tint}"
    textColor: "{colors.mag}"
    rounded: "{rounded.control}"
    padding: "0.05em 0.35em"
  notice-number:
    backgroundColor: "{colors.mag}"
    textColor: "{colors.white}"
    rounded: "{rounded.mark}"
    size: "2.5rem"
---

# Design System: DefenceTech Systems

## Overview

**Creative North Star: "Die Seekarte des Nachweises"**

Die Seite ist eine amtliche Seekarte mit Nachrichten für Seefahrer. Tiefwasser-Weiß ist der Grund, Flachwasser-Blau liegt als flächige Bänder darüber, Land-Ocker trägt Landflächen und den Fuß, und ein einziger Magenta-Aufdruck markiert alles, was ein Vermerk, eine Route oder eine Handlung ist. Jede Behauptung steht wie ein Kartenvermerk an ihrem Ort und trägt ihre Quelle; die Karte im ersten Bildschirm und die nummerierte Nachrichtenliste darunter sind dasselbe Material in zwei Darstellungen.

Die Dichte ist die einer gedruckten Karte: ruhige Flächen, feine Linien (1px in Peilungsgrau, 2px in Kartenschwarz für Abschnittsköpfe), Text in einer einzigen Schriftfamilie, Ziffern tabellarisch. Gliederung entsteht durch Linien, Flächenwechsel und Rahmen, nicht durch Karten mit Schatten oder Icon-Raster. Abgelehnt sind ausdrücklich die Branchenvorlage aus dunklem Navy mit Cyan-HUD, der Foto-Hero und das Icon-Kartenraster.

Die Welt wurde von Impeccable gewählt (Seekarte, seed:99e11605f62e6ca1), nicht aus einem Katalog übernommen; dieses Dokument beschreibt den gebauten Stand vom 2026-12-07.

**Key Characteristics:**
- Eine Schriftfamilie (Geologica, variabel): aufrecht für Land und Text, geneigt für Wasserbezeichnungen.
- Magenta ist der einzige Aufdruck: Vermerke, Routen, Handlung, Fokus, Platzhalter.
- Flächen statt Karten: Abschnitte wechseln zwischen Tiefwasser, Flachwasser und Land.
- Kartengerät als Komponenten: Titelfeld mit Doppelrahmen, Rahmenleiste mit Gradeinteilung, Zeichenerklärung, Maßstabsleiste, Kursroute mit Wegpunkten.
- Nachweis vor Wirkung: Zahlen ohne Beleg erscheinen nur als markierte Platzhalter.

## Colors

Eine Seekartenpalette: kühle, helle Wasserflächen, warmes Land, blaustichiges Kartenschwarz und ein einziger Magenta-Aufdruck.

### Primary
- **Magenta-Aufdruck** (`mag`): Primärhandlung (Schaltflächen), Kartenvermerke und Nummern, Kursrouten und Verbindungslinien (gestrichelt), Kompassrose, Fokusring, aktiver Navigationsstrich, Hinweisfeld-Rahmen, Fehlerzustand.
- **Tiefes Magenta** (`mag-dk`): ausschließlich Hover der Primärhandlung und Kontur der gewählten Rumpfsilhouette.
- **Magenta-Hauch** (`mag-tint`): Hervorhebungsverlauf einer verknüpften Nachricht, Hintergrund der Platzhalter, Bestätigungs- und Fehlerfelder, Ring um Nachrichtennummern.

### Secondary
- **Flachwasser** (`shoal`): Wasserlauf in der Karte, Fläche der Abschnitte Technologie und Kontakt, Rumpfkörper in der Maßstabsfigur.
- **Helles Flachwasser** (`shoal-2`): ruhigere Wasserfläche für den Abschnitt Investment, Investorenknoten, OPSEC-Hinweis.
- **Tiefenlinie** (`contour`): gestrichelte Tiefenlinien in der Karte, Unterstreichungsfarbe von Links in Ruhe.
- **Wasserschrift** (`water-name`): geneigte Gewässernamen in der Karte und die geneigte zweite Zeile der H1.

### Tertiary
- **Land-Ocker** (`land`): Landfläche der Karte und der Fuß der Seite.
- **Helles Land** (`land-2`): Knoten der GmbH im Strukturdiagramm (das „Festland“ der Struktur).
- **Landschrift** (`land-ink`): Landbezeichnungen in Versalien mit weiter Laufweite, Text im Fuß.

### Neutral
- **Tiefwasser-Weiß** (`water`): Seitengrund und Kopfzeile (94 % deckend mit Unschärfe).
- **Papierweiß** (`white`): Titelfeld, Hinweisfeld, Formularfelder, Tabellen- und Legendenfelder.
- **Kartenschwarz** (`ink`): Text, 2px-Linien über Listen, Rahmen der Felder, aktive Sprachwahl.
- **Kartengrau** (`ink-2`): Sekundärtext, Leads, Feldränder in Ruhe.
- **Küstenlinie** (`coast`): Küstenkontur, Ränder von Knoten und Rumpfdetails, Fußkante.
- **Peilungslinie** (`rule`): 1px-Trennlinien zwischen Zeilen, Sprachumschalter-Rahmen, Kopfkante.

### Named Rules
**Die Ein-Aufdruck-Regel.** Magenta ist die einzige Akzentfarbe. Alles Magentafarbene ist entweder ein Vermerk (belegtes Ereignis, Platzhalter, Route) oder eine Handlung. Keine zweite Akzentfarbe, kein Magenta als Dekor.

**Die Flächen-Regel.** Abschnitte unterscheiden sich durch die Kartenfläche, auf der sie liegen (Tiefwasser, Flachwasser, Land), nicht durch Schatten oder Kartenkacheln.

## Typography

**Display Font:** Geologica (mit system-ui, sans-serif)
**Body Font:** Geologica (mit system-ui, sans-serif)
**Label/Mono Font:** Geologica mit tabellarischen Ziffern (`'tnum' 1`)

**Character:** Eine einzige variable Familie (Stärke 100–900, Neigung 0–12°, selbst gehostet, OFL, mit Kyrillisch) übernimmt alle Rollen, wie die Beschriftung einer amtlichen Karte. Aufrecht heißt Land, Text und Handlung; geneigt heißt Wasser und Anmerkung.

### Hierarchy
- **Display** (720, clamp(2.5rem, 4.6vw, 4.25rem), 1.02): nur die H1 im Titelfeld. Die zweite Zeile ist geneigt (10°, 380) in Wasserschrift. Trennungen in der H1 werden von Hand gesetzt (`hyphens: manual`); UK erhält eine kleinere Stufe (clamp(2.2rem, 3.7vw, 3.5rem), mobil 1.85rem).
- **Headline** (640, clamp(2rem, 3.6vw, 3rem), 1.08): Abschnittsüberschriften H2, `text-wrap: balance`.
- **Title** (640, 1.375rem, 1.25): H3 und Untertitel in Feldern; Listentitel wie Argumente und Merkmale laufen in derselben Stärke bei 1.0625–1.125rem.
- **Lead** (340, 1.125rem, 1.55): Einleitung unter H1 und neben H2, Kartengrau, max. 34–36em.
- **Body** (340, 1.0625rem, 1.6; mobil 1rem): Fließtext, `text-wrap: pretty`, Rechtstexte max. 46em.
- **Label** (540, 0.875rem): Formularbeschriftungen, Statuslabels der Zeichenerklärung.
- **Figure** (600, 0.875rem, tnum): Daten der Nachrichten, Kennzahlen, Längenangaben; alle Ziffern, die verglichen werden, sind tabellarisch.
- **Note** (340, 0.8125rem, geneigt 8°): Kartenanmerkung („Schematische Darstellung …“), Bildunterschriften der Maßstabsfigur, Randnotizen.

### Named Rules
**Die Neigungs-Regel.** Geneigte Schrift bedeutet Wasser oder Anmerkung (Gewässernamen, Lotungen, zweite H1-Zeile, Kartennotizen). Sie wird nie zur bloßen Betonung verwendet.

**Die Lotungs-Regel.** Jede Zahl, die gelesen oder verglichen wird (Daten, Längen, Kennzahlen), steht in tabellarischen Ziffern.

## Layout

Inhalt liegt in einem Satzspiegel von 1240px (`wrap`) mit flüssigem Seitenrand clamp(1.25rem, 4vw, 3rem); Abschnitte haben einen vertikalen Abstand von clamp(4.5rem, 9vw, 8rem). Inhaltsabschnitte teilen sich asymmetrisch 7:5 (Text links, Gerät rechts: Kennzahlen, Schleife, Zeichenerklärung) oder 4:8 (Presse). Der Abschnittskopf ist zweispaltig: H2 links, Lead rechts, unten ausgerichtet.

Der erste Bildschirm ist eine vollflächige Karte (SVG 1600×900, `slice`) mit dem Titelfeld links (max. 36rem) und dem Hinweisfeld mit Formular rechts (max. 22rem); die Kartenanmerkung sitzt unten rechts innerhalb der Rahmenlinie.

Responsives Verhalten:
- **≤1180px:** Navigation verdichtet, kleine Kopf-CTA entfällt.
- **≤980px:** Menü klappt aus; der Hero wird eine Spalte in der Reihenfolge Titelfeld (mit eigener CTA) → Karte → Anmerkung → Hinweisfeld. Die Karte wird per JS auf den Einsatzraum zugeschnitten (viewBox `600 40 840 760`, Seitenverhältnis 840/760, max. 75vh). Alle 7:5-Raster werden einspaltig, Nachrichten einspaltig.
- **≤640px:** Markerdaten wachsen auf 26 SVG-px, damit sie im Zuschnitt lesbar bleiben. Die Kursroute wird senkrecht mit gestrichelter Magenta-Linie zwischen den Wegpunkten; die Kennzahlentabelle stapelt Bezeichnung über Wert; Formular und Merkmale einspaltig.

Feldaufnahmen stehen im Seitenverhältnis 2:1 und werden nie über ihre natürliche Breite (820px für das Video) vergrößert, weil das Material nur 640–820px auflöst.

## Elevation & Depth

Das System ist flach wie Papier. Tiefe entsteht durch Kartenflächen (Tiefwasser vor Flachwasser vor Land), durch Rahmen und durch Linienstärken. Nur die beiden Felder, die über der Karte schweben (Titelfeld und Hinweisfeld), tragen einen weichen Bodenschatten; auf schmalen Breiten, wo sie nicht mehr über der Karte liegen, entfällt er.

### Shadow Vocabulary
- **Kartenauflage** (`box-shadow: 0 10px 30px -18px rgba(15, 37, 51, .45)`): nur Titelfeld und Hinweisfeld über der Karte, ab 980px abwärts entfernt.
- **Nummernring** (`box-shadow: 0 0 0 4px var(--mag-tint)`): Hof um die Nummer einer Nachricht; ein Ring, kein Schatten.

### Named Rules
**Die Auflage-Regel.** Ein Schatten ist nur erlaubt, wo ein Papier wirklich auf der Karte liegt. Inhaltsfelder im Fluss der Seite bleiben flach und werden durch 1px-Rahmen in Kartenschwarz begrenzt.

## Shapes

Die Formsprache ist die einer gedruckten Karte: rechte Winkel, Ecken mit höchstens 2px (`control`) bei Bedienelementen, Kreise (`mark`) nur für Vermerke, Wegpunkte und Nummern. Rahmen tragen Bedeutung: der Doppelrahmen (4px `double` Kartenschwarz) zeichnet das Titelfeld aus; der Magenta-Rahmen mit Abstandskontur (2px + 1px Outline im Abstand 4px) zeichnet jedes Anfrageformular aus. Gestrichelte Linien sind Tiefenlinien (Konturfarbe, 7/5) oder Routen und Verbindungen (Magenta). Die Kopfzeile trägt als Rahmenleiste eine 6px-Gradeinteilung im Wechsel von Kartenschwarz und Weiß (48px-Takt).

## Components

### Buttons
Bestimmt und schlicht, eine einzige Handlungsfarbe.
- **Shape:** fast rechtwinklig (2px).
- **Primary:** Magenta auf Weiß, 600er-Stärke, min. 3rem hoch, Innenabstand 0.75rem 1.25rem; in Formularen auf volle Breite gestreckt (im Kontaktformular linksbündig, min. 16rem).
- **Hover / Focus:** Hover dunkelt auf `mag-dk`; Druck verschiebt um 1px nach unten; Fokus ist der globale 2px-Magenta-Ring mit 3px Abstand.
- **Small:** 2.75rem hoch für die Kopf-CTA.
- **Outline:** weiß mit 1px Kartenschwarz (Video-Pause, Menüknopf) oder 1px Magenta (Kopieren); Hover färbt Rand und Text Magenta bzw. füllt Magenta.

### Inputs / Fields
- **Style:** weiß, 1.5px Kartengrau, 2px Ecke, min. 3rem hoch, Einfügemarke in Magenta; Beschriftung als Label über dem Feld. Das Auswahlfeld trägt einen eigenen Winkel in Kartenschwarz statt des Systempfeils.
- **Focus:** 2px Magenta-Outline mit 1px Abstand, Rand Magenta. Hover dunkelt den Rand auf Kartenschwarz.
- **Error:** Rand Magenta, Fläche Magenta-Hauch, Meldung darunter in 0.8125rem Magenta. Bestätigung erscheint als Magenta-gerahmtes Feld mit Hauchfläche.

### Navigation
- **Kopfzeile:** klebend, Rahmenleiste oben, 64px Leiste. Links Wortmarke (720er „DefenceTech“ + 420er Zusatz), Mitte Ankerlinks in 450er-Stärke; Hover und aktiver Abschnitt zeichnen einen 2px-Magenta-Strich von links ein, aktiv zusätzlich Magenta-Text. Rechts Sprachumschalter (EN/DE/УКР, 2.75rem-Felder, aktiv Kartenschwarz gefüllt) und kleine CTA.
- **Mobil (≤980px):** Menüknopf mit gezeichnetem Zwei-Strich-Symbol, das zum Kreuz wird; Menü klappt als Liste mit Trennlinien unter der Leiste aus.

### Titelfeld (Cartouche)
Das Titelfeld der Karte: weiß, Doppelrahmen, H1 mit geneigter zweiter Zeile, zweizeiliger Lead, darunter die Herausgeberzeile über einer Peilungslinie und ein Magenta-Link zur Einsatzliste.

### Hinweisfeld
Die „Nachricht für Seefahrer“ mit der Anfrage: weiß, Magenta-Doppelkontur, Titel in Magenta, Formular mit Organisation und E-Mail, Antwortzeit-Notiz darunter.

### Kartenvermerk und Nachricht (Signatur)
Jeder belegte Einsatz ist zugleich ein Vermerk auf der Karte (Magenta-Kreis r15 mit weißer Nummer, Hof r24, Datum in tabellarischen Ziffern mit weißem Freistellungsstrich) und ein Eintrag in der nummerierten Liste (2.5rem-Kreis, Datum, Titel, Quellenlink mit Pfeil). Hover oder Fokus auf einer Seite hebt beide hervor (Hof wächst auf 1.35, Liste erhält einen Magenta-Hauch-Verlauf); Klick springt zur Nachricht. Beim Laden blenden die Tiefenlinien ein und die Vermerke erscheinen chronologisch nacheinander (170ms Versatz); bei reduzierter Bewegung statisch.

### Zeichenerklärung
Statt Karten: eine Legende mit Zustandszeichen (gefüllter Kreis = erledigt, Ring mit Magenta-Halbfüllung = offen), jede Zeile durch eine Peilungslinie getrennt; offene Punkte färben ihr Statuslabel Magenta.

### Maßstabsleiste und Rumpffamilie
Rumpfsilhouetten im gemeinsamen Maßstab (60 SVG-px pro Meter) über einer schwarz-weißen Maßstabsleiste; die Auswahl in der Liste daneben füllt den gewählten Rumpf Magenta und blendet die übrigen auf 50 %.

### Kursroute
Abläufe als Route: gestrichelte Magenta-Linie durch hohle Wegpunkte (1.4rem, 2.5px Magenta-Rand), der Zielpunkt gefüllt. Waagrecht ab 981px, zweispaltig bis 641px, darunter senkrecht.

### Platzhalter
Noch nicht gelieferte Zahlen stehen in eckigen Klammern als `.ph`: Magenta-Text auf Magenta-Hauch mit gestricheltem Magenta-Rand. Ein Platzhalter sieht absichtlich unfertig aus.

## Do's and Don'ts

### Do:
- **Do** zeige Zahlen, die noch nicht geliefert sind, ausschließlich als markierte Platzhalter (`.ph`, eckige Klammern, gestrichelter Magenta-Rand) – in allen drei Sprachen gleich.
- **Do** formuliere Rechte überall gleich: „exklusives Vermarktungsrecht gesichert / Übertragung vorgesehen“ (bzw. die freigegebene Entsprechung in EN und UK).
- **Do** stelle Einsatzorte nur schematisch und regional dar und trage die Kartenanmerkung „Schematische Darstellung, keine Positionsangaben“ mit.
- **Do** verknüpfe jede belegte Aussage mit ihrer Quelle, wie einen Kartenvermerk mit seiner Nachricht.
- **Do** verwende Kartengerät für neue Inhalte: Zeichenerklärung für Zustände, Kursroute für Abläufe, Maßstabsleiste für Größen, Flächenwechsel für Abschnitte.
- **Do** halte Tippflächen bei mindestens 2.75rem (44px) und Fokus als 2px-Magenta-Ring.

### Don't:
- **Don't** nenne Personen oder Partner auf der Website (keine Namen, keine Team-Fotos); Ausnahme sind nur die gesetzlichen Angaben im Impressum.
- **Don't** schreibe, die GmbH „halte die Rechte“ oder sei „Rechteinhaberin“.
- **Don't** zeige genaue Positionen, Koordinaten oder erkennbare Einsatzpunkte; die Karte ist schematisch.
- **Don't** erfinde Kennzahlen, Testimonials, Kundennamen oder Zertifizierungen.
- **Don't** führe eine zweite Akzentfarbe oder ein dunkles Navy-Thema mit Cyan-HUD ein.
- **Don't** baue Icon-Kartenraster oder einen Foto-Hero; die Karte ist der erste Bildschirm.
- **Don't** vergrößere Feldaufnahmen über ihre natürliche Breite.
- **Don't** setze Schatten auf Felder im Seitenfluss; nur Papiere, die auf der Karte liegen, tragen die Kartenauflage.
