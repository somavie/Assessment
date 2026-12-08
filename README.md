# English Quest · Unit 13

Jogo em Next.js para estudar inglês: lições de base (frases, substantivos, adjetivos, presente e passado) e preparação para o Exame da Unit 13 (containers, must/have to, pronomes, reading e listening), com áudio, XP e um simulado final.

## Correr localmente

```bash
npm install
npm run dev
```

Abre http://localhost:3000

## Estrutura

- `data/modules.js` — todas as lições e perguntas (é aqui que se acrescenta conteúdo)
- `components/Game.jsx` — mapa do percurso, lições e pontuação
- `components/Quiz.jsx` — o jogo (escolha múltipla, escrever, ordenar palavras, ouvir)
- `lib/utils.js` — voz (Web Speech API), progresso no localStorage, utilitários

## Tipos de pergunta em `data/modules.js`

```js
{ t: "mc", q: "I ___ a student.", o: ["am", "is", "are"], a: 0, e: "I + am." }
{ t: "type", q: "Passado de \"go\":", a: ["went"], e: "Irregular." }
{ t: "order", q: "Eu trabalho em Luanda.", w: "I work in Luanda", e: "..." }
{ t: "listen", say: "a jar of honey", q: "Ouve e escolhe:", o: [...], a: 0, e: "..." }
```

## Deploy

```bash
gh repo create english-quest --public --source=. --push
vercel --prod
```
