/* Verbos: forma base, passado, particípio, tradução e um complemento para formar frases.
   dbl = dobra a consoante (stop → stopped, run → running). */
export const VERBS = [
  // irregulares mais usados
  { v: 'be', p: 'was/were', pp: 'been', pt: 'ser / estar', o: 'at home' },
  { v: 'have', p: 'had', pp: 'had', pt: 'ter', o: 'breakfast' },
  { v: 'do', p: 'did', pp: 'done', pt: 'fazer', o: 'my homework' },
  { v: 'go', p: 'went', pp: 'gone', pt: 'ir', o: 'to school' },
  { v: 'get', p: 'got', pp: 'got', pt: 'conseguir / receber', o: 'a message', dbl: 1 },
  { v: 'make', p: 'made', pp: 'made', pt: 'fazer (fabricar)', o: 'a cake' },
  { v: 'say', p: 'said', pp: 'said', pt: 'dizer', o: 'hello' },
  { v: 'see', p: 'saw', pp: 'seen', pt: 'ver', o: 'a film' },
  { v: 'come', p: 'came', pp: 'come', pt: 'vir', o: 'to class' },
  { v: 'take', p: 'took', pp: 'taken', pt: 'levar / apanhar', o: 'the bus' },
  { v: 'give', p: 'gave', pp: 'given', pt: 'dar', o: 'a present' },
  { v: 'eat', p: 'ate', pp: 'eaten', pt: 'comer', o: 'rice' },
  { v: 'drink', p: 'drank', pp: 'drunk', pt: 'beber', o: 'water' },
  { v: 'buy', p: 'bought', pp: 'bought', pt: 'comprar', o: 'bread' },
  { v: 'bring', p: 'brought', pp: 'brought', pt: 'trazer', o: 'my book' },
  { v: 'think', p: 'thought', pp: 'thought', pt: 'pensar', o: 'about the exam' },
  { v: 'teach', p: 'taught', pp: 'taught', pt: 'ensinar', o: 'English' },
  { v: 'catch', p: 'caught', pp: 'caught', pt: 'apanhar', o: 'the ball' },
  { v: 'write', p: 'wrote', pp: 'written', pt: 'escrever', o: 'an email' },
  { v: 'read', p: 'read', pp: 'read', pt: 'ler', o: 'a book' },
  { v: 'speak', p: 'spoke', pp: 'spoken', pt: 'falar', o: 'English' },
  { v: 'drive', p: 'drove', pp: 'driven', pt: 'conduzir', o: 'to work' },
  { v: 'ride', p: 'rode', pp: 'ridden', pt: 'andar (de bicicleta)', o: 'a bike' },
  { v: 'leave', p: 'left', pp: 'left', pt: 'sair / deixar', o: 'the house' },
  { v: 'meet', p: 'met', pp: 'met', pt: 'encontrar / conhecer', o: 'my friends' },
  { v: 'sleep', p: 'slept', pp: 'slept', pt: 'dormir', o: 'well' },
  { v: 'feel', p: 'felt', pp: 'felt', pt: 'sentir', o: 'happy' },
  { v: 'find', p: 'found', pp: 'found', pt: 'encontrar (achar)', o: 'my keys' },
  { v: 'know', p: 'knew', pp: 'known', pt: 'saber / conhecer', o: 'the answer' },
  { v: 'tell', p: 'told', pp: 'told', pt: 'contar / dizer a', o: 'a story' },
  { v: 'sit', p: 'sat', pp: 'sat', pt: 'sentar', o: 'next to John', dbl: 1 },
  { v: 'stand', p: 'stood', pp: 'stood', pt: 'estar de pé', o: 'in the queue' },
  { v: 'run', p: 'ran', pp: 'run', pt: 'correr', o: 'in the park', dbl: 1 },
  { v: 'swim', p: 'swam', pp: 'swum', pt: 'nadar', o: 'in the sea', dbl: 1 },
  { v: 'begin', p: 'began', pp: 'begun', pt: 'começar', o: 'the lesson', dbl: 1 },
  { v: 'forget', p: 'forgot', pp: 'forgotten', pt: 'esquecer', o: 'my umbrella', dbl: 1 },
  { v: 'put', p: 'put', pp: 'put', pt: 'pôr', o: 'the book on the desk', dbl: 1 },
  { v: 'cut', p: 'cut', pp: 'cut', pt: 'cortar', o: 'the bread', dbl: 1 },
  { v: 'let', p: 'let', pp: 'let', pt: 'deixar', o: 'him help', dbl: 1 },
  { v: 'send', p: 'sent', pp: 'sent', pt: 'enviar', o: 'a message' },
  { v: 'spend', p: 'spent', pp: 'spent', pt: 'gastar / passar (tempo)', o: 'money' },
  { v: 'lose', p: 'lost', pp: 'lost', pt: 'perder', o: 'my phone' },
  { v: 'pay', p: 'paid', pp: 'paid', pt: 'pagar', o: 'the bill' },
  { v: 'sell', p: 'sold', pp: 'sold', pt: 'vender', o: 'fruit' },
  { v: 'wear', p: 'wore', pp: 'worn', pt: 'vestir / usar', o: 'a uniform' },
  { v: 'build', p: 'built', pp: 'built', pt: 'construir', o: 'a house' },
  { v: 'break', p: 'broke', pp: 'broken', pt: 'partir', o: 'a glass' },
  { v: 'choose', p: 'chose', pp: 'chosen', pt: 'escolher', o: 'a book' },
  { v: 'fly', p: 'flew', pp: 'flown', pt: 'voar', o: 'to Lisbon' },
  { v: 'grow', p: 'grew', pp: 'grown', pt: 'crescer', o: 'fast' },
  { v: 'hear', p: 'heard', pp: 'heard', pt: 'ouvir', o: 'the music' },
  { v: 'keep', p: 'kept', pp: 'kept', pt: 'guardar / manter', o: 'the money' },
  { v: 'lend', p: 'lent', pp: 'lent', pt: 'emprestar', o: 'him a pen' },
  { v: 'understand', p: 'understood', pp: 'understood', pt: 'perceber', o: 'the teacher' },
  { v: 'win', p: 'won', pp: 'won', pt: 'ganhar', o: 'the game', dbl: 1 },
  { v: 'sing', p: 'sang', pp: 'sung', pt: 'cantar', o: 'a song' },
  { v: 'show', p: 'showed', pp: 'shown', pt: 'mostrar', o: 'the photos' },
  { v: 'throw', p: 'threw', pp: 'thrown', pt: 'atirar', o: 'the ball' },
  { v: 'wake', p: 'woke', pp: 'woken', pt: 'acordar', o: 'up early' },
  { v: 'fall', p: 'fell', pp: 'fallen', pt: 'cair', o: 'down' },
  { v: 'draw', p: 'drew', pp: 'drawn', pt: 'desenhar', o: 'a picture' },
  { v: 'hold', p: 'held', pp: 'held', pt: 'segurar', o: 'the baby' },
  { v: 'hurt', p: 'hurt', pp: 'hurt', pt: 'magoar', o: 'my leg' },
  { v: 'mean', p: 'meant', pp: 'meant', pt: 'significar', o: 'that' },
  { v: 'steal', p: 'stole', pp: 'stolen', pt: 'roubar', o: 'a car' },
  { v: 'shut', p: 'shut', pp: 'shut', pt: 'fechar', o: 'the door', dbl: 1 },
  { v: 'become', p: 'became', pp: 'become', pt: 'tornar-se', o: 'a doctor' },
  // regulares
  { v: 'work', pt: 'trabalhar', o: 'in Luanda' },
  { v: 'play', pt: 'jogar / brincar', o: 'football' },
  { v: 'live', pt: 'viver / morar', o: 'in Cacuaco' },
  { v: 'like', pt: 'gostar', o: 'fruit' },
  { v: 'study', pt: 'estudar', o: 'English' },
  { v: 'try', pt: 'tentar', o: 'again' },
  { v: 'stop', pt: 'parar', o: 'the car', dbl: 1 },
  { v: 'plan', pt: 'planear', o: 'a trip', dbl: 1 },
  { v: 'want', pt: 'querer', o: 'a coffee' },
  { v: 'need', pt: 'precisar', o: 'help' },
  { v: 'watch', pt: 'ver (TV)', o: 'TV' },
  { v: 'listen', pt: 'ouvir (com atenção)', o: 'to the teacher' },
  { v: 'walk', pt: 'andar a pé', o: 'to work' },
  { v: 'cook', pt: 'cozinhar', o: 'dinner' },
  { v: 'clean', pt: 'limpar', o: 'the room' },
  { v: 'open', pt: 'abrir', o: 'the window' },
  { v: 'close', pt: 'fechar', o: 'the door' },
  { v: 'help', pt: 'ajudar', o: 'my mother' },
  { v: 'ask', pt: 'perguntar', o: 'a question' },
  { v: 'answer', pt: 'responder', o: 'the phone' },
  { v: 'call', pt: 'telefonar / chamar', o: 'my sister' },
  { v: 'visit', pt: 'visitar', o: 'my grandmother' },
  { v: 'travel', pt: 'viajar', o: 'to Benguela', dbl: 1 },
  { v: 'arrive', pt: 'chegar', o: 'late' },
  { v: 'wait', pt: 'esperar', o: 'for the bus' },
  { v: 'start', pt: 'começar', o: 'work' },
  { v: 'finish', pt: 'acabar', o: 'the exam' },
  { v: 'use', pt: 'usar', o: 'a computer' },
  { v: 'love', pt: 'adorar', o: 'music' },
  { v: 'dance', pt: 'dançar', o: 'kizomba' },
  { v: 'carry', pt: 'carregar', o: 'the bag' },
  { v: 'cry', pt: 'chorar', o: 'a lot' },
  { v: 'move', pt: 'mudar (de casa)', o: 'house' },
  { v: 'prefer', pt: 'preferir', o: 'tea', dbl: 1 },
  { v: 'enjoy', pt: 'gostar / divertir-se', o: 'the party' },
  { v: 'learn', pt: 'aprender', o: 'English' },
  { v: 'remember', pt: 'lembrar', o: 'his name' },
];

