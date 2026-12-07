// Erzeugt site/index.html (EN), site/de.html und site/ua.html aus Vorlage und Texten.
// Aufruf: node build/build.mjs
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { LANGS, T } from './strings.mjs';
import { render } from './template.mjs';

const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'site');
for (const [lang, L] of Object.entries(LANGS)) {
  writeFileSync(join(out, L.file), render(lang, T[lang]));
  console.log('geschrieben:', L.file);
}
