"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { correctText, norm, shuffle, speak } from "@/lib/utils";
import { Speaker } from "./Icons";

export default function Quiz({ title, questions, onBack, onAgain, onAnswer, onFinish }) {
  const [i, setI] = useState(0);
  const [ok, setOk] = useState(0);
  const [wrong, setWrong] = useState([]);
  const [result, setResult] = useState(null); // null | {right, picked}
  const [finished, setFinished] = useState(false);

  const q = questions[i];

  const answer = (right, picked) => {
    if (result) return;
    setResult({ right, picked });
    if (right) setOk((n) => n + 1);
    else setWrong((w) => [...w, q]);
    onAnswer(right);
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
    }
  };

  if (finished) {
    const pct = Math.round((ok / questions.length) * 100);
    const msg =
      pct >= 90
        ? "Excelente! Estás pronto para esta parte."
        : pct >= 70
        ? "Muito bem. Revê os erros e volta a jogar."
        : "Volta à lição, revê as regras e tenta outra vez.";
    return (
      <section className="wrap panel">
        <div className="game end">
          <p className="q">{title}</p>
          <div className="score">{pct}%</div>
          <p>{ok} certas em {questions.length}. {msg}</p>
          {wrong.length > 0 && (
            <div className="review">
              <b>Para rever:</b>
              <ul>
                {wrong.map((w, k) => (
                  <li key={k}>
                    {w.q} → <b>{correctText(w)}</b>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <button className="go" onClick={onAgain}>Jogar de novo</button>{" "}
          <button className="back" onClick={onBack} style={{ marginLeft: 8 }}>
            Voltar ao percurso
          </button>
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
          <span>{i + 1} / {questions.length}</span>
        </div>
        <div className="gbar"><i style={{ width: (i / questions.length) * 100 + "%" }} /></div>

        {(q.t === "mc" || q.t === "listen") && (
          <Choice key={i} q={q} result={result} onPick={(k) => answer(k === q.a, k)} />
        )}
        {q.t === "type" && <TypeIn key={i} q={q} locked={!!result} onCheck={answer} />}
        {q.t === "order" && <Order key={i} q={q} locked={!!result} onCheck={answer} />}

        {result && (
          <>
            <div className={"fb " + (result.right ? "ok" : "no")}>
              {result.right ? "Certo! +10 XP" : "Ainda não. Resposta: " + correctText(q)}
              <span>{q.e}</span>
            </div>
            <button className="go" onClick={next} autoFocus>
              {i + 1 < questions.length ? "Continuar" : "Ver resultado"}
            </button>
          </>
        )}
      </div>
    </section>
  );
}

function Choice({ q, result, onPick }) {
  useEffect(() => {
    if (q.t === "listen") {
      const t = setTimeout(() => speak(q.say), 300);
      return () => clearTimeout(t);
    }
  }, [q]);
  return (
    <>
      {q.t === "listen" && (
        <>
          <button className="listen" onClick={() => speak(q.say)}><Speaker /> Ouvir</button>{" "}
          <button className="listen" onClick={() => speak(q.say, 0.65)}>Ouvir devagar</button>
        </>
      )}
      <p className="q">{q.q}</p>
      <div className="opts">
        {q.o.map((o, k) => {
          let cls = "opt";
          if (result && k === q.a) cls += " ok";
          else if (result && k === result.picked) cls += " no";
          return (
            <button key={k} className={cls} onClick={() => onPick(k)} disabled={!!result}>
              {o}
            </button>
          );
        })}
      </div>
    </>
  );
}

function TypeIn({ q, locked, onCheck }) {
  const [v, setV] = useState("");
  const ref = useRef(null);
  useEffect(() => ref.current?.focus(), []);
  const submit = (e) => {
    e.preventDefault();
    if (locked || !norm(v)) return;
    const val = norm(v).replace(/\.$/, "");
    onCheck(q.a.some((a) => norm(a).replace(/\.$/, "") === val));
  };
  return (
    <>
      <p className="q">{q.q}</p>
      <form onSubmit={submit}>
        <input
          ref={ref}
          className="inp"
          value={v}
          onChange={(e) => setV(e.target.value)}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          placeholder="Escreve aqui"
          disabled={locked}
        />
        {!locked && <button className="go" type="submit">Verificar</button>}
      </form>
    </>
  );
}

function Order({ q, locked, onCheck }) {
  const words = useMemo(() => shuffle(q.w.split(" ").map((w, i) => ({ w, i }))), [q]);
  const [built, setBuilt] = useState([]);
  const used = new Set(built.map((x) => x.i));
  return (
    <>
      <p className="q">Ordena as palavras</p>
      <p className="qh">{q.q}</p>
      <div className="built">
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
        <button
          className="go"
          onClick={() => onCheck(norm(built.map((x) => x.w).join(" ")) === norm(q.w))}
        >
          Verificar
        </button>
      )}
    </>
  );
}
