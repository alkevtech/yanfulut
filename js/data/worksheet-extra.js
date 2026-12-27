// Egzersiz Yap · ek içerik (uygulamaya özgü): nefes işareti, dinamik, legato, donanım, uzun ses, gamlar,
// arpejler, kromatik adımlar, 6/8 ölçü ve iki yeni ünite (ince Do diyez ve Mi bemol; pes Do ve tiz Do).
// Yazım worksheet.js ile aynı; ek işaretler:
//   (G4 A4 B4)  legato: yay içindeki notalar dil vurmadan bağlı çalınır
//   p mf f cresc. dim.  sonraki notanın altına yazılan dinamik
//   ,           nefes işareti (önceki notadan sonra)
//   key: 'G'    donanım (porte başında ♯/♭; o notalarda ayrıca işaret yazılmaz)
// Ezgiler telif süresi dolmuş geleneksel ezgilerdir; geri kalanlar teknik alıştırmalar.

/** Var olan ünitelere eklenen kavramlar ve alıştırmalar (ünitenin sonuna) */
export const UNIT_ADDITIONS = {
  'unite-2': {
    concepts: [{ sym: ',', title: 'Nefes işareti', text: 'Portenin üstündeki virgül: burada kısa ve hızlı bir nefes al. Nefesi önceki notanın süresinden çal, sonraki nota zamanında başlasın.' }],
    exercises: [
      {
        id: 'u2-nefes',
        title: 'Nefes İşaretleri',
        focus: 'Virgülde hızlıca nefes al; cümleler uzuyor',
        time: 4,
        bpm: 72,
        rows: ['G4 A4 B4 C5 | B4:2 A4:2 , | G4 A4 B4 G4 | A4:2 R:2', 'C5 B4 A4 G4 | A4:2 B4:2 , | C5 B4 A4 B4 | G4:2! R:2'],
      },
      {
        id: 'u2-soru-cevap',
        title: 'Soru ve Cevap',
        focus: 'Üç dörtlük ölçüde iki cümle; virgülde nefes',
        time: 3,
        bpm: 80,
        rows: ['G4 A4 B4 | C5:2 , B4 | A4 B4 C5 | B4:2 R', 'C5 B4 A4 | G4:2 , A4 | B4 A4 G4 | G4:2! R'],
      },
    ],
  },
  'unite-3': {
    concepts: [
      {
        sym: 'p f',
        title: 'Dinamik (ses gücü)',
        text: 'p (piano) yumuşak, mf (mezzoforte) orta, f (forte) güçlü çal; cresc. giderek güçlen, dim. giderek yumuşa. Yumuşak çalarken ses incelmesin: havayı azalt ama hızını koru.',
      },
    ],
    exercises: [
      {
        id: 'u3-yanki',
        title: 'Yankı Oyunu',
        focus: 'Önce güçlü (f), sonra yankı gibi yumuşak (p) çal',
        time: 4,
        bpm: 72,
        rows: ['f G4 A4 B4 C5 | B4:2 G4:2 | p G4 A4 B4 C5 | B4:2 G4:2', 'f E4 F4 G4 A4 | G4:3 R | p E4 F4 G4 A4 | G4:3 R'],
      },
      {
        id: 'u3-ton-dinamik',
        title: 'Uzun Ses: Piano ve Forte',
        focus: 'Birlik notalar: yumuşak başla, güçlen, yumuşayarak bitir',
        time: 4,
        bpm: 66,
        rows: ['p G4:4 | mf A4:4 | f B4:4 | dim. A4:4', 'p F4:4 | mf E4:4 | f F4:4 | p G4:4!'],
      },
    ],
  },
  'unite-4': {
    concepts: [
      {
        sym: '⁀',
        title: 'Legato (bağlı çalma)',
        text: 'Farklı notaları kucaklayan yay legatodur: yalnızca ilk notaya dil vur, diğerlerine hava kesilmeden yalnızca parmakla geç. Aynı iki notayı birleştiren yay ise bağdır, tek uzun nota gibi çalınır.',
      },
    ],
    exercises: [
      {
        id: 'u4-legato-1',
        title: 'İlk Legato: İki Nota',
        focus: 'Yayın içindeki ikinci notaya dil vurma; parmağı değiştir, hava aksın',
        time: 4,
        bpm: 66,
        rows: ['(G4:2 A4:2) | (A4:2 B4:2) | (B4:2 C5:2) | B4:4', '(C5:2 B4:2) | (B4:2 A4:2) | (A4:2 G4:2) | G4:4!'],
      },
      {
        id: 'u4-legato-2',
        title: 'Legato ve Dil',
        focus: 'Yaylı notalar bağlı, yaysızlar dille (tu-tu) ayrı',
        time: 4,
        bpm: 72,
        rows: ['(G4 A4 B4 C5) | B4 A4 G4:2 | (E4 F4 G4 A4) | G4 F4 E4:2', '(G4 A4) B4 C5 | (C5 B4) A4 G4 | (F4 G4) A4 B4 | G4:4'],
      },
      {
        id: 'u4-legato-3',
        title: 'Legato Atlamalar',
        focus: 'Pes notaya inerken dudakları gevşet; ses kopmasın',
        time: 3,
        bpm: 72,
        rows: ['(G4 E4 G4) | (A4 F4 A4) | (B4 G4 B4) | C5:3', '(C5 A4 C5) | (B4 G4 B4) | (A4 F4 A4) | G4:3!'],
      },
    ],
  },
  'unite-5': {
    concepts: [{ sym: '♮', title: 'Natürel', text: 'Bir ölçüde konan ♭ ya da ♯ ölçünün sonuna kadar geçerlidir. ♮ (natürel) işaretini kaldırır: Si♭ yazıldıktan sonra aynı ölçüdeki ♮Si, doğal Si çalınır.' }],
    exercises: [
      {
        id: 'u5-natürel',
        title: 'Si Bemol mü, Si mi?',
        focus: 'Ölçüdeki ♭ ölçü sonuna kadar geçerli; ♮ onu kaldırır',
        time: 4,
        bpm: 72,
        rows: ['B4 Bb4 A4 Bb4 | B4:2 C5:2 | D5 C5 Bb4 A4 | Bb4:2 B4:2', 'C5 Bb4 C5 B4 | C5:2 D5:2 | C5 B4 Bb4 A4 | G4:4'],
      },
      {
        id: 'u5-fa-beslisi',
        title: 'Fa Majör Beşlisi',
        focus: 'Fa Sol La Si♭ Do: önce dille, sonra legato',
        time: 4,
        bpm: 72,
        rows: ['F4 G4 A4 Bb4 | C5:2 Bb4:2 | A4 G4 F4 G4 | A4:4', '(F4 G4 A4 Bb4) | (C5:2 Bb4:2) | (A4 G4 F4 G4) | F4:4!'],
      },
      {
        id: 'u5-ton',
        title: 'Uzun Ses: İnce Re ve Si Bemol',
        focus: 'Dinamiklerle uzun sesler ve legato inişler',
        time: 4,
        bpm: 66,
        rows: ['p D5:4 | cresc. D5:2 f D5:2 | dim. C5:4 | p Bb4:4', 'mf A4:2 (Bb4:2 | C5:2 D5:2) | (C5:2 Bb4:2 | A4:4!)'],
      },
    ],
  },
  'unite-6': {
    concepts: [
      {
        sym: '♯',
        title: 'Donanım (ton işareti)',
        text: 'Anahtarın yanındaki diyez ya da bemol bütün parça boyunca geçerlidir. Sol majörde Fa çizgisindeki ♯ yüzünden her Fa, Fa diyez çalınır; notanın yanında ayrıca işaret yazılmaz.',
      },
    ],
    exercises: [
      {
        id: 'u6-gam',
        title: 'Sol Majör Dizisi (Donanımlı)',
        focus: 'Donanımda Fa diyez var: bütün Fa\'lar Fa♯',
        time: 4,
        bpm: 72,
        key: 'G',
        rows: [
          'D4 E4 F#4 G4 | A4 B4 C5 D5 | E5:2 D5 C5 | B4 A4 G4 F#4',
          '(D4:.5 E4:.5 F#4:.5 G4:.5 A4:.5 B4:.5 C5:.5 D5:.5) | E5:2 R:2 | (E5:.5 D5:.5 C5:.5 B4:.5 A4:.5 G4:.5 F#4:.5 E4:.5) | D4:4',
        ],
      },
      {
        id: 'u6-arpej',
        title: 'Sol Majör Arpeji',
        focus: 'Akorun sesleri sırayla: Sol, Si, Re',
        time: 3,
        bpm: 72,
        key: 'G',
        rows: ['G4 B4 D5 | B4:2 G4 | D4 G4 B4 | G4:3', '(G4 B4 D5) | (E5 D5 B4) | (A4 F#4 D4) | G4:3!'],
      },
      {
        id: 'u6-legato',
        title: 'Sekizlik Legato',
        focus: 'İkişer ve dörder bağlı sekizlikler; hava hiç kesilmesin',
        time: 4,
        bpm: 66,
        key: 'G',
        rows: [
          '(G4:.5 A4:.5) (B4:.5 C5:.5) D5:2 | (D5:.5 C5:.5) (B4:.5 A4:.5) G4:2 | (E4:.5 F#4:.5) (G4:.5 A4:.5) B4 G4 | (A4:.5 B4:.5) (A4:.5 F#4:.5) D4:2',
          '(D4:.5 G4:.5 B4:.5 D5:.5) E5:2 | (E5:.5 D5:.5 B4:.5 G4:.5) A4:2 | (B4:.5 A4:.5 G4:.5 F#4:.5) (G4:.5 A4:.5 B4:.5 C5:.5) | D5:2 G4:2',
        ],
      },
    ],
  },
  'unite-7': {
    concepts: [
      {
        sym: '6/8',
        title: 'Altı sekizlik ölçü',
        text: 'Her ölçüde 6 sekizlik, üçer üçer iki grup: "bir-iki-üç, dört-beş-altı". Sallanan, dans eden bir ölçü; vurgular 1. ve 4. sekizlikte.',
      },
    ],
    exercises: [
      {
        id: 'u7-gam',
        title: 'Sol Majör Dizisi: Tam Oktav',
        focus: 'Sol\'den ince Sol\'e: önce dille, sonra legato',
        time: 4,
        bpm: 72,
        key: 'G',
        rows: ['G4 A4 B4 C5 | D5 E5 F#5 G5 | F#5 E5 D5 C5 | B4 A4 G4:2', '(G4 A4 B4 C5) | (D5 E5 F#5 G5) | (F#5 E5 D5 C5) | (B4 A4) G4:2!'],
      },
      {
        id: 'u7-arpej',
        title: 'Sol Majör Arpeji: İnce Sol\'e',
        focus: 'Sol Si Re Sol: ince Sol\'de havayı hızlandır',
        time: 4,
        bpm: 72,
        key: 'G',
        rows: ['G4 B4 D5 G5 | D5 B4 G4:2 | D4 G4 B4 D5 | G5:2 R:2', '(G4 B4 D5 G5) | (G5 D5 B4 G4) | (D4 F#4 A4 D5) | G4:4!'],
      },
      {
        id: 'u7-oktav-legato',
        title: 'Legato Oktavlar',
        focus: 'Pes notadan ince notaya yalnızca havayı hızlandırarak geç; parmaklar aynı',
        time: 4,
        bpm: 60,
        key: 'G',
        rows: ['(E4:2 E5:2) | (F#4:2 F#5:2) | (G4:2 G5:2) | G5:4', '(G5:2 G4:2) | (F#5:2 F#4:2) | (E5:2 E4:2) | D4:4!'],
      },
      {
        id: 'u7-ton',
        title: 'Uzun Ses: İnce Notalar',
        focus: 'İnce Mi, Fa♯, Sol: yumuşakta da ses dolgun kalsın',
        time: 4,
        bpm: 66,
        key: 'G',
        rows: ['p E5:4 | mf F#5:4 | f G5:4 | dim. F#5:2 E5:2', 'p D5:2 (E5:2 | F#5:2 G5:2) | (F#5:2 E5:2 | D5:4!)'],
      },
      {
        id: 'u7-row',
        title: 'Kayıkçı (Row, Row, Row Your Boat)',
        focus: 'Geleneksel çocuk şarkısı · 6/8 ölçü: üçer sekizlik gruplar',
        time: 3,
        sig: '6/8',
        beatUnit: 0.5,
        bpm: 80,
        key: 'G',
        rows: ['G4:1.5 G4:1.5 | G4 A4:.5 B4:1.5 | B4 A4:.5 B4 C5:.5 | D5:3', 'G5:.5 G5:.5 G5:.5 D5:.5 D5:.5 D5:.5 | B4:.5 B4:.5 B4:.5 G4:.5 G4:.5 G4:.5 | D5 C5:.5 B4 A4:.5 | G4:3'],
      },
    ],
  },
  'unite-8': {
    concepts: [],
    exercises: [
      {
        id: 'u8-fa-gam',
        title: 'Fa Majör Dizisi',
        focus: 'Donanımda Si bemol: bütün Si\'ler Si♭',
        time: 4,
        bpm: 72,
        key: 'F',
        rows: ['F4 G4 A4 Bb4 | C5 D5 E5 F5 | E5 D5 C5 Bb4 | A4 G4 F4:2', '(F4 G4 A4 Bb4) | (C5 D5 E5 F5) | (F5 C5 A4 C5) | F4:4!'],
      },
      {
        id: 'u8-la-minor',
        title: 'La Minör Dizileri',
        focus: 'Doğal La minör, sonra armonik (Sol diyezli) La minör',
        time: 4,
        bpm: 72,
        rows: ['A4 B4 C5 D5 | E5 F5 G5 A5 | G5 F5 E5 D5 | C5 B4 A4:2', 'E4 F4 G#4 A4 | B4 C5 D5 E5 | D5 C5 B4 A4 | G#4 F4 E4:2'],
      },
      {
        id: 'u8-ton',
        title: 'Uzun Ses: İnce Fa ve La',
        focus: 'En ince notalarda yumuşak çalmak: dudak açıklığı küçük, hava hızlı',
        time: 4,
        bpm: 66,
        rows: ['p F5:4 | mf G5:4 | f A5:4 | dim. A5:2 G5:2', 'p F5:2 (E5:2 | D5:2 C5:2) | (Bb4:2 A4:2 | F4:4!)'],
      },
      {
        id: 'u8-legato',
        title: 'Legato Ezgi: İnce Bölge',
        focus: 'Üç dörtlükte geniş legato cümleler',
        time: 3,
        bpm: 76,
        key: 'F',
        rows: ['mf (F4 A4 C5) | (F5:2 E5) | (D5 F5 A5) | G5:3', '(G5 E5 C5) | (Bb4:2 A4) | (G4 Bb4 E5) | F5:3!'],
      },
    ],
  },
};

