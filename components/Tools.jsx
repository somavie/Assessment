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

/* ---------- mapa da Unit 14 (letras A–X, como na ficha) ----------
   Ruas verticais em x = 100, 260, 420; horizontais em y = 160, 360.
   Cada letra é a esquina de um quarteirão. Estás no ponto vermelho, virado para cima (norte). */
const GX = [58, 118, 218, 278, 378, 438]; // canto esquerdo de cada caixa de letra
const GY = [118, 178, 318, 378];
const GL = ["ABCDEF", "GHIJKL", "MNOPQR", "STUVWX"];
const BX = [[0, 82], [118, 242], [278, 402], [438, 520]];
const BY = [[0, 142], [178, 342], [378, 520]];
export const GRID_ROUTES = {
  1: { pts: "260,500 260,160 470,160", end: "F", l: "1.ª explicação: 2.ª à direita, atravessa um cruzamento → F" },
  2: { pts: "260,500 260,360 130,360", end: "N", l: "2.ª explicação (mais perto): 1.ª à esquerda → N" },
};

export function GridMap({ routes = false, compact = false }) {
  const [r, setR] = useState(null);
  const route = r && GRID_ROUTES[r];
  return (
    <div className={"gmap" + (compact ? " compact" : "")}>
      <svg viewBox="0 0 520 520" role="img" aria-label="Mapa com os edifícios A a X">
        {BY.map(([y1, y2]) =>
          BX.map(([x1, x2]) => (
            <rect key={x1 + "-" + y1} x={x1} y={y1} width={x2 - x1} height={y2 - y1} rx="6" className="gblk" />
          ))
        )}
        {GL.map((row, ri) =>
          [...row].map((L, ci) => {
            const on = route?.end === L;
            return (
              <g key={L} className={"glet" + (on ? " on" : "")} onClick={() => speak(L)}>
                <rect x={GX[ci]} y={GY[ri]} width="24" height="24" rx="3" />
                <text x={GX[ci] + 12} y={GY[ri] + 17.5}>{L}</text>
              </g>
            );
          })
        )}
        {route && <polyline key={r} points={route.pts} className="groute" />}
        <circle cx="260" cy="500" r="9" fill="#e11d2e" stroke="#fff" strokeWidth="2" />
        <text x="196" y="478" className="ghere">You are here</text>
      </svg>
      {routes && (
        <div className="groutes">
          {Object.entries(GRID_ROUTES).map(([k, v]) => (
            <button key={k} className={r === k ? "on" : ""} onClick={() => setR(r === k ? null : k)}>
              {v.l}
            </button>
          ))}
        </div>
      )}
      {!compact && <p className="tnote">Estás no ponto vermelho, virado para cima. Toca numa letra para a ouvir.</p>}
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