const VOW = /[aeiou]/;
const last = (s) => s[s.length - 1];

/* -s / -es / -ies na 3.ª pessoa */
export function third(v) {
  if (v === 'be') return 'is';
  if (v === 'have') return 'has';
  if (v === 'do' || v === 'go') return v + 'es';
  if (/(s|sh|ch|x|z|o)$/.test(v)) return v + 'es';
  if (/[^aeiou]y$/.test(v)) return v.slice(0, -1) + 'ies';
  return v + 's';
}

/* -ing */
export function ing(x) {
  const v = x.v;
  if (v === 'be') return 'being';
  if (/ie$/.test(v)) return v.slice(0, -2) + 'ying';
  if (/[^aeiou]e$/.test(v) && v !== 'be') return v.slice(0, -1) + 'ing';
  if (x.dbl) return v + last(v) + 'ing';
  return v + 'ing';
}

/* passado (regular ou da tabela) */
export function past(x) {
  if (x.p) return x.p;
  const v = x.v;
  if (/e$/.test(v)) return v + 'd';
  if (/[^aeiou]y$/.test(v)) return v.slice(0, -1) + 'ied';
  if (x.dbl) return v + last(v) + 'ed';
  return v + 'ed';
}
export const pp = (x) => x.pp || past(x);
export const isIrregular = (x) => !!x.p;

