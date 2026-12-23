// "Ünlü Parçalar"ı keman ve piyano için üretir: kaynak yan flüt ünitesi (js/data/worksheet-famous.js; hepsi kamu malı).
//   js/violin/worksheet-famous.js  Keman · Egzersiz Yap ünitesi: her parça kemanda öğretilen notalara uyan bir tona aktarılır
//   js/piano/famous.js             Piyano · Parçalar: sağ el melodisi (rhythmStaff biçimi; dinamik, nefes ve legato işaretleri yok)
// Flüt ünitesi değişince yeniden çalıştır:  node tools/build-famous.mjs
import { writeFileSync } from 'node:fs';
import { FAMOUS_UNIT } from '../js/data/worksheet-famous.js';
import { KEY_SIGNATURES, KEY_NAMES } from '../js/data/worksheet.js';

const LETTER = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const midiOf = (n) => {
  const m = /^([A-G])([#b]?)(\d)$/.exec(n);
  return 12 * (Number(m[3]) + 1) + LETTER[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0);
};
const SHARP = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const FLAT = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
const nameOf = (midi, flats) => `${(flats ? FLAT : SHARP)[midi % 12]}${Math.floor(midi / 12) - 1}`;

// Tonlar: kök (perde sınıfı) ve kip; aktarılınca listede olmayan ton kullanılmaz
const ROOT = { C: 0, G: 7, D: 2, A: 9, F: 5, Bb: 10, Eb: 3, Am: 9, Em: 4, Bm: 11, Dm: 2, Gm: 7, Cm: 0 };
const keyAt = (key, semis) => {
  const minor = key.endsWith('m');
  const pc = (((ROOT[key] + semis) % 12) + 12) % 12;
  return Object.keys(KEY_SIGNATURES).find((k) => k.endsWith('m') === minor && ROOT[k] === pc) || null;
};

/** Satırdaki notaları kaydırır; harf de tonun kökü kadar kayar (Re♯ → Mi♯ gibi doğru yazım). Dinamik, sus ve işaretler kalır. */
const LETTERS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
function shiftNote(n, semis, steps, flats) {
  const m = /^([A-G])([#b]?)(\d)$/.exec(n);
  const idx = LETTERS.indexOf(m[1]) + steps;
  const letter = LETTERS[((idx % 7) + 7) % 7];
  const octave = Number(m[3]) + Math.floor(idx / 7);
  const target = midiOf(n) + semis;
  const acc = target - (12 * (octave + 1) + LETTER[letter]);
  if (acc === 0) return `${letter}${octave}`;
  if (acc === 1) return `${letter}#${octave}`;
  if (acc === -1) return `${letter}b${octave}`;
  return nameOf(target, flats); // çift diyez/bemol gerekirse eş sesli ad
}
function shiftRow(row, semis, steps, flats) {
  return row
    .split(/\s+/)
    .map((tok) => tok.replace(/^(\(?)([A-G][#b]?\d)/, (_, open, n) => open + shiftNote(n, semis, steps, flats)))
    .join(' ');
}
/** Kök harfleri arasındaki adım: Am → Bm bir harf yukarı (+1); kaydırma yönüne göre aşağı ya da yukarı */
const rootSteps = (from, to, semis) => {
  let d = LETTERS.indexOf(to[0]) - LETTERS.indexOf(from[0]);
  if (semis > 0 && d < 0) d += 7;
  if (semis < 0 && d > 0) d -= 7;
  if (semis >= 12) d += 7;
  if (semis <= -12) d -= 7;
  return d;
};
const notesOf = (rows) => rows.flatMap((r) => r.split(/\s+/).map((t) => /^\(?([A-G][#b]?\d)/.exec(t)?.[1]).filter(Boolean));

// ── Keman: öğretilen notalar (k-unite-1…5) + gerektiğinde bu ünitede tanıtılan Do, ince Sol, ince Fa ve Si bemol ──
const VIOLIN_TAUGHT = ['G3', 'D4', 'E4', 'F#4', 'G4', 'A4', 'B4', 'C#5', 'D5', 'E5', 'F#5', 'G#5', 'A5'];
const VIOLIN_NEW = ['C5', 'G5', 'F5', 'Bb4'];
const allowed = new Set([...VIOLIN_TAUGHT, ...VIOLIN_NEW].map(midiOf));

const violin = [];
const skipped = [];
for (const e of FAMOUS_UNIT.exercises) {
  const key = e.key || 'C';
  const notes = notesOf(e.rows).map(midiOf);
  let best = null;
  for (let s = -12; s <= 12; s++) {
    const k = keyAt(key, s);
    if (!k || Math.abs(KEY_SIGNATURES[k]) > 3) continue;
    if (!notes.every((m) => allowed.has(m + s))) continue;
    // önce az yeni nota (Do, ince Sol), sonra küçük kaydırma
    const NEWM = VIOLIN_NEW.map(midiOf);
    const fresh = new Set(notes.filter((m) => NEWM.includes(m + s))).size;
    const score = fresh * 30 + Math.abs(s);
    if (!best || score < best.score) best = { s, k, score };
  }
  if (!best) {
    skipped.push(e.title);
    continue;
  }
  const flats = KEY_SIGNATURES[best.k] < 0;
  const rows = e.rows.map((r) => shiftRow(r, best.s, rootSteps(key, best.k, best.s), flats));
  const origin = e.focus.split(' · ')[0];
  violin.push({
    id: `k-${e.id}`,
    title: e.title,
    focus: `${origin} · ${KEY_NAMES[best.k]}${e.sig ? `, ${e.sig}` : ''}`,
    credit: `${e.credit} Kemana ${KEY_NAMES[best.k]} olarak aktarıldı.`,
    ...(best.k !== 'C' ? { key: best.k } : {}),
    time: e.time,
    ...(e.sig ? { sig: e.sig, beatUnit: e.beatUnit } : {}),
    ...(e.pickup ? { pickup: e.pickup } : {}),
    bpm: e.bpm,
    rows,
  });
}
const usedNew = VIOLIN_NEW.filter((n) => violin.some((x) => notesOf(x.rows).map(midiOf).includes(midiOf(n))));
const VIOLIN_UNIT = {
  id: 'k-unlu-parcalar',
  title: 'Ünlü Parçalar',
  subtitle: 'Dünyada çok bilinen ezgiler, kemanın rahat tonlarında · klasikler ve halk ezgileri',
  newNotes: usedNew,
  concepts: [],
  exercises: violin,
};
writeFileSync(
  new URL('../js/violin/worksheet-famous.js', import.meta.url),
  `// Keman · Egzersiz Yap · Ünlü Parçalar. ÜRETİLMİŞ DOSYA: elle değiştirmeyin; node tools/build-famous.mjs
// Kaynak: yan flüt ünitesi (js/data/worksheet-famous.js; hepsi kamu malı). Her parça kemanda öğretilen notalara uyan bir tona
// aktarıldı; gereken yeni notalar (newNotes) bu ünitede tanıtılır.
export const VIOLIN_FAMOUS_UNIT = ${JSON.stringify(VIOLIN_UNIT, null, 2)};
`,
);
console.log(`keman: ${violin.length} parça (${violin.map((x) => `${x.title} → ${x.key || 'C'}`).join(', ')})`);
if (skipped.length) console.log(`kemana uymayan: ${skipped.join(', ')}`);

// ── Piyano: sağ el melodisi ──
const strip = (row) =>
  row
    .split(/\s+/)
    .filter((t) => !/^(pp|p|mp|mf|f|ff|cresc\.|dim\.|,)$/.test(t))
    .map((t) => t.replace(/[()]/g, ''))
    .join(' ');
const SIG = (e) => e.sig || `${e.time}/4`;
const pieces = [];
const exercises = [];
for (const e of FAMOUS_UNIT.exercises) {
  const pid = e.id.replace(/^unlu-/, 'unlu-');
  const exId = `${pid}-tamami`;
  const rows = e.rows.map(strip);
  pieces.push({ id: pid, title: e.title, credit: e.credit, tempo: `♩ = ${e.bpm}${e.key ? ` · ${KEY_NAMES[e.key]}` : ' · Do majör'}`, parts: [exId] });
  exercises.push({
    id: exId,
    piece: pid,
    short: 'baştan sona',
    title: e.title,
    focus: `Sağ el melodisi · ${e.focus}. Notaları sırayla çal; bağlı notayı (⌒) tekrar çalma, suslarda bekle.`,
    mode: 'line',
    rhythm: true,
    sig: SIG(e),
    rows: rows.map((seq) => ({ clef: 'treble', seq })),
    metronome: true,
    bpm: e.bpm,
  });
}
writeFileSync(
  new URL('../js/piano/famous.js', import.meta.url),
  `// Piyano · Parçalar · Ünlü Parçalar (sağ el melodisi). ÜRETİLMİŞ DOSYA: elle değiştirmeyin; node tools/build-famous.mjs
// Kaynak: yan flüt ünitesi (js/data/worksheet-famous.js; hepsi kamu malı).
export const FAMOUS_PIECES = ${JSON.stringify(pieces, null, 2)};

export const FAMOUS_PIECE_EXERCISES = ${JSON.stringify(exercises, null, 2)};
`,
);
console.log(`piyano: ${pieces.length} parça`);
