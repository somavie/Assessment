# English Quest · Units 11 a 14

Jogo em Next.js para estudar inglês: lições de base (frases, substantivos, adjetivos, presente e passado) e preparação completa para os Exames das Units 11 a 14 (a Unit 14, ficha EX14, é o exame atual), gramática essencial (there is/are, pronomes, present e past simple/continuous, 100 verbos com conjugador), give directions com mapa e debates/escrita de opinião. Com áudio, ajudas, revisão de erros, XP e simulado.

## Correr localmente

```bash
npm install
npm run dev
```

Abre http://localhost:3000

## Estrutura

- `data/unit14.js` — Unit 14 (ficha EX14): places in town, preposições de movimento, be going to, past simple, directions com o mapa A–X, reading da conferência
- `data/modules.js` — ordem do percurso, exame atual (`CURRENT_UNIT`) e módulos do Exame 13 (seguem a ficha EX13 exercício a exercício; `x: true` = exercício da ficha) e bases
- `data/more.js` — There is/are, pronomes, present/past continuous, verbos no passado, conjugador, give directions, debates
- `data/verbs.js` — 100 verbos e regras de conjugação (6 tempos), gerador de exercícios
- `components/Game.jsx` — início, percurso, lições
- `components/Quiz.jsx` — o jogo: lacunas, escolha, ordenar, ouvir, escrita guiada, ajudas, revisão de erros
- `components/Tools.jsx` — conjugador, mapa da cidade e mapa A–X da Unit 14 (`map: "grid"`)
- `lib/utils.js` — corretor tolerante (apóstrofos, contrações, ortografia), voz, progresso

## Tipos de pergunta

```js
{ t: "mc", q: "I ___ a student.", o: ["am", "is", "are"], a: 0, e: "I + am." }
{ t: "type", q: "Passado de \"go\":", a: ["went"], e: "Irregular." }
{ t: "gap", q: "You ___ pay but you ___ eat everything.", a: [["have to", "must"], ["don't have to"]], bank: [...], e: "..." }
{ t: "order", q: "Eu trabalho em Luanda.", w: "I work in Luanda", e: "..." }   // ou c: ["blocos", "de palavras"]
{ t: "listen", say: "a jar of honey", q: "Ouve e escolhe:", o: [...], a: 0, e: "..." }
{ t: "write", q: "Tema", min: 40, need: [{ l: "usa because", r: "because" }], starters: [...], model: "..." }
```

Opcionais: `ev` (frase do texto que prova a resposta), `pre` (frase errada para corrigir), `any` (lacunas por qualquer ordem), `map` (mostra o mapa), `img`.

## Deploy

```bash
gh repo create english-quest --public --source=. --push
vercel --prod
```