const SUBJ = ['I', 'you', 'he', 'she', 'it', 'we', 'they'];
const third3 = (s) => ['he', 'she', 'it'].includes(s);
const beNow = (s) => (s === 'I' ? 'am' : third3(s) ? 'is' : 'are');
const bePast = (s) => (s === 'I' || third3(s) ? 'was' : 'were');

/* tabela completa de um verbo, por tempo verbal */
export function conjugate(x) {
  const v = x.v;
  const isBe = v === 'be';
  return [
    {
      t: 'Present simple', pt: 'rotinas e factos',
      rows: SUBJ.map((s) => [s, isBe ? beNow(s) : third3(s) ? third(v) : v,
        isBe ? beNow(s) + ' not' : (third3(s) ? "doesn't " : "don't ") + v]),
    },
    {
      t: 'Present continuous', pt: 'a acontecer agora',
      rows: SUBJ.map((s) => [s, beNow(s) + ' ' + ing(x), beNow(s) + ' not ' + ing(x)]),
    },
    {
      t: 'Past simple', pt: 'ação terminada no passado',
      rows: SUBJ.map((s) => [s, isBe ? bePast(s) : past(x), isBe ? bePast(s) + 'n\'t' : "didn't " + v]),
    },
    {
      t: 'Past continuous', pt: 'estava a acontecer no passado',
      rows: SUBJ.map((s) => [s, bePast(s) + ' ' + ing(x), bePast(s) + 'n\'t ' + ing(x)]),
    },
    {
      t: 'Future (will)', pt: 'decisões e previsões',
      rows: SUBJ.map((s) => [s, 'will ' + v, "won't " + v]),
    },
    {
      t: 'Present perfect', pt: 'experiência / até agora',
      rows: SUBJ.map((s) => [s, (third3(s) ? 'has ' : 'have ') + pp(x), (third3(s) ? "hasn't " : "haven't ") + pp(x)]),
    },
  ];
}

