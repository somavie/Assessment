/* Dicionário de imagens: ilustrações SVG próprias (recipientes, sala de aula)
   e emoji para o restante vocabulário concreto. */

const S = { stroke: "#1d2340", strokeWidth: 2.5, strokeLinejoin: "round", strokeLinecap: "round" };
const T = { fontFamily: "Nunito,sans-serif", fontWeight: 900, textAnchor: "middle", fill: "#1d2340" };

const SVGS = {
  bottle: (
    <>
      <path d="M42 18c0 6-10 10-10 22v46a6 6 0 0 0 6 6h24a6 6 0 0 0 6-6V40c0-12-10-16-10-22z" fill="#d7f0ff" {...S} />
      <path d="M33.5 50h33v36a4.5 4.5 0 0 1-4.5 4.5H38a4.5 4.5 0 0 1-4.5-4.5z" fill="#5bb8ff" opacity=".85" />
      <rect x="40" y="7" width="20" height="11" rx="2.5" fill="#2563eb" {...S} />
      <rect x="32" y="58" width="36" height="16" fill="#fff" {...S} />
      <text x="50" y="69.5" fontSize="8.5" {...T}>WATER</text>
      <path d="M38 34c-2 4-2 10-2 14" stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none" opacity=".8" />
    </>
  ),
  jar: (
    <>
      <path d="M30 28c-6 4-8 8-8 14v40a8 8 0 0 0 8 8h40a8 8 0 0 0 8-8V42c0-6-2-10-8-14z" fill="#eaf7ff" {...S} />
      <path d="M23.5 46h53v36a6.5 6.5 0 0 1-6.5 6.5H30a6.5 6.5 0 0 1-6.5-6.5z" fill="#c8202f" />
      <rect x="26" y="14" width="48" height="14" rx="3" fill="#e11d48" {...S} />
      <path d="M34 14v14M42 14v14M50 14v14M58 14v14M66 14v14" stroke="#9f1239" strokeWidth="1.5" />
      <rect x="32" y="54" width="36" height="20" rx="4" fill="#fff7d6" {...S} />
      <text x="50" y="67.5" fontSize="9" {...T}>JAM</text>
      <path d="M29 36c-1 3-1 6-1 8" stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none" />
    </>
  ),
  can: (
    <>
      <path d="M32 18v66c0 3.5 8 6 18 6s18-2.5 18-6V18" fill="#ef4444" {...S} />
      <ellipse cx="50" cy="18" rx="18" ry="5" fill="#d9dde5" {...S} />
      <rect x="45" y="14.5" width="10" height="5" rx="2.5" fill="#9ca3af" stroke="#1d2340" strokeWidth="1.5" />
      <path d="M32.5 50c8-8 14 8 35-2v10c-20 10-27-6-35 2z" fill="#fff" />
      <rect x="36" y="26" width="4" height="54" rx="2" fill="#fff" opacity=".35" />
      <text x="50" y="76" fontSize="8" {...T} fill="#fff">COLA</text>
    </>
  ),
  tin: (
    <>
      <path d="M22 34v46c0 4.5 12.5 8 28 8s28-3.5 28-8V34" fill="#c9ced8" {...S} />
      <path d="M22.5 44c0 4 12.5 7 27.5 7s27.5-3 27.5-7v26c0 4-12.5 7-27.5 7s-27.5-3-27.5-7z" fill="#fbbf24" />
      <ellipse cx="50" cy="34" rx="28" ry="7.5" fill="#e5e7eb" {...S} />
      <ellipse cx="50" cy="34" rx="20" ry="4.5" fill="none" stroke="#9ca3af" strokeWidth="1.5" />
      <path d="M38 62c4-6 14-6 18 0-4 6-14 6-18 0zM56 62l6-4v8z" fill="#3b82f6" stroke="#1d2340" strokeWidth="1.5" />
      <text x="50" y="57" fontSize="8" {...T}>TUNA</text>
    </>
  ),
  packet: (
    <>
      <path d="M30 22l4-5 4 5 4-5 4 5 4-5 4 5 4-5 4 5 4-5 4 5v62H30z" fill="#fde68a" {...S} />
      <path d="M30 30h40" stroke="#1d2340" strokeWidth="1.5" strokeDasharray="3 3" />
      <rect x="35" y="44" width="30" height="22" rx="3" fill="#fff" {...S} />
      <text x="50" y="58.5" fontSize="8" {...T}>SUGAR</text>
      <rect x="42" y="72" width="5" height="5" fill="#fff" stroke="#1d2340" strokeWidth="1.2" />
      <rect x="50" y="74" width="5" height="5" fill="#fff" stroke="#1d2340" strokeWidth="1.2" />
    </>
  ),
  jug: (
    <>
      <path d="M68 36c14-2 16 24 2 28" fill="none" stroke="#1d2340" strokeWidth="8" strokeLinecap="round" />
      <path d="M68 36c14-2 16 24 2 28" fill="none" stroke="#a5f3fc" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M24 20l10 6c-4 8-6 18-6 34v22a8 8 0 0 0 8 8h28a8 8 0 0 0 8-8V60c0-16-2-26-6-34l4-6z" fill="#e0fbff" {...S} />
      <path d="M29 52h42c.3 2.5.5 5 .5 8v22a7 7 0 0 1-7 7H36a7 7 0 0 1-7-7z" fill="#fb923c" />
      <path d="M36 30c-3 6-4 12-4 18" stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none" />
    </>
  ),
  carton: (
    <>
      <path d="M64 40l12-7v50l-12 7z" fill="#93c5fd" {...S} />
      <path d="M64 40L48 18l12-7 16 22z" fill="#bfdbfe" {...S} />
      <rect x="30" y="40" width="34" height="50" fill="#fff" {...S} />
      <path d="M30 40l18-22 16 22z" fill="#dbeafe" {...S} />
      <path d="M44 18l4-8 12 1-0 7" fill="#fff" {...S} />
      <path d="M31 62c6-4 12 4 16 0s10-4 16 0v27H31z" fill="#3b82f6" />
      <text x="47" y="56" fontSize="9" {...T}>MILK</text>
    </>
  ),
  box: (
    <>
      <path d="M66 42l16-12v44l-16 12z" fill="#b97a34" {...S} />
      <path d="M16 42l16-12h50L66 42z" fill="#e8bd7a" {...S} />
      <rect x="16" y="42" width="50" height="44" fill="#d39a52" {...S} />
      <path d="M36 42l16-12h8L44 42z" fill="#f3e2c0" stroke="#1d2340" strokeWidth="1.5" />
      <rect x="36" y="42" width="8" height="16" fill="#f3e2c0" stroke="#1d2340" strokeWidth="1.5" />
      <path d="M24 70l6-6 6 6M30 64v12" stroke="#1d2340" strokeWidth="2" fill="none" />
    </>
  ),
  tube: (
    <>
      <path d="M16 36h50l12 7v14l-12 7H16z" fill="#fff" {...S} />
      <rect x="10" y="34" width="8" height="32" rx="1.5" fill="#e5e7eb" {...S} />
      <path d="M12 38v24M15 38v24" stroke="#1d2340" strokeWidth="1" />
      <path d="M18 44h46v12H18z" fill="#3b82f6" />
      <text x="41" y="53.5" fontSize="8" {...T} fill="#fff">PASTE</text>
      <rect x="78" y="44" width="10" height="12" rx="2" fill="#ef4444" {...S} />
      <path d="M88 48c4 0 6-3 4-6" fill="none" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  tub: (
    <>
      <path d="M22 42h56l-6 42a6 6 0 0 1-6 5H34a6 6 0 0 1-6-5z" fill="#fff7d1" {...S} />
      <rect x="17" y="30" width="66" height="13" rx="4" fill="#facc15" {...S} />
      <rect x="32" y="54" width="36" height="18" rx="3" fill="#fff" {...S} />
      <text x="50" y="66.5" fontSize="8" {...T}>BUTTER</text>
    </>
  ),
  bowl: (
    <>
      <path d="M44 14c-4 4 4 8 0 12M54 12c-4 4 4 8 0 12M64 14c-4 4 4 8 0 12" fill="none" stroke="#9ca3af" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M12 44h76c0 20-17 36-38 36S12 64 12 44z" fill="#60a5fa" {...S} />
      <ellipse cx="50" cy="44" rx="38" ry="7" fill="#f97316" {...S} />
      <rect x="36" y="78" width="28" height="7" rx="3" fill="#3b82f6" {...S} />
      <path d="M24 56c4 8 10 12 16 14" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" opacity=".7" />
    </>
  ),
  desk: (
    <>
      <rect x="10" y="38" width="80" height="9" rx="2" fill="#c08a4b" {...S} />
      <rect x="58" y="47" width="28" height="36" fill="#d9a465" {...S} />
      <path d="M58 64h28" stroke="#1d2340" strokeWidth="2" />
      <rect x="68" y="53" width="8" height="3" rx="1.5" fill="#1d2340" />
      <rect x="68" y="71" width="8" height="3" rx="1.5" fill="#1d2340" />
      <path d="M16 47v36" stroke="#1d2340" strokeWidth="5" strokeLinecap="round" />
      <rect x="20" y="28" width="22" height="10" rx="1" fill="#60a5fa" {...S} />
    </>
  ),
  whiteboard: (
    <>
      <path d="M30 76l-8 16M70 76l8 16" stroke="#1d2340" strokeWidth="4" strokeLinecap="round" />
      <rect x="8" y="16" width="84" height="58" rx="3" fill="#fff" stroke="#94a3b8" strokeWidth="5" />
      <rect x="8" y="16" width="84" height="58" rx="3" fill="none" {...S} />
      <path d="M18 32h30M18 42h44M18 52h22" stroke="#2563eb" strokeWidth="3" strokeLinecap="round" />
      <path d="M62 50l8-12 8 12z" fill="none" stroke="#ef4444" strokeWidth="2.5" />
      <rect x="54" y="72" width="22" height="5" rx="2" fill="#2563eb" {...S} />
    </>
  ),
};

/* palavra → { pt, svg? | e (emoji) } */
export const PICS = {
  bottle: { pt: "garrafa" },
  jar: { pt: "frasco de vidro" },
  can: { pt: "lata (bebidas)" },
  tin: { pt: "lata (comida)" },
  packet: { pt: "pacote / saqueta" },
  jug: { pt: "jarro" },
  carton: { pt: "pacote de cartão" },
  box: { pt: "caixa" },
  tube: { pt: "tubo / bisnaga" },
  tub: { pt: "pote de plástico" },
  bowl: { pt: "tigela" },
  desk: { pt: "secretária" },
  "white board": { pt: "quadro branco", svg: "whiteboard" },
  book: { pt: "livro", e: "📖" },
  pencil: { pt: "lápis", e: "✏️" },
  ruler: { pt: "régua", e: "📏" },
  crayons: { pt: "lápis de cera", e: "🖍️" },
  "school bag": { pt: "mochila", e: "🎒" },
  "lunch box": { pt: "lancheira", e: "🍱" },
  apple: { pt: "maçã", e: "🍎" },
  banana: { pt: "banana", e: "🍌" },
  chair: { pt: "cadeira", e: "🪑" },
  computer: { pt: "computador", e: "💻" },
  keyboard: { pt: "teclado", e: "⌨️" },
  marker: { pt: "marcador", e: "🖊️" },
  slide: { pt: "escorrega", e: "🛝" },
  playground: { pt: "recreio", e: "🛝" },
  library: { pt: "biblioteca", e: "📚" },
  car: { pt: "carro", e: "🚗" },
  bus: { pt: "autocarro", e: "🚌" },
  boy: { pt: "rapaz", e: "👦" },
  girl: { pt: "rapariga", e: "👧" },
  teacher: { pt: "professora", e: "👩‍🏫" },
  doctor: { pt: "médico", e: "🩺" },
  email: { pt: "email", e: "📧" },
  video: { pt: "vídeo", e: "🎬" },
  water: { pt: "água", e: "💧" },
  milk: { pt: "leite", e: "🥛" },
  honey: { pt: "mel", e: "🍯" },
  butter: { pt: "manteiga", e: "🧈" },
  "ice cream": { pt: "gelado", e: "🍨" },
  toothpaste: { pt: "pasta de dentes", e: "🪥" },
  coffee: { pt: "café", e: "☕" },
  soup: { pt: "sopa", e: "🍲" },
  salad: { pt: "salada", e: "🥗" },
  beans: { pt: "feijão", e: "🫘" },
  rice: { pt: "arroz", e: "🍚" },
  bread: { pt: "pão", e: "🍞" },
  money: { pt: "dinheiro", e: "💵" },
  phone: { pt: "telemóvel", e: "📱" },
  pen: { pt: "caneta", e: "🖊️" },
  dog: { pt: "cão", e: "🐕" },
  cat: { pt: "gato", e: "🐈" },
  baby: { pt: "bebé", e: "👶" },
  children: { pt: "crianças", e: "🧒" },
  people: { pt: "pessoas", e: "👥" },
  house: { pt: "casa", e: "🏠" },
  city: { pt: "cidade", e: "🏙️" },
  knife: { pt: "faca", e: "🔪" },
  tooth: { pt: "dente", e: "🦷" },
  teeth: { pt: "dentes", e: "🦷" },
  foot: { pt: "pé", e: "🦶" },
  mouse: { pt: "rato", e: "🐭" },
  fish: { pt: "peixe", e: "🐟" },
  tuna: { pt: "atum", e: "🐟" },
  sugar: { pt: "açúcar", e: "🧂" },
  football: { pt: "futebol", e: "⚽" },
  fire: { pt: "fogo", e: "🔥" },
  hospital: { pt: "hospital", e: "🏥" },
  // Unit 11: comida
  tomatoes: { pt: "tomates", e: "🍅" },
  oranges: { pt: "laranjas", e: "🍊" },
  carrots: { pt: "cenouras", e: "🥕" },
  eggplant: { pt: "beringela", e: "🍆" },
  cereal: { pt: "cereais", e: "🥣" },
  grapes: { pt: "uvas", e: "🍇" },
  chicken: { pt: "frango", e: "🍗" },
  cabbage: { pt: "couve", e: "🥬" },
  eggs: { pt: "ovos", e: "🥚" },
  pie: { pt: "tarte", e: "🥧" },
  "orange juice": { pt: "sumo de laranja", e: "🧃" },
  pizza: { pt: "piza", e: "🍕" },
  melon: { pt: "melão", e: "🍈" },
  cheese: { pt: "queijo", e: "🧀" },
  // Unit 12: roupa
  hat: { pt: "chapéu", e: "🎩" },
  shirt: { pt: "camisa", e: "👔" },
  jeans: { pt: "calças de ganga", e: "👖" },
  trainers: { pt: "ténis", e: "👟" },
  "T-shirt": { pt: "t-shirt", e: "👕" },
  coat: { pt: "casaco comprido", e: "🧥" },
  top: { pt: "blusa / top", e: "👚" },
  dress: { pt: "vestido", e: "👗" },
  scarf: { pt: "cachecol", e: "🧣" },
  gloves: { pt: "luvas", e: "🧤" },
  socks: { pt: "meias", e: "🧦" },
  cap: { pt: "boné", e: "🧢" },
  boots: { pt: "botas", e: "👢" },
  // Unit 14: lugares da cidade
  "train station": { pt: "estação de comboios", e: "🚉" },
  "café": { pt: "café / pastelaria", e: "☕" },
  school: { pt: "escola", e: "🏫" },
  cinema: { pt: "cinema", e: "🎬" },
  "sports centre": { pt: "pavilhão / centro desportivo", e: "🏟️" },
  "post office": { pt: "correios", e: "🏤" },
  bank: { pt: "banco", e: "🏦" },
  factory: { pt: "fábrica", e: "🏭" },
  "bus stop": { pt: "paragem de autocarro", e: "🚏" },
  supermarket: { pt: "supermercado", e: "🛒" },
  castle: { pt: "castelo", e: "🏰" },
};

export const CONTAINERS = ["bottle", "jar", "can", "tin", "packet", "jug", "carton", "box", "tube", "tub", "bowl"];
export const FOOD = ["tomatoes", "oranges", "carrots", "eggplant", "cereal", "grapes", "chicken", "cabbage", "eggs", "pie", "orange juice", "pizza", "melon", "cheese", "honey", "milk", "butter", "ice cream", "soup", "fish", "banana"];
export const CLOTHES = ["hat", "shirt", "jeans", "trainers", "T-shirt", "coat", "top", "dress", "scarf", "gloves", "socks", "cap", "boots"];
export const PLACES = ["train station", "library", "café", "school", "cinema", "sports centre", "post office", "bank", "factory", "bus stop", "supermarket", "castle"];
export const SCHOOL = ["book", "pencil", "ruler", "crayons", "school bag", "lunch box", "desk", "chair", "white board", "marker", "computer", "keyboard", "slide", "library"];

export function Pic({ k, size = 64, className = "" }) {
  const p = PICS[k];
  if (!p) return null;
  const svg = SVGS[p.svg || k];
  return (
    <span className={"pic " + className} style={{ width: size, height: size }} role="img" aria-label={k}>
      {svg ? (
        <svg viewBox="0 0 100 100" width="100%" height="100%">{svg}</svg>
      ) : (
        <span className="emo" style={{ fontSize: size * 0.62 }}>{p.e}</span>
      )}
    </span>
  );
}

/* encontra a primeira palavra do dicionário num texto (multi-palavra primeiro) */
const KEYS = Object.keys(PICS).sort((a, b) => b.length - a.length);
export function findPic(text) {
  const t = " " + text.toLowerCase().replace(/[^a-z ]/g, " ") + " ";
  for (const k of KEYS) {
    // "can" só é a lata quando é um nome ("a can of", "cans"), não o verbo
    if (k === "can" && !/ (a|the) can |cans /.test(t)) continue;
    if (t.includes(" " + k + " ") || t.includes(" " + k + "s ")) return k;
  }
  return null;
}

/* galeria de cartões que viram: imagem → palavra */
export function Gallery({ keys, onSay }) {
  return (
    <div className="gallery">
      {keys.map((k) => (
        <button key={k} className="gcard" onClick={(e) => { e.currentTarget.classList.toggle("flip"); onSay(k); }}>
          <span className="gin">
            <span className="gf"><Pic k={k} size={78} /><small>Toca para ver</small></span>
            <span className="gb"><b>{k}</b><small>{PICS[k].pt}</small></span>
          </span>
        </button>
      ))}
    </div>
  );
}

/* gera perguntas de identificação de figuras */
export function picQuestions(keys, rnd = Math.random) {
  const qs = [];
  const others = (k, n) => {
    const pool = keys.filter((x) => x !== k);
    const out = [];
    while (out.length < n && pool.length) out.push(pool.splice((rnd() * pool.length) | 0, 1)[0]);
    return out;
  };
  const place = (k, wrong) => {
    const o = [...wrong];
    const a = (rnd() * (o.length + 1)) | 0;
    o.splice(a, 0, k);
    return { o, a };
  };
  keys.forEach((k) => {
    // ver a figura → escolher a palavra
    const m1 = place(k, others(k, 3));
    qs.push({ t: "pic", img: k, q: "What is this?", ...m1, e: `${k}: ${PICS[k].pt}.` });
    // ouvir/ler a palavra → escolher a figura
    const m2 = place(k, others(k, 3));
    qs.push({ t: "picpick", say: k, q: `Which one is a "${k}"?`, ...m2, e: `${k}: ${PICS[k].pt}.` });
    // ver a figura → escrever
    qs.push({ t: "type", img: k, q: "Escreve o nome desta figura em inglês:", a: [k, "a " + k, "an " + k], e: `${k}: ${PICS[k].pt}.` });
  });
  return qs;
}
