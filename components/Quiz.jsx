"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { MODULES } from "@/data/modules";
import { canon, checkText, correctText, gapsOf, shuffle, speak } from "@/lib/utils";
import { Ring, blip, confetti } from "@/lib/fx";
import { Speaker, Arrow } from "./Icons";
import { Pic, PICS } from "./Pictures";
import { TownMap, GridMap } from "./Tools";

const WRITE = ["type", "gap", "order"];

/* frase completa, para ler em voz alta depois de responder */
function spoken(q) {
  if (q.t === "gap") {
    let k = 0;
    return q.q.replace(/___/g, () => q.a[k++]?.[0] ?? "");
  }
  return correctText(q);
}

export default function Quiz({ title, mode, questions, onBack, onAgain, onAnswer, onFinish, onPractice, onLearn }) {
  const total = questions.length;
  const [queue, setQueue] = useState(questions);
  const [i, setI] = useState(0);
  const [log, setLog] = useState([]); // só a 1.ª tentativa de cada pergunta conta para a nota
  const [result, setResult] = useState(null);
  const [combo, setCombo] = useState(0);
  const [hinted, setHinted] = useState(false);
  const [float, setFloat] = useState(null);
  const [finished, setFinished] = useState(false);
  const [showText, setShowText] = useState(false);

  const q = queue[i];
  const requeue = mode !== "exam"; // no simulado não há segunda oportunidade

  const answer = (right, info = {}) => {
    if (result) return;
    setResult({ right, ...info });
    blip(right);
    let xp = 0;
    if (right) {
      const c = combo + 1;
      setCombo(c);
      xp = hinted || q._retry ? 5 : 10 + (c >= 3 ? 5 : 0);
      setFloat({ k: Date.now(), txt: `+${xp} XP` });
    } else {
      setCombo(0);
    }
    if (!q._retry) setLog((l) => [...l, { q, right, given: info.given, hinted }]);
    if (!right && requeue && !q._retry) setQueue((list) => [...list, { ...q, _retry: true }]);
    onAnswer(right, xp, q);
    if (WRITE.includes(q.t)) speak(spoken(q));
  };

  const next = () => {
    if (i + 1 < queue.length) {
      setI(i + 1);
      setResult(null);
      setHinted(false);
    } else {
      const pct = Math.round((log.filter((l) => l.right).length / total) * 100);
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
    const t = setTimeout(() => window.addEventListener("keydown", h), 80);
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", h);
    };
  });

  if (finished) return <End {...{ title, total, log, onAgain, onBack, onPractice, onLearn }} />;

  const mod = MODULES.find((m) => m.id === q.m);
  const firstOfSec = q.sec && (i === 0 || queue[i - 1].sec !== q.sec);
  const onHint = () => setHinted(true);

  return (
    <section className="wrap panel">
      <button className="back" onClick={onBack}>← Sair</button>
      <div className="game">
        <div className="gtop">
          <span>{title}</span>
          {combo >= 2 && <span className="combo" key={combo}>🔥 Combo x{combo}{combo >= 3 ? " · +5 bónus" : ""}</span>}
          <span>{Math.min(i + 1, total)} / {total}{queue.length > total ? ` · +${queue.length - total} a repetir` : ""}</span>
        </div>
        <div className="gbar"><i style={{ width: ((i + (result ? 1 : 0)) / queue.length) * 100 + "%" }} /></div>
        {float && <span className="xp-float" key={float.k}>{float.txt}</span>}

        {q.sec && (
          <div className={"secbar" + (firstOfSec ? " new" : "")} key={"s" + q.sec}>
            <span className="chip">{q.u ? "Unit " + q.u : "Ficha"} · {q.sec}</span>
            <span className="ins">{q.ins}</span>
          </div>
        )}
        {q._retry && <div className="retry">🔁 Erraste esta há pouco. Tenta outra vez!</div>}

        {mod?.P && <Context m={mod} open={showText} setOpen={setShowText} result={result} />}

        {q.map && (q.map === "grid" ? <GridMap compact /> : <TownMap compact />)}

        <div className="qwrap" key={i}>
          {["mc", "listen", "pic", "picpick"].includes(q.t) && (
            <Choice q={q} result={result} onPick={(k) => answer(k === q.a, { picked: k, given: String(q.o[k]) })} onHint={onHint} />
          )}
          {(q.t === "type" || q.t === "gap") && <Gaps q={q} result={result} onCheck={answer} onHint={onHint} />}
          {q.t === "order" && <Order q={q} result={result} onCheck={answer} onHint={onHint} />}
          {q.t === "write" && <Write q={q} result={result} onCheck={answer} />}
        </div>

        {result && (
          <>
            <div className={"fb " + (result.right ? "ok" : "no")}>
              <span className="ic">{result.right ? "✓" : "✕"}</span>
              <div>
                {q.t === "write" ? (result.right ? "Muito bem! Cumpriste todos os pontos." : "Bom começo! Compara com o modelo e repara no que faltou.") : result.right ? (hinted ? "Certo, com ajuda!" : "Certo!") : "Ainda não."}
                {!result.right && q.t !== "write" && (
                  <span className="ans">
                    Resposta certa: <b>{correctText(q)}</b>
                    {result.given && WRITE.includes(q.t) && <> · escreveste: <s>{result.given}</s></>}
                  </span>
                )}
                {result.note === "loose" && (
                  <span className="ans">Atenção à escrita: no exame escreve <b>{correctText(q)}</b>.</span>
                )}
                {q.t === "write" && (
                  <span className="model">
                    <button className="say" onClick={() => speak(q.model)} aria-label="Ouvir o modelo"><Speaker /></button>
                    <span><b>Texto modelo:</b> {q.model}</span>
                  </span>
                )}
                <span>💡 {q.e}</span>
                {q.ev && (
                  <button className="ev" onClick={() => speak(q.ev)}>
                    <Speaker /> <span>No texto: <i>“{q.ev}”</i></span>
                  </button>
                )}
              </div>
            </div>
            <div className="actions">
              <span className="kbd">Prime <kbd>Enter</kbd></span>
              <button className="go" onClick={next}>
                {i + 1 < queue.length ? "Continuar" : "Ver resultado"} <Arrow />
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

/* texto do reading / diálogo do listening sempre à mão durante as perguntas */
function Context({ m, open, setOpen, result }) {
  if (m.id === "listen" || m.audio) {
    return (
      <div className="ctx">
        <button className="listen sm" onClick={() => speak(m.P, 0.85)}><Speaker /> Ouvir o diálogo</button>
        <button className="listen sm" onClick={() => speak(m.P, 0.65)}>🐢 Devagar</button>
        <button className="listen sm ghosty" onClick={() => window.speechSynthesis?.cancel()}>■ Parar</button>
        {result && (
          <button className="linkb" onClick={() => setOpen(!open)}>{open ? "Esconder" : "Ver"} a transcrição</button>
        )}
        {result && open && <Passage text={m.P} />}
      </div>
    );
  }
  return (
    <div className="ctx">
      <button className="linkb" onClick={() => setOpen(!open)}>
        📄 {open ? "Esconder o texto" : "Ver o texto (no exame tens o texto à frente)"}
      </button>
      {open && <Passage text={m.P} />}
    </div>
  );
}

function Passage({ text }) {
  return (
    <div className="passage">
      {text.split(/(?<=[.?!])\s+/).map((s, k) => (
        <span key={k} onClick={() => speak(s)} title="Clica para ouvir esta frase">{s} </span>
      ))}
    </div>
  );
}

function HintBtn({ onClick, label = "Ajuda" }) {
  return (
    <button type="button" className="hintb" onClick={onClick} title="A resposta passa a valer 5 XP">
      💡 {label}
    </button>
  );
}

/* ---------- escolha múltipla, ouvir, figuras ---------- */
function Choice({ q, result, onPick, onHint }) {
  const [hidden, setHidden] = useState([]);
  const wrongOrder = useMemo(() => shuffle(q.o.map((_, k) => k).filter((k) => k !== q.a)), [q]);
  const canHint = !result && q.o.length - hidden.length > 2;
  const hint = () => {
    setHidden((h) => [...h, wrongOrder[h.length]]);
    onHint();
  };

  useEffect(() => {
    if (q.t === "listen" || q.t === "picpick") {
      const t = setTimeout(() => speak(q.say), 300);
      return () => clearTimeout(t);
    }
  }, [q]);

  const cls = (base, k) => {
    if (result && k === q.a) return base + " ok";
    if (result && k === result.picked) return base + " no";
    if (result || hidden.includes(k)) return base + " dim";
    return base;
  };
  const pick = (k) => !hidden.includes(k) && onPick(k);

  if (q.t === "picpick") {
    return (
      <>
        <button className="listen" onClick={() => speak(q.say)}><Speaker /> Ouvir</button>
        <p className="q">{q.q}</p>
        <div className="picopts">
          {q.o.map((o, k) => (
            <button key={k} className={cls("picopt", k)} onClick={() => pick(k)} disabled={!!result || hidden.includes(k)} aria-label={"Opção " + (k + 1)}>
              <span className="k">{k + 1}</span>
              <Pic k={o} size={96} />
              <small>{result ? o : " "}</small>
            </button>
          ))}
        </div>
        <Shortcuts n={q.o.length} result={result} onPick={pick} hint={canHint && <HintBtn onClick={hint} label="Tirar uma opção" />} />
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
      <div className={"opts" + (optPics ? " withpics" : "") + (q.o.length === 2 ? " two" : "")}>
        {q.o.map((o, k) => (
          <button key={k} className={cls("opt", k)} onClick={() => pick(k)} disabled={!!result || hidden.includes(k)}>
            <span className="k">{k + 1}</span>
            {optPics && <Pic k={o} size={40} className="sm" />}
            {o}
          </button>
        ))}
      </div>
      {result && q.t === "listen" && <p className="said">🔊 Ouviste: <i>“{q.say}”</i></p>}
      <Shortcuts n={q.o.length} result={result} onPick={pick} hint={canHint && <HintBtn onClick={hint} label="Tirar uma opção" />} />
    </>
  );
}

/* atalhos 1–n (ignorados quando se está a escrever num campo) */
function Shortcuts({ n, result, onPick, hint }) {
  useEffect(() => {
    if (result) return;
    const h = (e) => {
      if (/INPUT|TEXTAREA/.test(e.target.tagName) || e.ctrlKey || e.metaKey || e.altKey) return;
      const k = parseInt(e.key, 10);
      if (k >= 1 && k <= n) onPick(k - 1);
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [n, result, onPick]);
  if (result) return null;
  return (
    <div className="actions">
      <span className="kbd">Dica: usa as teclas <kbd>1</kbd>–<kbd>{n}</kbd></span>
      {hint}
    </div>
  );
}

function QImg({ k }) {
  return (
    <div className="qimg">
      <Pic k={k} size={150} />
    </div>
  );
}

/* ---------- escrever: uma resposta ou várias lacunas dentro da frase ---------- */
function Gaps({ q, result, onCheck, onHint }) {
  const gaps = gapsOf(q);
  const inline = q.t === "gap";
  const parts = inline ? q.q.split("___") : null;
  const [vals, setVals] = useState(() => gaps.map((_, k) => (k === 0 && q.pre) || ""));
  const [status, setStatus] = useState([]);
  const [nearUsed, setNearUsed] = useState(false);
  const [same, setSame] = useState(false);
  const [focus, setFocus] = useState(0);
  const refs = useRef([]);

  useEffect(() => {
    const el = refs.current[0];
    if (!el) return;
    el.focus({ preventScroll: true });
    if (q.pre) el.setSelectionRange(el.value.length, el.value.length);
  }, [q]);

  const set = (k, v) => {
    setSame(false);
    setVals((vs) => vs.map((x, j) => (j === k ? v : x)));
    setStatus((st) => st.map((s, j) => (j === k ? null : s)));
  };

  const grade = () => {
    // nas frases para corrigir a diferença é pequena de propósito: sem "quase"
    if (q.pre) return vals.map((v, k) => (checkText(v, gaps[k]) === "near" ? "no" : checkText(v, gaps[k])));
    if (!q.any) return vals.map((v, k) => checkText(v, gaps[k]));
    // as respostas podem vir por qualquer ordem (ex.: desk / chair)
    const pool = gaps.slice();
    return vals.map((v) => {
      const j = pool.findIndex((g) => g && ["ok", "loose"].includes(checkText(v, g)));
      if (j >= 0) {
        const s = checkText(v, pool[j]);
        pool[j] = null;
        return s;
      }
      return gaps.some((g) => checkText(v, g) === "near") ? "near" : "no";
    });
  };

  const submit = (e) => {
    e.preventDefault();
    if (result) return;
    const empty = vals.findIndex((v) => !canon(v));
    if (empty >= 0) return refs.current[empty]?.focus();
    if (q.pre && canon(vals[0]) === canon(q.pre)) {
      setSame(true);
      return refs.current[0]?.focus();
    }
    const st = grade();
    setStatus(st);
    const right = st.every((s) => s === "ok" || s === "loose");
    if (!right && !nearUsed && st.every((s) => s !== "no")) {
      // só erros de ortografia: mais uma tentativa
      setNearUsed(true);
      refs.current[st.indexOf("near")]?.focus();
      return;
    }
    onCheck(right, { given: vals.join(" … "), note: right && st.includes("loose") ? "loose" : null });
  };

  // ajuda: revela a próxima letra da primeira lacuna que ainda não está certa
  const hint = () => {
    const k = vals.findIndex((v, j) => !["ok", "loose"].includes(checkText(v, gaps[j])));
    if (k < 0) return;
    const target = gaps[k][0];
    const v = vals[k];
    let p = 0;
    while (p < v.length && p < target.length && v[p].toLowerCase() === target[p].toLowerCase()) p++;
    set(k, target.slice(0, p + 1));
    refs.current[k]?.focus();
    onHint();
  };

  // caixa de palavras: escreve no campo ativo e passa ao seguinte
  const fromBank = (w) => {
    if (result) return;
    set(focus, w);
    const nextEmpty = vals.findIndex((v, j) => j !== focus && !v);
    const to = nextEmpty >= 0 ? nextEmpty : focus;
    setFocus(to);
    refs.current[to]?.focus();
  };

  const width = (k) => Math.max(6, ...gaps[k].map((a) => a.length + 2)) + "ch";
  const shown = result ? (result.right ? status.map(() => "ok") : status) : status;
  const field = (k) => (
    <span className="gapw" key={"g" + k}>
      <input
        ref={(el) => (refs.current[k] = el)}
        className={"inp" + (inline ? " gapi" : "") + (shown[k] ? " " + shown[k] : "")}
        style={inline ? { width: width(k) } : undefined}
        value={vals[k]}
        onChange={(e) => set(k, e.target.value)}
        onFocus={() => setFocus(k)}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck={false}
        enterKeyHint={k < gaps.length - 1 ? "next" : "done"}
        aria-label={"Resposta " + (k + 1)}
        placeholder={inline ? "" : "Escreve aqui e prime Enter"}
        readOnly={!!result}
      />
      {result && !result.right && ["no", "near"].includes(status[k]) && <span className="fix">{gaps[k][0]}</span>}
    </span>
  );

  const needsApos = gaps.some((g) => g.some((a) => a.includes("'")));
  const hasNear = !result && status.includes("near");

  return (
    <form onSubmit={submit}>
      {q.img && <QImg k={q.img} />}
      {inline ? (
        <p className="q gapq">
          {parts.map((p, k) => (
            <span key={k}>
              {p}
              {k < parts.length - 1 && field(k)}
            </span>
          ))}
        </p>
      ) : (
        <>
          {q.pre ? (
            <>
              <p className="qh">Corrige o erro e escreve a frase certa:</p>
              <p className="q wrongq">✕ {q.q}</p>
            </>
          ) : (
            <p className="q">{q.q}</p>
          )}
          <div style={{ marginTop: 14 }}>{field(0)}</div>
        </>
      )}

      {same && !result && <div className="near">🔎 Ainda não mudaste nada. Encontra a palavra errada e corrige-a.</div>}
      {hasNear && <div className="near">✏️ Quase! Há um erro de ortografia (a laranja). Corrige e verifica outra vez.</div>}

      {q.bank && !result && (
        <div className="bank">
          <span className="bl">Caixa de palavras (toca para escrever):</span>
          {q.bank.map((w) => (
            <button type="button" key={w} className={"chipw" + (vals.some((v) => canon(v) === canon(w)) ? " used" : "")} onClick={() => fromBank(w)}>
              {w}
            </button>
          ))}
        </div>
      )}

      {!result && (
        <div className="actions">
          <span className="kbd">
            {needsApos ? <>Sem apóstrofo no teclado? <b>dont</b>, <b>mustnt</b> também contam.</> : <>Prime <kbd>Enter</kbd></>}
          </span>
          <span className="btns">
            <HintBtn onClick={hint} label="Mostrar uma letra" />
            <button className="go" type="submit" disabled={vals.every((v) => !canon(v))}>Verificar</button>
          </span>
        </div>
      )}
    </form>
  );
}

/* ---------- ordenar palavras ---------- */
function Order({ q, result, onCheck, onHint }) {
  const pieces = q.c || q.w.split(" ");
  const words = useMemo(() => shuffle(pieces.map((w, i) => ({ w, i }))), [q]); // eslint-disable-line react-hooks/exhaustive-deps
  const [built, setBuilt] = useState([]);
  const used = new Set(built.map((x) => x.i));
  const locked = !!result;

  const add = (x) => {
    speak(x.w.replace(/[.?!]$/, ""), 1);
    // forma funcional: toques rápidos seguidos não se perdem
    setBuilt((b) => (b.some((y) => y.i === x.i) ? b : [...b, x]));
  };

  // ajuda: mantém o início certo e coloca a próxima palavra
  const hint = () => {
    let p = 0;
    while (p < built.length && built[p].w === pieces[p]) p++;
    const keep = built.slice(0, p);
    const taken = new Set(keep.map((x) => x.i));
    const nx = words.find((x) => !taken.has(x.i) && x.w === pieces[p]);
    if (nx) setBuilt([...keep, nx]);
    onHint();
  };

  return (
    <>
      <p className="q">Ordena as palavras</p>
      <p className="qh">🇵🇹 {q.q}</p>
      <div className={"built" + (result ? (result.right ? " ok" : " no") : "")}>
        {built.length === 0 && <span className="empty">Toca nas palavras abaixo pela ordem certa…</span>}
        {built.map((x, k) => (
          <button key={x.i} className="w" disabled={locked} onClick={() => setBuilt((b) => b.filter((y) => y.i !== x.i))}>
            {x.w}
          </button>
        ))}
      </div>
      <div className="pool">
        {words
          .filter((x) => !used.has(x.i))
          .map((x) => (
            <button key={x.i} className="w" disabled={locked} onClick={() => add(x)}>
              {x.w}
            </button>
          ))}
      </div>
      {!locked && (
        <div className="actions">
          <button className="back" style={{ margin: 0 }} onClick={() => setBuilt([])} disabled={!built.length}>
            Limpar
          </button>
          <span className="btns">
            {built.length < words.length && <HintBtn onClick={hint} label="Próxima palavra" />}
            <button
              className="go"
              disabled={built.length !== words.length}
              onClick={() =>
                onCheck(canon(built.map((x) => x.w).join(" ")) === canon(pieces.join(" ")), {
                  given: built.map((x) => x.w).join(" "),
                })
              }
            >
              Verificar
            </button>
          </span>
        </div>
      )}
    </>
  );
}

/* ---------- resultado final ---------- */
function End({ title, total, log, onAgain, onBack, onPractice, onLearn }) {
  const ok = log.filter((l) => l.right).length;
  const pct = Math.round((ok / total) * 100);
  const stars = pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 40 ? 1 : 0;
  const msg =
    pct >= 90
      ? "Excelente! Estás pronto para esta parte do exame."
      : pct >= 70
      ? "Muito bem. Treina só os erros abaixo e chegas aos 90%."
      : "Revê a lição (as pistas ajudam muito) e treina os erros.";
  const wrong = log.filter((l) => !l.right);

  // nota por exercício da ficha
  const secs = [];
  log.forEach((l) => {
    if (!l.q.sec) return;
    let s = secs.find((x) => x.sec === l.q.sec);
    if (!s) secs.push((s = { sec: l.q.sec, ok: 0, n: 0 }));
    s.n++;
    if (l.right) s.ok++;
  });
  const weakMod = wrong.length ? wrong[0].q.m : null;

  return (
    <section className="wrap panel">
      <div className="game end">
        <p className="gtop" style={{ justifyContent: "center" }}>{title}</p>
        <div className="stars">
          {[0, 1, 2].map((k) => (
            <span key={k} className={k < stars ? "on" : ""} style={{ animationDelay: 300 + k * 200 + "ms" }}>⭐</span>
          ))}
        </div>
        <div className="ringwrap">
          <Ring size={200} stroke={14} pct={pct} color={pct >= 70 ? "url(#g-ok)" : "url(#g-hot)"} />
          <div className="score">{pct}%</div>
        </div>
        <p className="msg"><b style={{ color: "var(--ink)" }}>{ok} certas à primeira em {total}.</b> {msg}</p>

        {secs.length > 1 && (
          <div className="secs">
            {secs.map((s) => {
              const p = Math.round((s.ok / s.n) * 100);
              return (
                <div key={s.sec} className="secrow">
                  <span>{s.sec}</span>
                  <i><b style={{ width: p + "%", background: p >= 70 ? "var(--ok)" : "var(--bad)" }} /></i>
                  <em>{s.ok}/{s.n}</em>
                </div>
              );
            })}
          </div>
        )}

        {wrong.length > 0 && (
          <div className="review">
            <h4>Para rever ({wrong.length})</h4>
            {wrong.map((w, k) => (
              <div className="it" key={k}>
                {(w.q.img || w.q.t === "picpick") && <Pic k={w.q.img || w.q.say} size={40} className="sm" />}
                <div>
                  <div>{w.q.q}</div>
                  <div className="rv">
                    {w.given && w.q.t !== "write" && <><s>{w.given}</s> → </>}
                    <b>{correctText(w.q)}</b>
                  </div>
                  <small>{w.q.e}</small>
                </div>
              </div>
            ))}
          </div>
        )}
        <div className="end-acts">
          {wrong.length > 0 && (
            <button className="go" onClick={() => onPractice(wrong.map((w) => w.q))}>
              Treinar só os erros ({wrong.length})
            </button>
          )}
          <button className={wrong.length ? "back" : "go"} onClick={onAgain} style={{ margin: 0, minHeight: 50 }}>
            Jogar de novo
          </button>
          {weakMod && (
            <button className="back" onClick={() => onLearn(weakMod)} style={{ margin: 0, minHeight: 50 }}>
              📖 Rever a lição
            </button>
          )}
          <button className="back" onClick={onBack} style={{ margin: 0, minHeight: 50 }}>
            Voltar ao percurso
          </button>
        </div>
      </div>
    </section>
  );
}

/* ---------- escrita guiada: texto livre com lista de verificação ---------- */
function Write({ q, result, onCheck }) {
  const [v, setV] = useState("");
  const ref = useRef(null);
  const words = (v.match(/[A-Za-z']+/g) || []).length;
  const low = v.toLowerCase().replace(/[’‘´`]/g, "'");
  const checks = q.need.map((n) => ({ ...n, ok: new RegExp(n.r, "i").test(low) }));
  const done = checks.filter((c) => c.ok).length;
  const right = words >= q.min && done === checks.length;

  const insert = (t) => {
    const el = ref.current;
    const a = el ? el.selectionStart : v.length;
    const b = el ? el.selectionEnd : v.length;
    const before = v.slice(0, a);
    const pad = before && !/s$/.test(before) ? " " : "";
    const nv = before + pad + t + " " + v.slice(b);
    setV(nv);
    requestAnimationFrame(() => {
      if (!el) return;
      el.focus();
      const p = (before + pad + t + " ").length;
      el.setSelectionRange(p, p);
    });
  };

  return (
    <>
      <p className="qh">✍️ Escrita guiada</p>
      <p className="q">{q.q}</p>
      {!result && (
        <div className="bank">
          <span className="bl">Começos úteis (toca para inserir):</span>
          {q.starters.map((w) => (
            <button type="button" key={w} className="chipw" onClick={() => insert(w)}>{w}</button>
          ))}
        </div>
      )}
      <textarea
        ref={ref}
        className="inp area"
        value={v}
        onChange={(e) => setV(e.target.value)}
        readOnly={!!result}
        spellCheck={false}
        autoCorrect="off"
        autoCapitalize="sentences"
        placeholder="Escreve aqui em inglês…"
        rows={6}
      />
      <div className="checks">
        <div className={"ck" + (words >= q.min ? " ok" : "")}>
          {words >= q.min ? "✓" : "○"} Pelo menos {q.min} palavras <em>({words})</em>
        </div>
        {checks.map((c) => (
          <div key={c.l} className={"ck" + (c.ok ? " ok" : "")}>{c.ok ? "✓" : "○"} {c.l}</div>
        ))}
      </div>
      {!result && (
        <div className="actions">
          <span className="kbd">Os pontos ficam verdes enquanto escreves.</span>
          <span className="btns">
            <button type="button" className="hintb" onClick={() => speak(v)} disabled={!words}>🔊 Ouvir o meu texto</button>
            <button className="go" disabled={words < 5} onClick={() => onCheck(right, { given: v })}>Terminar</button>
          </span>
        </div>
      )}
    </>
  );
}
