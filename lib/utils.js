export const norm = (s) =>
  s.toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, " ").trim();

export const shuffle = (arr) => {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

export const correctText = (q) =>
  q.t === "type" ? q.a[0] : q.t === "order" ? q.w : q.o[q.a];

let voice = null;
function pickVoice() {
  try {
    const v = window.speechSynthesis.getVoices();
    voice =
      v.find((x) => /en-GB/i.test(x.lang)) ||
      v.find((x) => /^en/i.test(x.lang)) ||
      null;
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

const KEY = "eq13";
export function loadState() {
  try {
    const r = localStorage.getItem(KEY);
    if (r) return { xp: 0, streak: 0, best: {}, ...JSON.parse(r) };
  } catch {}
  return { xp: 0, streak: 0, best: {} };
}
export function saveState(s) {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {}
}
