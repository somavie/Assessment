"use client";

import { useEffect, useRef, useState } from "react";
import { MODULES, EXAM, UNITS, CURRENT_UNIT } from "@/data/modules";
import { loadState, saveState, shuffle, speak, qKey } from "@/lib/utils";
import { Ring, SvgDefs, confetti } from "@/lib/fx";
import Quiz from "./Quiz";
import { Pic, Gallery, findPic } from "./Pictures";
import { Conjugator, TownMap, GridMap } from "./Tools";
import { Speaker, BusLogo, BusPicture, Sun, Moon, Flame, Bolt, Arrow } from "./Icons";

const XP_PER_LEVEL = 150;
const DAY_GOAL = 100;
const byId = (id) => MODULES.find((m) => m.id === id);
const today = () => new Date().toISOString().slice(0, 10);
const isExam = (id) => EXAM.includes(id);
const score = (best, id) => Math.max(best[id] || 0, best[id + ":f"] || 0);

const SECTIONS = [
  { k: "A", t: "Vocabulário", d: "Places in town: onde se faz o quê, nomes compostos, ortografia, True/False, 12 figuras e definições.", ids: ["u14town", "u14pics"] },
  { k: "B", t: "Gramática", d: "Preposições de movimento, be going to, planos do Tom, diálogo Rosie/Sara e past simple (textos e tabelas de irregulares).", ids: ["u14prep", "u14going", "u14plans", "u14past", "u14verbs"] },
  { k: "C", t: "Directions e Reading", d: "Encontrar os correios no mapa A–X e Choosing a conference venue (True/False e discussão).", ids: ["u14dirs", "u14read"] },
];