/* perguntas geradas: cada treino traz verbos diferentes */
const pick = (a) => a[(Math.random() * a.length) | 0];
// verbos de estado não se usam no continuous ("I am knowing" está errado)
export const STATIVE = new Set(['know', 'understand', 'mean', 'like', 'love', 'prefer', 'need', 'want', 'hear', 'remember', 'see', 'feel']);
const TPL = [
  (x) => ({ q: `Every day, she ___ ${x.o}.`, a: [third(x.v)], e: `Present simple com she: ${x.v} → ${third(x.v)}.`, tense: 'Present simple' }),
  (x) => ({ q: `Look! They ___ ${x.o} right now.`, a: [`are ${ing(x)}`, `'re ${ing(x)}`], e: `Present continuous: are + ${ing(x)}.`, tense: 'Present continuous' }),
  (x) => ({ q: `I ___ ${x.o} at the moment.`, a: [`am ${ing(x)}`, `'m ${ing(x)}`], e: `Present continuous: am + ${ing(x)}.`, tense: 'Present continuous' }),
  (x) => ({ q: `Yesterday, I ___ ${x.o}.`, a: past(x).split('/'), e: `Past simple de ${x.v}: ${past(x)}${isIrregular(x) ? ' (irregular)' : ''}.`, tense: 'Past simple' }),
  (x) => ({ q: `Last week, we ___ ${x.o}. (negativa)`, a: [`didn't ${x.v}`], e: `Negativa no passado: didn't + ${x.v} (forma base).`, tense: 'Past simple' }),
  (x) => ({ q: `At 8 o'clock last night, he ___ ${x.o}.`, a: [`was ${ing(x)}`], e: `Past continuous: was + ${ing(x)}.`, tense: 'Past continuous' }),
  (x) => ({ q: `When you called, they ___ ${x.o}.`, a: [`were ${ing(x)}`], e: `Past continuous (ação interrompida): were + ${ing(x)}.`, tense: 'Past continuous' }),
  (x) => ({ q: `Tomorrow, I ___ ${x.o}.`, a: [`will ${x.v}`, `'ll ${x.v}`], e: `Futuro: will + ${x.v}.`, tense: 'Future' }),
];

export function verbQuestions(n = 10) {
  const usable = VERBS.filter((x) => x.v !== 'be');
  const out = [];
  for (let k = 0; k < n; k++) {
    const x = pick(usable);
    const kind = k % 3;
    if (kind === 0 && isIrregular(x)) {
      out.push({ t: 'type', q: `Passado de "${x.v}" (${x.pt}):`, a: x.p.split('/'), e: `${x.v} → ${x.p} → ${x.pp}.`, m: 'verbs' });
    } else {
      const tpls = STATIVE.has(x.v) ? TPL.filter((f) => !/continuous/.test(f(x).tense)) : TPL;
      const t = pick(tpls)(x);
      out.push({ t: 'gap', q: `${t.q.replace('___', '___ (' + x.v + ')')}`, a: [t.a], e: t.e, m: 'verbs', sec: undefined, tense: t.tense });
    }
  }
  return out;
}

/* passado dos irregulares: lista completa para treinar */
export function irregularQuestions(n = 12) {
  const irr = VERBS.filter((x) => isIrregular(x) && x.v !== 'be');
  const out = [];
  const pool = irr.slice().sort(() => Math.random() - 0.5).slice(0, n);
  pool.forEach((x, k) => {
    if (k % 2) out.push({ t: 'type', q: `Passado de "${x.v}" (${x.pt}):`, a: [x.p], e: `${x.v} → ${x.p} → ${x.pp}.`, m: 'pastv' });
    else {
      const wrong = irr.filter((y) => y !== x).sort(() => Math.random() - 0.5).slice(0, 2).map((y) => y.p);
      const regular = x.v.replace(/e$/, '') + 'ed';
      const o = [x.p, regular, ...wrong.slice(0, 1)].sort(() => Math.random() - 0.5);
      out.push({ t: 'mc', q: `Yesterday I ___ ${x.o}. (${x.v})`, o, a: o.indexOf(x.p), e: `${x.v} é irregular: ${x.p} (não "${regular}").`, m: 'pastv' });
    }
  });
  return out;
}
