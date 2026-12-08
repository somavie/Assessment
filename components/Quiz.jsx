"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { correctText, norm, shuffle, speak } from "@/lib/utils";
import { Ring, blip, confetti } from "@/lib/fx";
import { Speaker, Arrow } from "./Icons";
import { Pic, PICS } from "./Pictures";

export default function Quiz({ title, questions, onBack, onAgain, onAnswer, onFinish }) {
  const [i, setI] = useState(0);
  const [ok, setOk] = useState(0);
  const [combo, setCombo] = useState(0);
  const [wrong, setWrong] = useState([]);
  const [result, setResult] = useState(null); // null | {right, picked}
  const [finished, setFinished] = useState(false);
  const [float, setFloat] = useState(null);

  const q = questions[i];

  const answer = (right, picked) => {
    if (result) return;
    setResult({ right, picked });
    blip(right);
    if (right) {
      const c = combo + 1;
      const bonus = c >= 3 ? 5 : 0;
      setCombo(c);
      setOk((n) => n + 1);
      setFloat({ k: Date.now(), txt: `+${10 + bonus} XP` });
      onAnswer(true, bonus);
    } else {
      setCombo(0);
      setWrong((w) => [...w, q]);
      onAnswer(false, 0);
    }
    const good = correctText(q);
    if (q.t === "type" || q.t === "order") speak(good);
  };

  const next = () => {
    if (i + 1 < questions.length) {
      setI(i + 1);
      setResult(null);
    } else {
      const pct = Math.round((ok / questions.length) * 100);
      onFinish(pct);
      setFinished(true);
      if (pct >= 70) setTimeout(() => confetti(pct >= 90 ? 200 : 110), 200);
    }
  };

  // Enter avança depois de responder
  useEffect(() => {
    if (!result) return;
    const h = (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        next();
      }
    };
    const t = setTimeout(() => window.addEventListener("keydown", h), 50);
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", h);
    };
  });

  if (finished) {
    const pct = Math.round((ok / questions.length) * 100);
    const stars = pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 40 ? 1 : 0;
    const msg =
      pct >= 90
        ? "Excelente! Estás pronto para esta parte."
        : pct >= 70
        ? "Muito bem. Revê os erros e volta a jogar."
        : "Volta à lição, revê as regras e tenta outra vez.";
    return (
      <section className="wrap panel">
        <div className="game end">
          <p className="gtop" style={{ justifyContent: "center" }}>{title}</p>
          <div className="stars">
            {[0, 1, 2].map((k) => (
              <span key={k} className={k < stars ? "on" : ""} style={{ animationDelay: 300 + k * 200 + "ms" }}>
                ⭐
              </span>
            ))}
          </div>
          <div className="ringwrap">
            <Ring size={200} stroke={14} pct={pct} color={pct >= 70 ? "url(#g-ok)" : "url(#g-hot)"} />
            <div className="score">{pct}%</div>
          </div>
          <p className="msg"><b style={{ color: "var(--ink)" }}>{ok} certas em {questions.length}.</b> {msg}</p>
          {wrong.length > 0 && (
            <div className="review">
              <h4>Para rever</h4>
              {wrong.map((w, k) => (
                <div className="it" key={k}>
                  {(w.img || w.t === "picpick") && <Pic k={w.img || w.say} size={40} className="sm" />}
                  {w.q} → <b>{correctText(w)}</b>
                </div>
              ))}
            </div>
          )}
          <div className="end-acts">
            <button className="go" onClick={onAgain}>Jogar de novo</button>
            <button className="back" onClick={onBack} style={{ margin: 0, minHeight: 50 }}>
              Voltar ao percurso
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="wrap panel">
      <button className="back" onClick={onBack}>← Sair</button>
      <div className="game">
        <div className="gtop">
          <span>{title}</span>
          {combo >= 2 && <span className="combo" key={combo}>🔥 Combo x{combo}{combo >= 3 ? " · +5 bónus" : ""}</span>}
          <span>{i + 1} / {questions.length}</span>
        </div>
        <div className="gbar"><i style={{ width: ((i + (result ? 1 : 0)) / questions.length) * 100 + "%" }} /></div>
        {float && <span className="xp-float" key={float.k}>{float.txt}</span>}

        <div className="qwrap" key={i}>
          {["mc", "listen", "pic", "picpick"].includes(q.t) && (
            <Choice q={q} result={result} onPick={(k) => answer(k === q.a, k)} />
          )}
          {q.t === "type" && <TypeIn q={q} result={result} onCheck={answer} />}
          {q.t === "order" && <Order q={q} result={result} onCheck={answer} />}
        </div>

        {result && (
          <>
            <div className={"fb " + (result.right ? "ok" : "no")}>
              <span className="ic">{result.right ? "✓" : "✕"}</span>
              <div>
                {result.right ? "Certo!" : "Ainda não. Resposta: " + correctText(q)}
                <span>{q.e}</span>
              </div>
            </div>
            <div className="actions">
              <span className="kbd">Prime <kbd>Enter</kbd></span>
              <button className="go" onClick={next}>
                {i + 1 < questions.length ? "Continuar" : "Ver resultado"} <Arrow />
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

function Choice({ q, result, onPick }) {
  useEffect(() => {
    if (q.t === "listen" || q.t === "picpick") {
      const t = setTimeout(() => speak(q.say), 300);
      return () => clearTimeout(t);
    }
  }, [q]);

  // escolher a figura certa
  if (q.t === "picpick") {
    return (
      <>
        <button className="listen" onClick={() => speak(q.say)}><Speaker /> Ouvir</button>
        <p className="q">{q.q}</p>
        <div className="picopts">
          {q.o.map((o, k) => {
            let cls = "picopt";
            if (result && k === q.a) cls += " ok";
            else if (result && k === result.picked) cls += " no";
            else if (result) cls += " dim";
            return (
              <button key={k} className={cls} onClick={() => onPick(k)} disabled={!!result} aria-label={"Opção " + (k + 1)}>
                <span className="k">{k + 1}</span>
                <Pic k={o} size={96} />
                <small>{result ? o : " "}</small>
              </button>
            );
          })}
        </div>
        <ShortcutHint n={q.o.length} result={result} onPick={onPick} />
      </>
    );
  }

  const optPics = q.t !== "pic" && q.o.every((o) => PICS[o]);
  return (
    <>
      {q.img && <QImg k={q.img} />}

      {q.t === "listen" && (
        <div>
          <button className="listen" onClick={() => speak(q.say)}><Speaker /> Ouvir</button>
          <button className="listen" onClick={() => speak(q.say, 0.65)}>🐢 Devagar</button>
        </div>
      )}
      <p className="q">{q.q}</p>
      <div className={"opts" + (optPics ? " withpics" : "")}>
        {q.o.map((o, k) => {
          let cls = "opt";
          if (result && k === q.a) cls += " ok";
          else if (result && k === result.picked) cls += " no";
          else if (result) cls += " dim";
          return (
            <button key={k} className={cls} onClick={() => onPick(k)} disabled={!!result}>
              <span className="k">{k + 1}</span>
              {optPics && <Pic k={o} size={40} className="sm" />}
              {o}
            </button>
          );
        })}
      </div>
      <ShortcutHint n={q.o.length} result={result} onPick={onPick} />
    </>
  );
}

/* atalhos 1–4 + dica */
function ShortcutHint({ n, result, onPick }) {
  useEffect(() => {
    if (result) return;
    const h = (e) => {
      const k = parseInt(e.key, 10);
      if (k >= 1 && k <= n) onPick(k - 1);
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [n, result, onPick]);
  if (result) return null;
  return <p className="kbd" style={{ marginTop: 14 }}>Dica: usa as teclas <kbd>1</kbd>–<kbd>{n}</kbd></p>;
}

/* figura grande da pergunta (sem som, para não revelar a resposta) */
function QImg({ k }) {
  return (
    <div className="qimg">
      <Pic k={k} size={150} />
    </div>
  );
}

function TypeIn({ q, result, onCheck }) {
  const [v, setV] = useState("");
  const ref = useRef(null);
  useEffect(() => ref.current?.focus(), []);
  const submit = (e) => {
    e.preventDefault();
    if (result || !norm(v)) return;
    const val = norm(v).replace(/\.$/, "");
    onCheck(q.a.some((a) => norm(a).replace(/\.$/, "") === val));
  };
  return (
    <>
      {q.img && <QImg k={q.img} />}
      <p className="q">{q.q}</p>
      <form onSubmit={submit} style={{ marginTop: 18 }}>
        <input
          ref={ref}
          className={"inp" + (result ? (result.right ? " ok" : " no") : "")}
          value={v}
          onChange={(e) => setV(e.target.value)}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          placeholder="Escreve aqui e prime Enter"
          disabled={!!result}
        />
        {!result && (
          <div className="actions">
            <span className="kbd">Prime <kbd>Enter</kbd></span>
            <button className="go" type="submit" disabled={!norm(v)}>Verificar</button>
          </div>
        )}
      </form>
    </>
  );
}

function Order({ q, result, onCheck }) {
  const words = useMemo(() => shuffle(q.w.split(" ").map((w, i) => ({ w, i }))), [q]);
  const [built, setBuilt] = useState([]);
  const used = new Set(built.map((x) => x.i));
  const locked = !!result;
  return (
    <>
      <p className="q">Ordena as palavras</p>
      <p className="qh">🇵🇹 {q.q}</p>
      <div className={"built" + (result ? (result.right ? " ok" : " no") : "")}>
        {built.length === 0 && <span className="empty">Toca nas palavras abaixo…</span>}
        {built.map((x, k) => (
          <button
            key={x.i}
            className="w"
            disabled={locked}
            onClick={() => setBuilt(built.filter((_, j) => j !== k))}
          >
            {x.w}
          </button>
        ))}
      </div>
      <div className="pool">
        {words
          .filter((x) => !used.has(x.i))
          .map((x) => (
            <button key={x.i} className="w" disabled={locked} onClick={() => setBuilt([...built, x])}>
              {x.w}
            </button>
          ))}
      </div>
      {!locked && (
        <div className="actions">
          <button className="back" style={{ margin: 0 }} onClick={() => setBuilt([])} disabled={!built.length}>
            Limpar
          </button>
          <button
            className="go"
            disabled={built.length !== words.length}
            onClick={() => onCheck(norm(built.map((x) => x.w).join(" ")) === norm(q.w))}
          >
            Verificar
          </button>
        </div>
      )}
    </>
  );
}
