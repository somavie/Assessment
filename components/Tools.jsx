"use client";

import { useMemo, useState } from "react";
import { VERBS, conjugate, past, pp, isIrregular } from "@/data/verbs";
import { speak } from "@/lib/utils";
import { Speaker } from "./Icons";

/* ---------- mapa da cidade para "Give directions" ----------
   Estás no 📍 a caminhar para leste: em cima = à tua esquerda, em baixo = à tua direita. */
const NORTH = [["🏦", "bank"], ["☕", "café"], null, ["🏫", "school"], ["📚", "library"], null, ["🏥", "hospital"]];
const SOUTH = [["🛒", "supermarket"], ["💊", "pharmacy"], null, ["📮", "post office"], ["🎬", "cinema"], null, ["🌳", "park"]];

export function TownMap({ compact = false }) {
  const [sel, setSel] = useState(null);
  const cell = (c, k, row) =>
    c ? (
      <button
        key={row + k}
        className={"bld" + (sel === c[1] ? " on" : "")}
        onClick={() => {
          setSel(c[1]);
          speak("the " + c[1]);
        }}
      >
        <span>{c[0]}</span>
        <small>{c[1]}</small>
      </button>
    ) : (
      <div key={row + k} className="side">{k === 2 ? "First St." : "Second St."}</div>
    );
  return (
    <div className={"town" + (compact ? " compact" : "")}>
      <div className="trow">{NORTH.map((c, k) => cell(c, k, "n"))}</div>
      <div className="main">
        <span className="you">📍 You are here</span>
        <span className="street">Main Street →</span>
        <span className="lr"><b>⬆ on your left</b><b>⬇ on your right</b></span>
      </div>
      <div className="trow">{SOUTH.map((c, k) => cell(c, k, "s"))}</div>
      {!compact && <p className="tnote">Toca num edifício para ouvir o nome.</p>}
    </div>
  );
}

/* ---------- conjugador ---------- */
export function Conjugator() {
  const [q, setQ] = useState("");
  const [v, setV] = useState("go");
  const [filter, setFilter] = useState("all");
  const x = VERBS.find((y) => y.v === v) || VERBS[0];
  const tables = useMemo(() => conjugate(x), [x]);
  const list = VERBS.filter(
    (y) =>
      (filter === "all" || (filter === "irr") === isIrregular(y)) &&
      (!q || y.v.includes(q.toLowerCase().trim()) || y.pt.includes(q.toLowerCase().trim()))
  );

  return (
    <div className="conj">
      <div className="conj-top">
        <input
          className="inp"
          placeholder="Procura um verbo (em inglês ou português)…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          autoComplete="off"
          spellCheck={false}
        />
        <div className="filters">
          {[["all", "Todos"], ["irr", "Irregulares"], ["reg", "Regulares"]].map(([k, l]) => (
            <button key={k} className={filter === k ? "on" : ""} onClick={() => setFilter(k)}>{l}</button>
          ))}
        </div>
      </div>
      <div className="vlist">
        {list.map((y) => (
          <button key={y.v} className={"vchip" + (y.v === v ? " on" : "") + (isIrregular(y) ? " irr" : "")} onClick={() => setV(y.v)}>
            {y.v}
          </button>
        ))}
        {!list.length && <span className="kbd">Nenhum verbo encontrado.</span>}
      </div>

      <div className="vhead">
        <button className="say" onClick={() => speak(`${x.v}, ${past(x).replace("/", ", ")}, ${pp(x)}`, 0.8)} aria-label="Ouvir">
          <Speaker />
        </button>
        <div>
          <b className="vbig">{x.v} · {past(x)} · {pp(x)}</b>
          <span className="kbd">{x.pt} · {isIrregular(x) ? "irregular: decora o passado" : "regular: + ed"}</span>
        </div>
      </div>

      <div className="tenses">
        {tables.map((t) => (
          <div className="tense" key={t.t}>
            <h5>{t.t} <span>{t.pt}</span></h5>
            <table>
              <tbody>
                {t.rows.map(([s, a, n]) => (
                  <tr key={s}>
                    <td className="subj">{s}</td>
                    <td>
                      <button className="linkw" onClick={() => speak(`${s} ${a} ${x.o}`)}>{a}</button>
                    </td>
                    <td className="neg">{n}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </div>
      <p className="kbd">Toca numa forma para ouvir uma frase completa, por exemplo “she {tables[0].rows[3][1]} {x.o}”.</p>
    </div>
  );
}
