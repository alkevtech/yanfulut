// Parmak Tablosu'nda "Kendini dene": mikrofon dinler, öğrenci notayı doğru çalıyor mu söyler.
//   Bu notayı dene  · seçili notayı çal; doğruysa tebrik ve akort önerisi, yanlışsa duyulan nota ya da oktav uyarısı
//   Nota testi      · 10 rastgele nota; her notayı çal (yanlışta parmak resmi ipucu olarak açılır), sonunda puan
// Ses algılama ve tutma: audio.js · NoteMatcher (hedefe ±70 sent, 0,7 sn tutulunca doğru sayılır).
import { instrument } from './instrument.js';
import { longName, midiOf, titleName } from './data/notes.js';
import { NoteMatcher, playChime, playNote } from './audio.js';
import { fingeringSvg, h, micPanel, staffSvg, tuningAdvice, wrongNoteText } from './checkpoints.js';

const HOLD_MS = 700;
const QUIZ_LEN = 10;

/** Yanlış notada ne söylenecek: aynı notanın başka oktavıysa ayrı uyarı */
function wrongMessage(frame, target) {
  const d = frame.midiFloat - midiOf(target);
  const oct = Math.round(d / 12);
  if (oct !== 0 && Math.abs(d - oct * 12) <= 0.7) {
    return oct > 0
      ? `Doğru nota ama bir oktav yüksek (${longName(target)} yerine daha incesi). ${instrument().id === 'flute' ? 'Daha yavaş ve geniş üfle.' : ''}`
      : `Doğru nota ama bir oktav pes. ${instrument().id === 'flute' ? 'Havayı biraz hızlandır, dudak açıklığını küçült.' : ''}`;
  }
  return wrongNoteText(frame, target);
}

/**
 * container içine "Kendini dene" bölümünü kurar. getNote(): seçili nota. onCleanup(fn): sayfadan çıkınca çağrılacak.
 * Dönen setNote(n): tabloda başka nota seçilince deneme hedefini günceller.
 */
