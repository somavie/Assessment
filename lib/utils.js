/* ---------- texto e correção de respostas escritas ---------- */

// apóstrofos que os teclados (PT, BR, telemóvel) costumam produzir
const APOS = /[’‘´`ʼ′]/g;

export const norm = (s) =>
  String(s ?? "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // café = cafe
    .replace(APOS, "'")
    .replace(/[.,!?;:"“”«»()]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

// formas longas e curtas valem o mesmo
const CONTR = [
  [/\bmust not\b/g, "mustn't"],
  [/\bdo not\b/g, "don't"],
  [/\bdoes not\b/g, "doesn't"],
  [/\bdid not\b/g, "didn't"],
  [/\bis not\b/g, "isn't"],
  [/\bare not\b/g, "aren't"],
  [/\b(can not|cannot)\b/g, "can't"],
  [/\bi am\b/g, "i'm"],
  [/\bit is\b/g, "it's"],
  [/\bi will\b/g, "i'll"],
  [/\b(you|we|they) are\b/g, "$1're"],
  [/\b(he|she|what|there|that) is\b/g, "$1's"],
  // "he's not" = "he isn't", "they're not" = "they aren't"
  [/'s not\b/g, " isn't"],
  [/'re not\b/g, " aren't"],
];
export const canon = (s) => CONTR.reduce((t, [r, v]) => t.replace(r, v), norm(s));

// sem artigo inicial, espaços, hífens nem apóstrofos ("whiteboard" = "white board")
const loose = (s) => canon(s).replace(/^(a|an|the) /, "").replace(/[\s'-]/g, "");

function lev(a, b) {
  if (Math.abs(a.length - b.length) > 2) return 9;
  const d = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    let prev = d[0];
    d[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const t = d[j];
      d[j] = Math.min(d[j] + 1, d[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = t;
    }
  }
  return d[b.length];
}

/* compara o que foi escrito com as respostas aceites
   ok    → igual
   loose → certo, mas escrito de outra forma (sem apóstrofo, junto/separado…)
   near  → um erro de ortografia: dá-se outra tentativa
   no    → errado */
export function checkText(given, accepted) {
  const g = canon(given);
  if (!g) return "no";
  if (accepted.some((a) => canon(a) === g)) return "ok";
  const gl = loose(given);
  if (accepted.some((a) => loose(a) === gl)) return "loose";
  if (gl.length >= 3 && accepted.some((a) => lev(loose(a), gl) <= (gl.length >= 8 ? 2 : 1))) return "near";
  return "no";
}

/* respostas de uma pergunta de escrever, sempre como lista de lacunas */
export const gapsOf = (q) => (q.t === "gap" ? q.a : [q.a]);

export const correctText = (q) => {
  if (q.t === "type" || q.t === "gap") return gapsOf(q).map((g) => g[0]).join(" … ");
  if (q.t === "order") return (q.c || q.w.split(" ")).join(" ");
  if (q.t === "write") return "ver o texto modelo";
  return q.o[q.a];
};

/* identificador estável de uma pergunta (para guardar erros entre sessões) */
export const qKey = (q) => (q.m || "") + "|" + q.t + "|" + q.q + "|" + (q.say || q.img || "");

export const shuffle = (arr) => {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

/* ---------- voz ---------- */
let voice = null;
function pickVoice() {
  try {
    const v = window.speechSynthesis.getVoices();
    voice = v.find((x) => /en-GB/i.test(x.lang)) || v.find((x) => /^en/i.test(x.lang)) || null;
  } catch {}
}
if (typeof window !== "undefined" && "speechSynthesis" in window) {
  pickVoice();
  window.speechSynthesis.onvoiceschanged = pickVoice;
}

export function speak(text, rate = 0.9) {
  try {
    const s = window.speechSynthesis;
    s.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-GB";
    if (voice) u.voice = voice;
    u.rate = rate;
    s.speak(u);
  } catch {}
}

/* ---------- progresso ---------- */
const KEY = "eq13";
const EMPTY = { xp: 0, streak: 0, best: {}, miss: {} };
export function loadState() {
  try {
    const r = localStorage.getItem(KEY);
    if (r) return { ...EMPTY, ...JSON.parse(r) };
  } catch {}
  return { ...EMPTY };
}
export function saveState(s) {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {}
}
