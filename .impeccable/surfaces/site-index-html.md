---
version: 1
slug: "site-index-html"
primary_target: "site/index.html"
related_targets: ["site/impressum.html","site/datenschutz.html"]
---

# Surface brief: Startseite defencetech-systems.de

Scope: `site/index.html` (One-Pager, DE/EN/UA), mit `site/impressum.html` und `site/datenschutz.html` als Begleitseiten im selben System.
Visitor mode: Persuade.
Audience/job: Investoren in früher Prüfung; wollen verstehen, was sie erwerben (Vermarktungsrecht exklusiv, IP-Übertragung vorgesehen), die Belege prüfen und Unterlagen anfordern.
Action: Anfrage nach Investorenunterlagen (Organisation + E-Mail) direkt im ersten Bildschirm; volles Formular im Kontaktbereich.
Proof: sechs quellenverlinkte Einsätze, AWV-Freigabe, HRB, NCAGE, SAM.gov, Feldaufnahmen.
Constraints: keine Personen/Teamangaben (OPSEC); Kennzahlen nur als markierte Platzhalter bis Werte geliefert; nie „hält die Rechte“; Einsatzorte nur regional/schematisch, nie genaue Positionen; keine zivilen Einsatzfelder als Schwerpunkt; Wix-Site-Script und JSON-LD bleiben.
Memorable moment: die Karte, auf der jeder belegte Einsatz als Magenta-Vermerk steht und mit seiner Nachricht verknüpft ist.
Unresolved: Kennzahlenwerte; anwaltlich freigegebene Rechte-Formulierung; echtes Formular-Backend (Wix Forms) statt mailto; hochauflösendes Bootsfoto.

## Direction contract

THESIS: Die Seite ist eine Seekarte des Nachweises: Barracuda wird dort gezeigt, wo es sich belegt bewährt hat, und jede Behauptung trägt ihre Quelle wie ein Kartenvermerk. Verweigert wird die Branchenvorlage: dunkles Navy mit Cyan-HUD, Foto-Hero und Icon-Kartenraster.

OWN-WORLD: Kartenpalette nach amtlichen Seekarten: Tiefwasser-Weiß als Grund, Flachwasser-Blau als flächige Bänder, Land-Ocker für Landflächen und den Fuß, Magenta-Aufdruck für Vermerke, Routen und die Handlung, Kartenschwarz (blaustichig) für Text, gestrichelte Tiefenlinien und kursive Lotungen. Eine Schriftfamilie (Geologica, aufrecht für Land und Text, geneigt für Wasserbezeichnungen), tabellarische Ziffern. Rahmenleiste mit Gradeinteilung als Kopfzeile, Zeichenerklärung statt Karten, Maßstabsleiste für die Rumpffamilie, Kursroute mit Wegpunkten für Abläufe.

STORY: Der Besucher sieht in Sekunden, was Barracuda ist und dass es belegt im Einsatz steht, liest die nummerierten Nachrichten mit Quellen, versteht ehrlich, was die GmbH hält (exklusives Vermarktungsrecht, IP-Übertragung vorgesehen, AWV freigegeben) und fordert über das Formular Unterlagen an (Anfrage → NDA → Datenraum → Gespräch).

FIRST VIEWPORT: Vollbreite Kartenfläche mit schematischem Mündungsgebiet (Land-Ocker, Flusslauf in Flachwasser-Blau, Tiefenlinien, Lotungen, Kompassrose). Oben links ein Titelfeld mit doppeltem Rahmen: H1, zwei Zeilen Lead, Herausgeberzeile darunter. Rechts ein Magenta-gerahmtes Hinweisfeld mit funktionierendem Anfrageformular (Organisation, E-Mail, „Unterlagen anfordern“). Sechs nummerierte Magenta-Vermerke mit Datum auf der Karte. Fußzeile der Karte: „Schematische Darstellung, keine Positionsangaben“.

FORM: Seekarte (nautische Karte mit Nachrichten für Seefahrer), Position 1 auf der eigenen Liste (Impeccables Wahl), seed:99e11605f62e6ca1. Signatur-Interaktion: Vermerk auf der Karte und Nachricht in der Liste sind verknüpft (Hover/Fokus hebt beide hervor, Klick springt). Bewegung: beim Laden zeichnen sich die Tiefenlinien einmal ein, die Vermerke erscheinen chronologisch; bei reduzierter Bewegung statisch.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