export function mountNoteTest(container, { getNote, onCleanup }) {
  const box = h(`
    <div class="card note-test">
      <div class="note-test-head">
        <h3>🎤 Kendini dene</h3>
        <div class="note-test-modes" role="group" aria-label="Deneme türü">
          <button class="btn primary" data-mode="one">Bu notayı dene</button>
          <button class="btn" data-mode="quiz">Nota testi (${QUIZ_LEN} nota)</button>
        </div>
      </div>
      <p class="muted note-test-intro">Mikrofonu aç ve notayı çal: uygulama dinler, doğru mu çaldığını söyler. Sesi yaklaşık bir saniye tut.</p>
      <div class="note-test-body"></div>
    </div>`);
  container.appendChild(box);
  const body = box.querySelector('.note-test-body');
  let stopMode = () => {};
  onCleanup(() => stopMode());

  // ---- Bu notayı dene ----
  function startOne() {
    stopMode();
    const cleanups = [];
    stopMode = () => cleanups.splice(0).forEach((f) => f());
    let target = getNote();
    body.innerHTML = `
      <div class="note-test-target"><span class="muted">Hedef</span> <b class="nt-name">${titleName(target)}</b></div>
      <div class="cp-actions"><button class="btn primary" data-act="mic">🎤 Mikrofonu aç</button></div>
      <p class="cp-feedback" aria-live="polite"></p>`;
    const fb = body.querySelector('.cp-feedback');
    let good = 0;
    let timer = null;
    cleanups.push(() => clearTimeout(timer));
    const matcher = new NoteMatcher({
      holdMs: HOLD_MS,
      onProgress: (p) => mic.setHold(p),
      onMatch: (_t, info) => {
        playChime();
        good++;
        const advice = tuningAdvice(info.tuning, target);
        fb.innerHTML = `<span class="nt-ok">✅ Doğru! Bu bir ${longName(target)}.</span>${advice ? ` <span>${advice}</span>` : ''}
          <small class="muted">Doğru çalış: ${good}. Bir daha çalabilir ya da tablodan başka nota seçebilirsin.</small>`;
        // Ses bırakılınca yeniden dinle (NoteMatcher uzatılan sesi yeni deneme saymaz)
        timer = setTimeout(() => matcher.setTarget(midiOf(target)), 600);
      },
      onWrong: (frame) => (fb.innerHTML = `<span class="nt-bad">❌ ${wrongMessage(frame, target)}</span>`),
    });
    matcher.setTarget(midiOf(target));
    const mic = micPanel(body, (f) => cleanups.push(f), { onFrame: (f) => matcher.feed(f), target: midiOf(target) });
    const micBtn = body.querySelector('[data-act=mic]');
    micBtn.addEventListener('click', async () => {
      micBtn.disabled = true;
      if (await mic.start()) micBtn.textContent = '🎤 Dinliyorum… çal!';
      else micBtn.disabled = false;
    });
    return (n) => {
      target = n;
      body.querySelector('.nt-name').textContent = titleName(n);
      fb.textContent = '';
      matcher.setTarget(midiOf(n));
    };
  }

  // ---- Nota testi ----
  function startQuiz() {
    stopMode();
    const cleanups = [];
    stopMode = () => cleanups.splice(0).forEach((f) => f());
    const pool = instrument().notes;
    const picks = [];
    while (picks.length < QUIZ_LEN) {
      const n = pool[Math.floor(Math.random() * pool.length)];
      if (n !== picks[picks.length - 1]) picks.push(n); // aynı nota art arda gelmesin
    }
    let k = 0;
    let firstTry = 0;
    let missed = false;
    body.innerHTML = `
      <div class="note-test-quiz">
        <div class="nt-progress muted"></div>
        <div class="nt-card">
          <b class="nt-name big"></b>
          <div class="nt-staff"></div>
          <div class="nt-hint" hidden></div>
        </div>
        <div class="cp-actions">
          <button class="btn primary" data-act="mic">🎤 Mikrofonu aç</button>
          <button class="btn ghost" data-act="listen">🔊 Dinle</button>
          <button class="btn ghost" data-act="hint">💡 Parmakları göster</button>
          <button class="btn ghost" data-act="skip">Geç ▶</button>
        </div>
        <p class="cp-feedback" aria-live="polite"></p>
      </div>`;
    const $ = (s) => body.querySelector(s);
    const fb = $('.cp-feedback');
    const hint = $('.nt-hint');
    let timer = null;
    cleanups.push(() => clearTimeout(timer));
    const show = () => {
      const n = picks[k];
      $('.nt-progress').textContent = `${k + 1} / ${QUIZ_LEN} · ilk denemede doğru: ${firstTry}`;
      $('.nt-name').textContent = titleName(n);
      $('.nt-staff').innerHTML = staffSvg(n);
      hint.hidden = true;
      hint.innerHTML = fingeringSvg(n);
      missed = false;
      fb.textContent = '';
      matcher.setTarget(midiOf(n));
    };
    const next = () => {
      k++;
      if (k < QUIZ_LEN) return show();
      matcher.setTarget(null);
      const stars = firstTry >= 9 ? '★★★' : firstTry >= 7 ? '★★' : firstTry >= 4 ? '★' : '';
      body.innerHTML = `
        <div class="nt-result">
          <b class="big">${firstTry} / ${QUIZ_LEN}</b>
          <p>${stars ? `<span class="nt-stars">${stars}</span> ` : ''}notayı ilk denemede doğru çaldın.</p>
          <p class="muted">${firstTry === QUIZ_LEN ? 'Mükemmel! Bütün notaları biliyorsun.' : 'Zorlandığın notaları tablodan seçip "Bu notayı dene" ile tek tek çalış.'}</p>
          <button class="btn primary" data-act="again">Yeni test</button>
        </div>`;
      body.querySelector('[data-act=again]').addEventListener('click', startQuiz);
    };
    const matcher = new NoteMatcher({
      holdMs: HOLD_MS,
      onProgress: (p) => mic.setHold(p),
      onMatch: () => {
        playChime();
        if (!missed) firstTry++;
        fb.innerHTML = `<span class="nt-ok">✅ Doğru: ${longName(picks[k])}!</span>`;
        timer = setTimeout(next, 900);
      },
      onWrong: (frame) => {
        missed = true;
        hint.hidden = false; // yanlışta ipucu: parmak resmi
        fb.innerHTML = `<span class="nt-bad">❌ ${wrongMessage(frame, picks[k])}</span> <small class="muted">Parmak resmi açıldı; bir daha dene.</small>`;
      },
    });
    const mic = micPanel($('.note-test-quiz'), (f) => cleanups.push(f), { onFrame: (f) => matcher.feed(f), target: null });
    const micBtn = $('[data-act=mic]');
    micBtn.addEventListener('click', async () => {
      micBtn.disabled = true;
      if (await mic.start()) micBtn.textContent = '🎤 Dinliyorum…';
      else micBtn.disabled = false;
    });
    $('[data-act=listen]').addEventListener('click', () => playNote(picks[k], 1.2));
    $('[data-act=hint]').addEventListener('click', () => {
      missed = true; // ipucuyla çalınan ilk denemede sayılmaz
      hint.hidden = false;
    });
    $('[data-act=skip]').addEventListener('click', () => {
      clearTimeout(timer);
      next();
    });
    show();
    return () => {};
  }

  let onNote = () => {};
  box.querySelector('.note-test-modes').addEventListener('click', (e) => {
    const b = e.target.closest('[data-mode]');
    if (!b) return;
    box.querySelectorAll('[data-mode]').forEach((x) => x.classList.toggle('primary', x === b));
    onNote = b.dataset.mode === 'quiz' ? startQuiz() : startOne();
  });
  onNote = startOne();
  return { setNote: (n) => onNote(n) };
}