/** Yeni üniteler (Parçalar bölümünden önce) */
export const NEW_UNITS = [
  {
    id: 'unite-9',
    title: 'Ünite 9',
    subtitle: 'İnce Do diyez ve Mi bemol · Re majör, kromatik adımlar',
    newNotes: ['C#5', 'Eb4', 'Eb5'],
    concepts: [
      { sym: 'Do♯', title: 'İnce Do diyez', text: 'Neredeyse bütün delikler açık: yalnızca sağ serçe parmak Mi♭ anahtarında. Ses kolayca tizleşir ve titrek olabilir; havayı yumuşak ve sabit ver.' },
      { sym: 'Mi♭', title: 'Mi bemol', text: 'Pes Mi bemol: pes Re parmaklarına sağ serçe parmakla Mi♭ anahtarını ekle. İnce Mi bemol: aynı parmaklar, sol işaret parmağı açık (ince Re gibi).' },
      { sym: '♯♯', title: 'Re majör', text: 'Donanımda iki diyez: Fa♯ ve Do♯. Re majör dizisi: Re Mi Fa♯ Sol La Si Do♯ Re.' },
    ],
    exercises: [
      {
        id: 'u9-do-diyez',
        title: 'İnce Do Diyez',
        focus: 'Re ile Do♯ arasında: sol başparmak ve parmaklar hızla kalkıp iner',
        time: 4,
        bpm: 66,
        key: 'D',
        rows: ['D5:2 C#5:2 | D5 C#5 B4 C#5 | D5:2 A4:2 | C#5:4', 'B4 C#5 D5 C#5 | B4 A4 B4 C#5 | (D5 C#5 B4 C#5) | D5:4!'],
      },
      {
        id: 'u9-re-gam',
        title: 'Re Majör Dizisi',
        focus: 'Pes Re\'den ince Re\'ye: önce dille, sonra legato',
        time: 4,
        bpm: 72,
        key: 'D',
        rows: ['D4 E4 F#4 G4 | A4 B4 C#5 D5 | C#5 B4 A4 G4 | F#4 E4 D4:2', '(D4 E4 F#4 G4) | (A4 B4 C#5 D5) | (D5 A4 F#4 A4) | D4:4!'],
      },
      {
        id: 'u9-re-arpej',
        title: 'Re Majör Arpeji',
        focus: 'Re Fa♯ La Re: ince Fa diyeze kadar',
        time: 3,
        bpm: 72,
        key: 'D',
        rows: ['D4 F#4 A4 | D5:2 A4 | F#4 A4 D5 | F#5:3', '(F#5 D5 A4) | (D5 A4 F#4) | (A4 F#4 E4) | D4:3!'],
      },
      {
        id: 'u9-mi-bemol',
        title: 'Mi Bemol',
        focus: 'Pes ve ince Mi bemol: sağ serçe parmak anahtarda',
        time: 4,
        bpm: 66,
        rows: ['D4 Eb4 D4 Eb4 | F4:2 Eb4:2 | D4 Eb4 F4 G4 | F4:2 Eb4:2', 'D5 Eb5 D5 Eb5 | F5:2 Eb5:2 | D5 C5 Bb4 C5 | D5:4'],
      },
      {
        id: 'u9-sib-gam',
        title: 'Si Bemol Majör',
        focus: 'Donanımda iki bemol: Si♭ ve Mi♭',
        time: 4,
        bpm: 72,
        key: 'Bb',
        rows: ['Bb4 C5 D5 Eb5 | F5:2 Eb5 D5 | C5 Bb4 A4 Bb4 | C5:2 Bb4:2', '(F4 G4 A4 Bb4) | (C5 D5 Eb5 F5) | (F5 D5 Bb4 F4) | Bb4:4!'],
      },
      {
        id: 'u9-kromatik',
        title: 'Kromatik Adımlar',
        focus: 'Yarım seslerle çık ve in: her adımda yalnızca bir iki parmak değişir',
        time: 4,
        bpm: 60,
        rows: ['D4 Eb4 E4 F4 | F#4 G4 G#4 A4 | Bb4 B4 C5 C#5 | D5:4', 'D5 C#5 C5 B4 | Bb4 A4 G#4 G4 | F#4 F4 E4 Eb4 | D4:4!'],
      },
    ],
  },
  {
    id: 'unite-10',
    title: 'Ünite 10',
    subtitle: 'Pes Do, ince Si bemol, ince Si ve tiz Do · iki oktav Do majör',
    newNotes: ['C4', 'Bb5', 'B5', 'C6'],
    concepts: [
      { sym: 'Do,', title: 'Pes Do', text: 'Flütün en pes notası: bütün delikler kapalı, sağ serçe parmak ayaktaki Do anahtarında (flütünde Do ayağı yoksa bu notayı atla). Dudakları gevşet, havayı yavaş ve geniş ver.' },
      { sym: 'Si\'', title: 'İnce Si ve tiz Do', text: 'Si ve Do\'nun parmaklarıyla, bir oktav yukarı üfleyerek: dudak açıklığı küçük, hava hızlı ve ileri yönlü. İnce Si bemol de Si bemol parmaklarıyla çalınır.' },
    ],
    exercises: [
      {
        id: 'u10-pes-do',
        title: 'Pes Do',
        focus: 'En pes notaya: serçe parmak Do anahtarında, hava geniş',
        time: 4,
        bpm: 60,
        rows: ['D4:2 C4:2 | D4 E4 D4 C4 | E4 D4 C4 D4 | C4:4', 'p C4:4 | mf D4:2 E4:2 | f C4:2 G4:2 | dim. C4:4!'],
      },
      {
        id: 'u10-tiz',
        title: 'İnce Si ve Tiz Do',
        focus: 'Aynı parmaklar, bir oktav yukarı: Si–ince Si, Do–tiz Do',
        time: 4,
        bpm: 60,
        rows: ['(B4:2 B5:2) | (C5:2 C6:2) | (Bb4:2 Bb5:2) | A5:4', 'p B5:4 | mf C6:4 | f B5:2 A5:2 | dim. G5:4!'],
      },
      {
        id: 'u10-do-gam',
        title: 'Do Majör Dizisi: İki Oktav',
        focus: 'Pes Do\'dan tiz Do\'ya; son satır sekizlik legato',
        time: 4,
        bpm: 72,
        rows: [
          'C4 D4 E4 F4 | G4 A4 B4 C5 | D5 E5 F5 G5 | A5 B5 C6:2',
          'C6 B5 A5 G5 | F5 E5 D5 C5 | B4 A4 G4 F4 | E4 D4 C4:2',
          '(C4:.5 D4:.5 E4:.5 F4:.5 G4:.5 A4:.5 B4:.5 C5:.5) | (D5:.5 E5:.5 F5:.5 G5:.5 A5:.5 B5:.5) C6 | (C6:.5 B5:.5 A5:.5 G5:.5 F5:.5 E5:.5 D5:.5 C5:.5) | (B4:.5 A4:.5 G4:.5 F4:.5 E4:.5 D4:.5) C4',
        ],
      },
      {
        id: 'u10-do-arpej',
        title: 'Do Majör Arpeji: İki Oktav',
        focus: 'Do Mi Sol Do: pes Do\'dan tiz Do\'ya ve geri',
        time: 4,
        bpm: 72,
        rows: ['C4 E4 G4 C5 | E5 G5 C6:2 | G5 E5 C5 G4 | E4 G4 C4:2', '(C4 E4 G4 C5) | (E5 G5 C6:2) | (C6 G5 E5 C5) | (G4 E4 C4:2!)'],
      },
      {
        id: 'u10-fa-iki-oktav',
        title: 'Fa Majör: İnce Si Bemol\'e',
        focus: 'Donanımda Si bemol; ince Si bemolde sağ işaret parmağı kapalı',
        time: 4,
        bpm: 72,
        key: 'F',
        rows: ['F4 G4 A4 Bb4 | C5 D5 E5 F5 | G5 A5 Bb5 A5 | G5 F5 E5 F5', '(F5 E5 D5 C5) | (Bb4 A4 G4 F4) | (C5 F5 A5 C6) | F5:4!'],
      },
      {
        id: 'u10-yildiz',
        title: 'Küçük Yıldız: İki Oktav',
        focus: 'Geleneksel ezgi · önce pes Do\'dan, sonra bir oktav yukarıda',
        time: 4,
        bpm: 84,
        rows: [
          'C4 C4 G4 G4 | A4 A4 G4:2 | F4 F4 E4 E4 | D4 D4 C4:2',
          'G4 G4 F4 F4 | E4 E4 D4:2 | G4 G4 F4 F4 | E4 E4 D4:2',
          'C4 C4 G4 G4 | A4 A4 G4:2 | F4 F4 E4 E4 | D4 D4 C4:2 ||',
          'C5 C5 G5 G5 | A5 A5 G5:2 | F5 F5 E5 E5 | D5 D5 C5:2',
          'G5 G5 F5 F5 | E5 E5 D5:2 | G5 G5 F5 F5 | E5 E5 D5:2',
          'C5 C5 G5 G5 | A5 A5 G5:2 | F5 F5 E5 E5 | D5 D5 C5:2',
        ],
      },
    ],
  },
];

/** Var olan alıştırmalara donanım: Sol majör ve Fa majör ezgiler */
export const KEY_OF = {
  'u6-e1': 'G',
  'u6-e2': 'G',
  'u6-ordek': 'G',
  'u6-yankee': 'G',
  'u6-dogdun': 'G',
  'u6-eve-donus': 'G',
  'u7-e1': 'G',
  'u7-e2': 'G',
  'u7-minuet': 'G',
  katibim: 'F',
  nese: 'F',
};