export default function Game() {
  const [state, setState] = useState({ xp: 0, streak: 0, best: {}, miss: {}, day: null });
  const [view, setView] = useState({ name: "map" });
  const [theme, setTheme] = useState("dark");
  const [toast, setToast] = useState(null);
  const [bump, setBump] = useState(0);
  const [day, setDay] = useState(""); // data de hoje, lida só no browser

  useEffect(() => {
    // lê o progresso guardado só no browser (evita diferença com o HTML do servidor)
    const id = requestAnimationFrame(() => {
      setState(loadState());
      setDay(today());
      const t = localStorage.getItem("eq13-theme");
      if (t) setTheme(t);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const flash = (msg) => {
    setToast({ msg, k: Date.now() });
    setTimeout(() => setToast(null), 2600);
  };

  const update = (fn) =>
    setState((prev) => {
      const next = fn(prev);
      saveState(next);
      return next;
    });

  const go = (v) => {
    setView(v);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleTheme = () => {
    const t = theme === "dark" ? "light" : "dark";
    setTheme(t);
    localStorage.setItem("eq13-theme", t);
  };

  const missList = Object.values(state.miss || {}).map((x) => x.q);

  /* mode: train (10 aleatórias) · ficha (exercícios da ficha por ordem) · exam (simulado) · errors · custom */
  const startQuiz = (id, mode = "train", list) => {
    let questions;
    let title;
    if (mode === "exam") {
      questions = [];
      const unit = id || CURRENT_UNIT;
      const per = Math.ceil(30 / UNITS[unit].length);
      UNITS[unit].forEach((k) => shuffle(byId(k).Q.filter((q) => q.x)).slice(0, per).forEach((q) => questions.push(q)));
      questions = shuffle(questions);
      title = "Simulado da Unit " + unit;
    } else if (mode === "errors") {
      questions = shuffle(missList).slice(0, 15);
      title = "Rever os meus erros";
    } else if (mode === "custom") {
      questions = list.map(({ _retry, ...q }) => q);
      title = "Treino dos erros";
    } else {
      const m = byId(id);
      if (mode === "ficha") {
        questions = m.Q.filter((q) => q.x);
        title = "Ficha Unit " + m.unit + " · " + m.name;
      } else {
        questions = m.gen ? m.gen() : pickQs(m, 10, id === "cont" || id === "u14pics" ? 3 : id === "read" ? 2 : 0);
        title = m.name;
      }
    }
    if (!questions.length) return flash("Ainda não há perguntas aqui.");
    go({ name: "play", id, mode, title, questions, key: Date.now() });
  };

  const level = Math.floor(state.xp / XP_PER_LEVEL) + 1;
  const prevLevel = useRef(null);
  useEffect(() => {
    if (prevLevel.current !== null && level > prevLevel.current && view.name === "play") {
      flash(`🎉 Subiste para o nível ${level}!`);
      confetti(90);
    }
    prevLevel.current = level;
  }, [level, view.name]);

  const lvPct = ((state.xp % XP_PER_LEVEL) / XP_PER_LEVEL) * 100;
  const examPct = Math.round(EXAM.reduce((s, id) => s + Math.min(score(state.best, id), 100), 0) / EXAM.length);
  const doneCount = MODULES.filter((m) => score(state.best, m.id) >= 80).length;
  const dayXp = day && state.day?.d === day ? state.day.xp : 0;
  const nextUp = MODULES.find((m) => score(state.best, m.id) < 80) || MODULES[0];

  return (
    <>
      <div className="aurora" aria-hidden="true"><i /><i /><i /></div>
      <div className="grain" aria-hidden="true" />
      <SvgDefs />

      <header className="top">
        <div className="wrap">
          <button className="brand" onClick={() => go({ name: "map" })} aria-label="Voltar ao início">
            <span className="logo"><BusLogo /></span>
            <span className="name">English Quest</span>
          </button>
          <div className="stats">
            <span className="lvl" title={`Nível ${level} · ${Math.round(lvPct)}% para o próximo`}>
              <Ring size={40} stroke={4} pct={lvPct} color="url(#g-cool)" />
              {level}
            </span>
            <span className={"pill" + (bump ? " bump" : "")} key={"xp" + bump}>
              <Bolt /> <b>{state.xp}</b> <span className="lbl">XP</span>
            </span>
            <span className={"pill fire" + (state.streak >= 3 ? " hot" : "")} title="Respostas certas seguidas">
              <Flame /> <b>{state.streak}</b> <span className="lbl">seguidas</span>
            </span>
            <button className="icon-btn" onClick={toggleTheme} aria-label="Mudar tema">
              {theme === "dark" ? <Sun /> : <Moon />}
            </button>
          </div>
        </div>
      </header>

      {view.name === "map" && (
        <>
          <section className="hero">
            <div className="wrap">
              <div>
                <span className="eyebrow"><span className="dot" /> Inglês · Units 11 a 14 · Assessment Prep</span>
                <h1>
                  Aprende inglês<br />
                  <span className="grad-text">e passa nos exames.</span>
                </h1>
                <p>
                  Cada paragem tem uma lição curta com áudio, um treino com ajudas e, nas do exame,
                  a <b>Ficha</b> da Unit 11, 12, 13 ou 14: os mesmos exercícios das tuas fichas, pela mesma ordem. Quando
                  erras, a pergunta volta no fim da ronda e fica guardada para reveres.
                </p>
                <div className="cta-row">
                  <button className="big" onClick={() => go({ name: "learn", id: nextUp.id })}>
                    Continuar: {nextUp.name} <Arrow />
                  </button>
                  <button className="ghost" onClick={() => startQuiz(CURRENT_UNIT, "exam")}>Simulado Unit {CURRENT_UNIT}</button>
                  {missList.length > 0 && (
                    <button className="ghost warn" onClick={() => startQuiz(null, "errors")}>
                      🔁 Rever os meus erros ({missList.length})
                    </button>
                  )}
                </div>
                <div className="kpis">
                  <div className="kpi"><b><Count to={doneCount} />/{MODULES.length}</b><span>módulos dominados</span></div>
                  <div className="kpi"><b><Count to={state.xp} /></b><span>XP · nível {level}</span></div>
                  <div className="kpi goal">
                    <span className="gring">
                      <Ring size={46} stroke={5} pct={(dayXp / DAY_GOAL) * 100} color={dayXp >= DAY_GOAL ? "url(#g-ok)" : "url(#g-hot)"} />
                    </span>
                    <div><b>{Math.min(dayXp, DAY_GOAL)}/{DAY_GOAL}</b><span>meta de hoje</span></div>
                  </div>
                </div>
              </div>
              <div className="stage">
                <div className="ring-big">
                  <Ring size={400} stroke={18} pct={examPct} />
                  <div className="pct">
                    <b><Count to={examPct} />%</b>
                    <span>pronto para o exame</span>
                  </div>
                </div>
                <div className="road"><div className="bus"><BusPicture /></div></div>
              </div>
            </div>
          </section>

          <section className="wrap examinfo">
            <h2>Como é o Exame {CURRENT_UNIT}</h2>
            <div className="secgrid">
              {SECTIONS.map((s) => {
                const p = Math.round(s.ids.reduce((a, id) => a + Math.min(score(state.best, id), 100), 0) / s.ids.length);
                return (
                  <div className="seccard" key={s.k}>
                    <span className="sk">{s.k}</span>
                    <div>
                      <h3>Section {s.k} · {s.t}</h3>
                      <p>{s.d}</p>
                      <div className="mini"><i style={{ width: p + "%" }} /></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <RouteMap best={state.best} onLearn={(id) => go({ name: "learn", id })} onPlay={startQuiz} />
          <footer>Feito para aprender inglês · o progresso fica guardado neste dispositivo</footer>
        </>
      )}

      {view.name === "learn" && (
        <Lesson
          key={view.id}
          module={byId(view.id)}
          onBack={() => go({ name: "map" })}
          onPlay={(mode) => startQuiz(view.id, mode)}
        />
      )}

      {view.name === "play" && (
        <Quiz
          key={view.key}
          title={view.title}
          mode={view.mode}
          questions={view.questions}
          onBack={() => go({ name: "map" })}
          onAgain={() => (view.mode === "custom" ? startQuiz(view.id, "custom", view.questions) : startQuiz(view.id, view.mode))}
          onPractice={(list) => startQuiz(view.id, "custom", list)}
          onLearn={(id) => go({ name: "learn", id })}
          onAnswer={(right, xp, q) => {
            if (right) setBump((b) => b + 1);
            update((s) => {
              const miss = { ...(s.miss || {}) };
              const k = qKey(q);
              if (q.t !== "write") {
                if (right) delete miss[k];
                else {
                  const { _retry, ...clean } = q;
                  miss[k] = { q: clean, n: (miss[k]?.n || 0) + 1 };
                }
              }
              const d = today();
              const day = { d, xp: (s.day?.d === d ? s.day.xp : 0) + xp };
              const before = s.day?.d === d ? s.day.xp : 0;
              if (before < DAY_GOAL && day.xp >= DAY_GOAL) setTimeout(() => flash("🎯 Meta de hoje cumprida!"), 400);
              return { ...s, xp: s.xp + xp, streak: right ? s.streak + 1 : 0, miss, day };
            });
          }}
          onFinish={(pct) => {
            if (!["train", "ficha"].includes(view.mode)) return;
            const key = view.mode === "ficha" ? view.id + ":f" : view.id;
            update((s) => ({ ...s, best: { ...s.best, [key]: Math.max(s.best[key] || 0, pct) } }));
          }}
        />
      )}

      {toast && <div className="toast" key={toast.k}>{toast.msg}</div>}
    </>
  );
}

/* escolhe n perguntas, com pelo menos `pics` de figuras quando o módulo as tem */
const isPic = (q) => q.img || q.t === "pic" || q.t === "picpick";
function pickQs(m, n, pics) {
  const withPic = shuffle(m.Q.filter(isPic)).slice(0, pics);
  const rest = shuffle(m.Q.filter((q) => !withPic.includes(q))).slice(0, n - withPic.length);
  return shuffle([...withPic, ...rest]);
}

/* número que conta até ao valor */
function Count({ to }) {
  const [n, setN] = useState(0);
  const from = useRef(0);
  useEffect(() => {
    const start = from.current;
    const t0 = performance.now();
    let id;
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / 900);
      const e = 1 - Math.pow(1 - p, 3);
      setN(Math.round(start + (to - start) * e));
      if (p < 1) id = requestAnimationFrame(tick);
      else from.current = to;
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [to]);
  return n;
}

/* o primeiro grupo de cada unidade mostra o botão do simulado */
function firstOfUnit(g) {
  const first = MODULES.find((m) => m.g === g);
  if (!first?.unit) return null;
  const firstGroup = MODULES.find((m) => m.unit === first.unit).g;
  return firstGroup === g ? first.unit : null;
}

function RouteMap({ best, onLearn, onPlay }) {
  const [filter, setFilter] = useState("all");
  const groups = [...new Set(MODULES.map((m) => m.g))];
  const show = (m) => {
    const b = score(best, m.id);
    if (filter === "todo") return b < 80;
    if (filter === "done") return b >= 80;
    return true;
  };

  const tilt = (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", x * 100 + "%");
    el.style.setProperty("--my", y * 100 + "%");
    el.style.transform = `perspective(800px) rotateX(${(0.5 - y) * 5}deg) rotateY(${(x - 0.5) * 6}deg) translateY(-4px)`;
  };
  const untilt = (e) => (e.currentTarget.style.transform = "");

  return (
    <main className="wrap route" id="rota">
      <div className="sec-h">
        <h2>Paragens do percurso</h2>
        <div className="filters" role="tablist">
          {[["all", "Todos"], ["todo", "Por fazer"], ["done", "Dominados"]].map(([k, l]) => (
            <button key={k} className={filter === k ? "on" : ""} onClick={() => setFilter(k)}>{l}</button>
          ))}
        </div>
      </div>
      {groups.map((g) => {
        const list = MODULES.filter((m) => m.g === g && show(m));
        if (!list.length) return null;
        return (
          <div key={g + filter}>
            <div className="grp">
              {g}
              {firstOfUnit(g) && (
                <button className="simb" onClick={() => onPlay(firstOfUnit(g), "exam")}>Simulado Unit {firstOfUnit(g)}</button>
              )}
            </div>
            <div className="stops">
              {list.map((m, idx) => {
                const b = score(best, m.id);
                const n = MODULES.indexOf(m) + 1;
                const done = b >= 80;
                const fichaN = m.Q.filter((q) => q.x).length;
                return (
                  <div
                    key={m.id}
                    className={"stop" + (done ? " done" : "") + (isExam(m.id) ? " exam" : "")}
                    style={{ animationDelay: idx * 60 + "ms" }}
                    onMouseMove={tilt}
                    onMouseLeave={untilt}
                  >
                    <span className="badge">{done ? "✓ Dominado" : b > 0 ? `${b}%` : "Novo"}</span>
                    <div className="head">
                      <span className="num">
                        <Ring size={54} stroke={5} pct={b} color={done ? "url(#g-ok)" : "url(#g-hot)"} />
                        {n}
                      </span>
                      <h3>{m.name}</h3>
                    </div>
                    <p>{m.sub}</p>
                    <div className="acts">
                      <button className="b1" onClick={() => onLearn(m.id)}>Aprender</button>
                      <button className="b2" onClick={() => onPlay(m.id, "train")}>Treinar</button>
                    </div>
                    {fichaN > 0 && (
                      <button className="b3" onClick={() => onPlay(m.id, "ficha")}>
                        📝 Ficha Unit {m.unit} · {fichaN} exercícios{best[m.id + ":f"] ? ` · ${best[m.id + ":f"]}%` : ""}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </main>
  );
}

function Lesson({ module: m, onBack, onPlay }) {
  const [tab, setTab] = useState(0);
  const [seen, setSeen] = useState(() => new Set([0]));
  const [open, setOpen] = useState({});
  const [talking, setTalking] = useState(null);
  const l = m.L[tab];
  const fichaN = m.Q.filter((q) => q.x).length;

  const pick = (k) => {
    setTab(k);
    setSeen((s) => new Set(s).add(k));
  };

  const say = (text, id) => {
    speak(text);
    setTalking(id);
    setTimeout(() => setTalking((t) => (t === id ? null : t)), 1600);
  };

  return (
    <section className="wrap panel">
      <button className="back" onClick={onBack}>← Voltar ao percurso</button>
      <div className="lesson-h">
        <span className="num">
          <Ring size={54} stroke={5} pct={(seen.size / m.L.length) * 100} color="url(#g-cool)" />
          {MODULES.indexOf(m) + 1}
        </span>
        <div>
          <h2>{m.name}</h2>
          <p>{m.sub}</p>
        </div>
      </div>

      {m.tool === "conj" && <Conjugator />}

      {m.P && (
        <>
          <button className="listen" onClick={() => speak(m.P)}>
            <Speaker /> Ouvir o {m.id === "listen" || m.audio ? "diálogo" : "texto"} completo
          </button>
          <button className="listen" onClick={() => speak(m.P, 0.65)}>🐢 Devagar</button>
          <button className="listen ghosty" onClick={() => window.speechSynthesis?.cancel()}>■ Parar</button>
          <div className="passage">
            {m.P.split(/(?<=[.?!])\s+/).map((s, k) => (
              <span key={k} onClick={() => speak(s)} title="Clica para ouvir esta frase">{s} </span>
            ))}
          </div>
        </>
      )}

      <div className="tabs">
        {m.L.map((x, k) => (
          <button key={x.h} className={(k === tab ? "on " : "") + (seen.has(k) ? "seen" : "")} onClick={() => pick(k)}>
            {seen.has(k) && k !== tab ? "✓ " : ""}
            {x.h}
          </button>
        ))}
      </div>

      <div className="lesson" key={tab}>
        <h3>{l.h}</h3>
        {/* conteúdo estático das lições (HTML escrito por nós) */}
        <div className="lp" dangerouslySetInnerHTML={{ __html: l.p }} />
        {l.map && (l.map === "grid" ? <GridMap routes /> : <TownMap />)}
        {l.gal && (
          <>
            <h4 className="gal-h">🖼️ Identifica as figuras <span>toca em cada cartão</span></h4>
            <Gallery keys={l.gal} onSay={(k) => speak(k)} />
          </>
        )}
        {l.ex && (
          <div className="exs">
            {l.ex.map(([en, pt]) => {
              const id = tab + en;
              const pk = findPic(en);
              return (
                <div className={"ex" + (open[id] ? " open" : "")} key={en} onClick={() => setOpen((o) => ({ ...o, [id]: !o[id] }))}>
                  <button
                    className={"say" + (talking === id ? " on" : "")}
                    aria-label="Ouvir"
                    onClick={(e) => {
                      e.stopPropagation();
                      say(en, id);
                    }}
                  >
                    <Speaker />
                  </button>
                  {pk && <Pic k={pk} size={46} className="sm" />}
                  <div className="txt">
                    <span className="en">{en}</span>
                    <span className="pt">{pt}</span>
                    <span className="hint">Toca para ver a tradução</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
        {l.t && <div className="tip">💡 <span>{l.t}</span></div>}
      </div>

      <div className="nav-row">
        <button className="back" disabled={tab === 0} onClick={() => pick(tab - 1)} style={{ opacity: tab === 0 ? 0.4 : 1 }}>
          ← Anterior
        </button>
        {tab < m.L.length - 1 ? (
          <button className="go" onClick={() => pick(tab + 1)}>Próximo <Arrow /></button>
        ) : (
          <span className="btns">
            {fichaN > 0 && <button className="back" style={{ margin: 0, minHeight: 50 }} onClick={() => onPlay("ficha")}>📝 Ficha Unit {m.unit}</button>}
            <button className="go" onClick={() => onPlay("train")}>Treinar agora <Arrow /></button>
          </span>
        )}
      </div>
    </section>
  );
}
