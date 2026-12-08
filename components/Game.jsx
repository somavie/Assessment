"use client";

import { useEffect, useState } from "react";
import { MODULES, EXAM } from "@/data/modules";
import { loadState, saveState, shuffle, speak } from "@/lib/utils";
import Quiz from "./Quiz";
import { Speaker, BusLogo, BusPicture } from "./Icons";

export default function Game() {
  const [state, setState] = useState({ xp: 0, streak: 0, best: {} });
  const [view, setView] = useState({ name: "map" });

  useEffect(() => {
    // lê o progresso guardado só no browser (evita diferença com o HTML do servidor)
    const id = requestAnimationFrame(() => setState(loadState()));
    return () => cancelAnimationFrame(id);
  }, []);

  const update = (fn) =>
    setState((prev) => {
      const next = fn(prev);
      saveState(next);
      return next;
    });

  const go = (v) => {
    setView(v);
    window.scrollTo(0, 0);
  };

  const startQuiz = (id) => {
    let questions;
    let title;
    if (id === "exam") {
      questions = [];
      EXAM.forEach((k) => {
        const m = MODULES.find((x) => x.id === k);
        shuffle(m.Q)
          .slice(0, 5)
          .forEach((q) => questions.push({ ...q, m: k }));
      });
      questions = shuffle(questions);
      title = "Simulado do Exame 13";
    } else {
      const m = MODULES.find((x) => x.id === id);
      questions = shuffle(m.Q)
        .slice(0, 10)
        .map((q) => ({ ...q, m: id }));
      title = m.name;
    }
    go({ name: "play", id, title, questions, key: Date.now() });
  };

  const level = Math.floor(state.xp / 150) + 1;
  const total = Math.round(
    MODULES.reduce((s, m) => s + Math.min(state.best[m.id] || 0, 100), 0) /
      MODULES.length
  );

  return (
    <>
      <header className="top">
        <div className="wrap">
          <button className="brand" onClick={() => go({ name: "map" })} aria-label="Voltar ao mapa">
            <BusLogo /> English Quest
          </button>
          <div className="stats">
            <span className="pill">Nível <b>{level}</b></span>
            <span className="pill"><b>{state.xp}</b> XP</span>
            <span className="pill">Sequência <b>{state.streak}</b></span>
          </div>
        </div>
      </header>

      {view.name === "map" && (
        <>
          <section className="hero">
            <div className="wrap">
              <div>
                <h1>Rumo ao Exame 13</h1>
                <p>
                  Cada paragem do autocarro é um módulo. Primeiro as bases para falar e
                  escrever bem, depois tudo o que sai na prova. Lê a lição, ouve a
                  pronúncia e joga para ganhar XP.
                </p>
                <div className="bar"><i style={{ width: total + "%" }} /></div>
                <small>{total}% do percurso concluído</small>
                <button className="big" onClick={() => startQuiz("exam")}>
                  Fazer o simulado do Exame 13
                </button>
              </div>
              <div className="bus"><BusPicture /></div>
            </div>
          </section>
          <RouteMap best={state.best} onLearn={(id) => go({ name: "learn", id })} onPlay={startQuiz} />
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
          onAnswer={(right) =>
            update((s) => ({
              ...s,
              xp: s.xp + (right ? 10 : 0),
              streak: right ? s.streak + 1 : 0,
            }))
          }
          onFinish={(pct) =>
            update((s) => ({
              ...s,
              best: { ...s.best, [view.id]: Math.max(s.best[view.id] || 0, pct) },
            }))
          }
        />
      )}
    </>
  );
}

function RouteMap({ best, onLearn, onPlay }) {
  const groups = [...new Set(MODULES.map((m) => m.g))];
  return (
    <main className="wrap route">
      <h2>Paragens do percurso</h2>
      {groups.map((g) => (
        <div key={g}>
          <div className="grp">{g}</div>
          <div className="stops">
            {MODULES.filter((m) => m.g === g).map((m) => {
              const b = best[m.id] || 0;
              const n = MODULES.indexOf(m) + 1;
              return (
                <div key={m.id} className={"stop" + (b >= 80 ? " done" : "")}>
                  <div className="n">
                    <span className="num">{n}</span>
                    <h3>{m.name}</h3>
                  </div>
                  <p>{m.sub}</p>
                  <div className="mini"><i style={{ width: b + "%" }} /></div>
                  <p>Melhor resultado: {b}%</p>
                  <div className="acts">
                    <button className="b1" onClick={() => onLearn(m.id)}>Aprender</button>
                    <button className="b2" onClick={() => onPlay(m.id)}>Jogar</button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </main>
  );
}

function Lesson({ module: m, onBack, onPlay }) {
  return (
    <section className="wrap panel">
      <button className="back" onClick={onBack}>← Voltar ao percurso</button>
      <h2>{m.name}</h2>
      {m.P && (
        <>
          <button className="listen" onClick={() => speak(m.P)}>
            <Speaker /> Ouvir o texto completo
          </button>
          <div className="passage">{m.P}</div>
        </>
      )}
      {m.L.map((l) => (
        <div className="lesson" key={l.h}>
          <h3>{l.h}</h3>
          {/* conteúdo estático das lições (HTML escrito por nós) */}
          <div dangerouslySetInnerHTML={{ __html: l.p }} />
          {(l.ex || []).map(([en, pt]) => (
            <div className="ex" key={en}>
              <button className="say" aria-label="Ouvir" onClick={() => speak(en)}>
                <Speaker />
              </button>
              <div>
                {en}
                <em>{pt}</em>
              </div>
            </div>
          ))}
          {l.t && <div className="tip">{l.t}</div>}
        </div>
      ))}
      <button className="go" onClick={onPlay}>Jogar este módulo</button>
    </section>
  );
}
