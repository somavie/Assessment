"use client";

import { useEffect, useRef, useState } from "react";
import { MODULES, EXAM } from "@/data/modules";
import { loadState, saveState, shuffle, speak } from "@/lib/utils";
import { Ring, SvgDefs, confetti } from "@/lib/fx";
import Quiz from "./Quiz";
import { Pic, Gallery, findPic } from "./Pictures";
import { Speaker, BusLogo, BusPicture, Sun, Moon, Flame, Bolt, Arrow } from "./Icons";

const XP_PER_LEVEL = 150;

export default function Game() {
  const [state, setState] = useState({ xp: 0, streak: 0, best: {} });
  const [view, setView] = useState({ name: "map" });
  const [theme, setTheme] = useState("dark");
  const [toast, setToast] = useState(null);
  const [bump, setBump] = useState(0);

  useEffect(() => {
    // lê o progresso guardado só no browser (evita diferença com o HTML do servidor)
    const id = requestAnimationFrame(() => {
      setState(loadState());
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

  const startQuiz = (id) => {
    let questions;
    let title;
    if (id === "exam") {
      questions = [];
      EXAM.forEach((k) => {
        const m = MODULES.find((x) => x.id === k);
        // no simulado, os recipientes vêm sobretudo com figuras
        pickQs(m, 5, k === "cont" ? 3 : 2).forEach((q) => questions.push({ ...q, m: k }));
      });
      questions = shuffle(questions);
      title = "Simulado do Exame 13";
    } else {
      const m = MODULES.find((x) => x.id === id);
      questions = pickQs(m, 10, 5).map((q) => ({ ...q, m: id }));
      title = m.name;
    }
    go({ name: "play", id, title, questions, key: Date.now() });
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
  const total = Math.round(
    MODULES.reduce((s, m) => s + Math.min(state.best[m.id] || 0, 100), 0) / MODULES.length
  );
  const doneCount = MODULES.filter((m) => (state.best[m.id] || 0) >= 80).length;

  return (
    <>
      <div className="aurora" aria-hidden="true"><i /><i /><i /></div>
      <div className="grain" aria-hidden="true" />
      <SvgDefs />

      <header className="top">
        <div className="wrap">
          <button className="brand" onClick={() => go({ name: "map" })} aria-label="Voltar ao mapa">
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
            <span className={"pill fire" + (state.streak >= 3 ? " hot" : "")}>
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
                <span className="eyebrow"><span className="dot" /> Unit 13 · Preparação para o exame</span>
                <h1>
                  Domina o inglês,<br />
                  <span className="grad-text">paragem a paragem.</span>
                </h1>
                <p>
                  Cada paragem do autocarro é um módulo. Primeiro as bases para falar e escrever
                  bem, depois tudo o que sai na prova. Lê a lição, ouve a pronúncia e joga para
                  ganhar XP.
                </p>
                <div className="cta-row">
                  <button className="big" onClick={() => startQuiz("exam")}>
                    Fazer o simulado <Arrow />
                  </button>
                  <button
                    className="ghost"
                    onClick={() => document.getElementById("rota")?.scrollIntoView({ behavior: "smooth" })}
                  >
                    Ver o percurso
                  </button>
                </div>
                <div className="kpis">
                  <div className="kpi"><b><Count to={doneCount} />/{MODULES.length}</b><span>módulos dominados</span></div>
                  <div className="kpi"><b><Count to={state.xp} /></b><span>XP ganho</span></div>
                  <div className="kpi"><b>{level}</b><span>nível atual</span></div>
                </div>
              </div>
              <div className="stage">
                <div className="ring-big">
                  <Ring size={400} stroke={18} pct={total} />
                  <div className="pct">
                    <b><Count to={total} />%</b>
                    <span>do percurso</span>
                  </div>
                </div>
                <div className="road"><div className="bus"><BusPicture /></div></div>
              </div>
            </div>
          </section>
          <RouteMap best={state.best} onLearn={(id) => go({ name: "learn", id })} onPlay={startQuiz} />
          <footer>Feito para estudar · progresso guardado neste dispositivo</footer>
        </>
      )}

      {view.name === "learn" && (
        <Lesson
          module={MODULES.find((m) => m.id === view.id)}
          onBack={() => go({ name: "map" })}
          onPlay={() => startQuiz(view.id)}
        />
      )}

      {view.name === "play" && (
        <Quiz
          key={view.key}
          title={view.title}
          questions={view.questions}
          onBack={() => go({ name: "map" })}
          onAgain={() => startQuiz(view.id)}
          onAnswer={(right, bonus) => {
            if (right) setBump((b) => b + 1);
            update((s) => ({
              ...s,
              xp: s.xp + (right ? 10 + bonus : 0),
              streak: right ? s.streak + 1 : 0,
            }));
          }}
          onFinish={(pct) =>
            update((s) => ({
              ...s,
              best: { ...s.best, [view.id]: Math.max(s.best[view.id] || 0, pct) },
            }))
          }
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
      const v = Math.round(start + (to - start) * e);
      setN(v);
      if (p < 1) id = requestAnimationFrame(tick);
      else from.current = to;
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [to]);
  return n;
}

function RouteMap({ best, onLearn, onPlay }) {
  const [filter, setFilter] = useState("all");
  const groups = [...new Set(MODULES.map((m) => m.g))];
  const show = (m) => {
    const b = best[m.id] || 0;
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
    el.style.transform = `perspective(800px) rotateX(${(0.5 - y) * 6}deg) rotateY(${(x - 0.5) * 8}deg) translateY(-4px)`;
  };
  const untilt = (e) => (e.currentTarget.style.transform = "");

  return (
    <main className="wrap route" id="rota">
      <div className="sec-h">
        <h2>Paragens do percurso</h2>
        <div className="filters" role="tablist">
          {[
            ["all", "Todos"],
            ["todo", "Por fazer"],
            ["done", "Dominados"],
          ].map(([k, l]) => (
            <button key={k} className={filter === k ? "on" : ""} onClick={() => setFilter(k)}>
              {l}
            </button>
          ))}
        </div>
      </div>
      {groups.map((g) => {
        const list = MODULES.filter((m) => m.g === g && show(m));
        if (!list.length) return null;
        return (
          <div key={g + filter}>
            <div className="grp">{g}</div>
            <div className="stops">
              {list.map((m, idx) => {
                const b = best[m.id] || 0;
                const n = MODULES.indexOf(m) + 1;
                const done = b >= 80;
                return (
                  <div
                    key={m.id}
                    className={"stop" + (done ? " done" : "")}
                    style={{ animationDelay: idx * 70 + "ms" }}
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
                      <button className="b2" onClick={() => onPlay(m.id)}>Jogar</button>
                    </div>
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

      {m.P && (
        <>
          <button className="listen" onClick={() => speak(m.P)}>
            <Speaker /> Ouvir o texto completo
          </button>
          <button className="listen" onClick={() => speak(m.P, 0.65)}>Devagar</button>
          <div className="passage">
            {m.P.split(/(?<=[.?!])\s+/).map((s, k) => (
              <span key={k} onClick={() => speak(s)} title="Clica para ouvir esta frase">
                {s}{" "}
              </span>
            ))}
          </div>
        </>
      )}

      <div className="tabs">
        {m.L.map((x, k) => (
          <button
            key={x.h}
            className={(k === tab ? "on " : "") + (seen.has(k) ? "seen" : "")}
            onClick={() => pick(k)}
          >
            {seen.has(k) && k !== tab ? "✓ " : ""}
            {x.h}
          </button>
        ))}
      </div>

      <div className="lesson" key={tab}>
        <h3>{l.h}</h3>
        {/* conteúdo estático das lições (HTML escrito por nós) */}
        <div dangerouslySetInnerHTML={{ __html: l.p }} />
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
                <div
                  className={"ex" + (open[id] ? " open" : "")}
                  key={en}
                  onClick={() => setOpen((o) => ({ ...o, [id]: !o[id] }))}
                >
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
          <button className="go" onClick={onPlay}>Jogar este módulo <Arrow /></button>
        )}
      </div>
    </section>
  );
}
