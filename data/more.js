/* Módulos de reforço: gramática essencial e comunicação (direções, debates). */
import { VERBS, past, pp, isIrregular, verbQuestions, irregularQuestions } from "./verbs";

const G = 'Gramática essencial';
const C = 'Comunicar · falar e escrever';
const gap = (q, a, e, extra = {}) => ({ t: 'gap', q, a: a.map((g) => (Array.isArray(g) ? g : [g])), e, ...extra });

const irregTable =
  '<table><tr><th>Verbo</th><th>Passado</th><th>Particípio</th><th>Português</th></tr>' +
  VERBS.filter(isIrregular).map((x) => `<tr><td>${x.v}</td><td><b>${x.p}</b></td><td>${x.pp}</td><td>${x.pt}</td></tr>`).join('') +
  '</table>';
const regTable =
  '<table><tr><th>Verbo</th><th>Passado</th><th>Português</th></tr>' +
  VERBS.filter((x) => !isIrregular(x)).map((x) => `<tr><td>${x.v}</td><td><b>${past(x)}</b></td><td>${x.pt}</td></tr>`).join('') +
  '</table>';

export const MORE_MODULES = [
/* ------------------------------------------------------------------ */
{id:'there',g:G,name:'There is / There are',sub:'Descrever lugares: afirmativa, negativa, perguntas, some/any, there was/were',
L:[
{h:'Afirmativa',p:'<b>There is</b> (there\'s) + singular ou incontável. <b>There are</b> + plural. Serve para dizer o que <b>existe / há</b> num lugar.<table><tr><th>Singular / incontável</th><th>Plural</th></tr><tr><td>There is a library.</td><td>There are 15 classrooms.</td></tr><tr><td>There is some water.</td><td>There are some students.</td></tr></table>',ex:[['There is a small playground with swings and a slide.','Há um pequeno recreio com baloiços e um escorrega.'],['There are 20 students in my class.','Há 20 alunos na minha turma.'],['There is some milk in the fridge.','Há leite no frigorífico.']],t:'Em português dizemos "tem" (Na escola tem uma biblioteca). Em inglês nunca uses "have" para isto: "There is a library", não "It has a library".'},
{h:'Negativa e pergunta',p:'<table><tr><th></th><th>Singular</th><th>Plural</th></tr><tr><td>Negativa</td><td>There isn\'t a bank.</td><td>There aren\'t any shops.</td></tr><tr><td>Pergunta</td><td>Is there a bank near here?</td><td>Are there any shops?</td></tr><tr><td>Resposta curta</td><td>Yes, there is. / No, there isn\'t.</td><td>Yes, there are. / No, there aren\'t.</td></tr><tr><td>Quantos?</td><td colspan="2">How many classrooms are there?</td></tr></table>',ex:[['Is there a pharmacy near here?','Há alguma farmácia aqui perto?'],['No, there isn\'t.','Não, não há.'],['How many students are there in your class?','Quantos alunos há na tua turma?']]},
{h:'some, any, a lot of',p:'<b>some</b> em frases afirmativas. <b>any</b> em negativas e perguntas. <b>a lot of</b> = muitos/muito, serve para tudo. <b>no</b> = nenhum (There are no shops = There aren\'t any shops).',ex:[['There are some books on the desk.','Há alguns livros na secretária.'],['There aren\'t any chairs.','Não há cadeiras nenhumas.'],['Are there any questions?','Há perguntas?'],['There are a lot of people here.','Há muita gente aqui.']]},
{h:'No passado: there was / there were',p:'<b>there was</b> + singular, <b>there were</b> + plural. Negativa: wasn\'t / weren\'t.',ex:[['There was a party yesterday.','Houve uma festa ontem.'],['There were many people at the concert.','Havia muitas pessoas no concerto.'],['There wasn\'t any bread.','Não havia pão.']]},
{h:'Falar: descrever a tua escola ou cidade',p:'Modelo para um pequeno texto (ou para falar 1 minuto). Ouve, repete e muda para a tua realidade.',ex:[['I live in Luanda. It is a big city.','Moro em Luanda. É uma cidade grande.'],['There are a lot of people and there is a lot of traffic.','Há muitas pessoas e muito trânsito.'],['There is a beautiful bay and there are many restaurants.','Há uma baía bonita e muitos restaurantes.'],['There isn\'t a metro, but there are buses and taxis.','Não há metro, mas há autocarros e táxis.']]}
],
Q:[
{t:'mc',q:'There ___ a computer in the room.',o:['is','are'],a:0,e:'a computer (singular) → is.'},
{t:'mc',q:'There ___ fifteen classrooms.',o:['is','are'],a:1,e:'Plural → are.'},
{t:'mc',q:'There ___ some water in the bottle.',o:['is','are'],a:0,e:'water é incontável → is.'},
{t:'mc',q:'___ there a bank near here?',o:['Is','Are','Has'],a:0,e:'Pergunta singular: Is there…?'},
{t:'mc',q:'Are there any shops? — No, ___.',o:['there isn\'t','there aren\'t','they aren\'t'],a:1,e:'Plural → there aren\'t.'},
{t:'mc',q:'There aren\'t ___ chairs in the room.',o:['some','any','a'],a:1,e:'Negativa → any.'},
{t:'mc',q:'There are ___ books on the desk.',o:['some','any','a'],a:0,e:'Afirmativa plural → some.'},
{t:'mc',q:'Yesterday there ___ a lot of people at the market.',o:['was','were','are'],a:1,e:'Passado + plural → were.'},
{t:'mc',q:'Qual está correta?',o:['In my school has a library.','There is a library in my school.','Have a library in my school.'],a:1,e:'Para "há/tem" usa-se there is.'},
gap('How many students ___ there in your class?',['are'],'How many + plural → are there.'),
gap('There ___ a party at my house last night.',['was'],'Passado singular → was.'),
gap('___ there any questions?',['Are'],'Pergunta plural → Are there.'),
gap('There ___ a cat and two dogs in the garden.',['is'],'Concorda com o primeiro nome (a cat) → is.'),
{t:'order',q:'Há uma farmácia perto daqui?',w:'Is there a pharmacy near here',e:'Is there + singular…?'},
{t:'order',q:'Não há autocarros ao domingo.',w:'There aren\'t any buses on Sunday',e:'There aren\'t any + plural.'},
{t:'write',q:'Descreve a tua escola ou o teu bairro (5 frases ou mais).',min:35,need:[{l:'Usa there is',r:"there is|there's"},{l:'Usa there are',r:'there are'},{l:'Uma negativa (there isn\'t / aren\'t)',r:"there isn't|there aren't|there is not|there are not|there are no|there is no"},{l:'some / any / a lot of',r:'\\b(some|any|a lot of)\\b'}],starters:['There is','There are','There isn\'t','There aren\'t any','There are a lot of','My school has'],model:'My school is in Cacuaco. It is not very big, but it is nice. There are 15 classrooms and there is a library. There is also a small playground. There are a lot of students, about 600. There isn\'t a swimming pool and there aren\'t any computers in the classrooms, but there is a computer room.',e:'Repara como alternamos there is / there are e juntamos uma negativa.'}
]},

/* ------------------------------------------------------------------ */
{id:'objpos',g:G,name:'Pronomes objeto e possessivos',sub:'me, him, them · my/mine · \'s · whose · myself',
L:[
{h:'Sujeito ou objeto?',p:'O <b>sujeito</b> faz a ação e vem antes do verbo. O <b>objeto</b> recebe a ação: vem depois do verbo ou de uma preposição (to, with, for, at, about…).<table><tr><th>Sujeito</th><th>Objeto</th><th>Exemplo</th></tr><tr><td>I</td><td>me</td><td>She helps me.</td></tr><tr><td>you</td><td>you</td><td>I love you.</td></tr><tr><td>he</td><td>him</td><td>Call him.</td></tr><tr><td>she</td><td>her</td><td>I know her.</td></tr><tr><td>it</td><td>it</td><td>Look at it.</td></tr><tr><td>we</td><td>us</td><td>Come with us.</td></tr><tr><td>they</td><td>them</td><td>I take them everywhere.</td></tr></table>',ex:[['Can you help me, please?','Podes ajudar-me, por favor?'],['I saw them at the market.','Vi-os no mercado.'],['This present is for her.','Este presente é para ela.']],t:'Depois de let, with, for, to, between → sempre objeto: "between you and me", "Let him help you".'},
{h:'Possessivo com nome × sozinho',p:'<table><tr><th>Com nome a seguir</th><th>Sozinho (sem nome)</th></tr><tr><td>my book</td><td>It\'s mine.</td></tr><tr><td>your bag</td><td>It\'s yours.</td></tr><tr><td>his car</td><td>It\'s his.</td></tr><tr><td>her pen</td><td>It\'s hers.</td></tr><tr><td>our house</td><td>It\'s ours.</td></tr><tr><td>their dog</td><td>It\'s theirs.</td></tr></table>',ex:[['This is my phone. That one is yours.','Este é o meu telemóvel. Aquele é o teu.'],['Their house is bigger than ours.','A casa deles é maior que a nossa.']],t:'his / her concordam com o DONO, não com a coisa: "Maria and her brother" (o irmão da Maria = her).'},
{h:'Possessivo com \'s e whose',p:'Para pessoas e animais: <b>nome + \'s</b>. Plural acabado em s: só <b>\'</b>. Para perguntar de quem é: <b>Whose…?</b>',ex:[['This is Diana\'s notebook.','Este é o caderno da Diana.'],['The teachers\' room is upstairs.','A sala dos professores é lá em cima.'],['Whose bag is this? — It\'s John\'s.','De quem é esta mochila? — É do John.']]},
{h:'Bónus: myself, yourself…',p:'Pronomes reflexos: a ação volta para o próprio sujeito. <b>myself, yourself, himself, herself, itself, ourselves, yourselves, themselves</b>.',ex:[['I made it myself.','Fui eu que fiz (sozinho).'],['Enjoy yourselves!','Divirtam-se!']]}
],
Q:[
{t:'mc',q:'Can you help ___?',o:['I','me','my'],a:1,e:'Depois do verbo → me.'},
{t:'mc',q:'I don\'t know ___. Who is she?',o:['she','her','hers'],a:1,e:'Objeto de she → her.'},
{t:'mc',q:'Come with ___ to the party!',o:['we','us','our'],a:1,e:'Depois de with → us.'},
{t:'mc',q:'Where are my keys? I can\'t find ___.',o:['they','them','their'],a:1,e:'keys (plural), objeto → them.'},
{t:'mc',q:'John is my friend. I play football with ___.',o:['he','him','his'],a:1,e:'Depois de with → him.'},
{t:'mc',q:'This isn\'t your bag. It\'s ___.',o:['my','mine','me'],a:1,e:'Sem nome → mine.'},
{t:'mc',q:'Maria lives with ___ brother.',o:['his','her','hers'],a:1,e:'O irmão da Maria → her.'},
{t:'mc',q:'Paulo lives with ___ sister.',o:['his','her','him'],a:0,e:'A irmã do Paulo → his (o dono é ele).'},
{t:'mc',q:'___ book is this? — It\'s Rose\'s.',o:['Who','Whose','Who\'s'],a:1,e:'De quem → Whose.'},
{t:'mc',q:'The ___ room is on the first floor. (vários professores)',o:['teacher\'s','teachers\'','teachers'],a:1,e:'Plural com s → s\'.'},
gap('This is ___ (Diana) notebook.',[['Diana\'s']],'nome + \'s.'),
gap('I made this cake ___ (eu mesmo).',['myself'],'myself = eu mesmo.'),
gap('Our car is old. ___ is new. (o deles)',['Theirs'],'Sem nome → theirs.'),
gap('Let ___ (he) help you.',['him'],'Depois de let → him.'),
{t:'order',q:'De quem é este telemóvel?',w:'Whose phone is this',e:'Whose + nome + is this?'},
{t:'order',q:'Ela telefona-me todos os dias.',w:'She calls me every day',e:'sujeito she, objeto me.'},
{t:'type',q:'Corrige: "Me and my sister live in Luanda."',pre:'Me and my sister live in Luanda.',a:['My sister and I live in Luanda.','I and my sister live in Luanda.'],e:'Sujeito → I. Por educação diz-se "My sister and I".'}
]},

/* ------------------------------------------------------------------ */
{id:'presc',g:G,name:'Present continuous',sub:'am / is / are + -ing: o que está a acontecer agora',
L:[
{h:'A forma',p:'<b>am / is / are + verbo-ing</b>.<table><tr><th>Afirmativa</th><th>Negativa</th><th>Pergunta</th></tr><tr><td>I am working</td><td>I\'m not working</td><td>Am I working?</td></tr><tr><td>He / She / It is working</td><td>isn\'t working</td><td>Is she working?</td></tr><tr><td>You / We / They are working</td><td>aren\'t working</td><td>Are they working?</td></tr></table>Respostas curtas: <b>Yes, I am. / No, she isn\'t. / Yes, they are.</b>',ex:[['I am studying English now.','Estou a estudar inglês agora.'],['She isn\'t watching TV.','Ela não está a ver TV.'],['Are you listening to me?','Estás a ouvir-me?']]},
{h:'Como escrever o -ing',p:'<table><tr><th>Regra</th><th>Exemplo</th></tr><tr><td>Normal: + ing</td><td>work → working, play → playing</td></tr><tr><td>Termina em e: tira o e</td><td>make → making, write → writing, come → coming</td></tr><tr><td>Consoante + vogal + consoante (curto): dobra</td><td>run → running, sit → sitting, swim → swimming, stop → stopping</td></tr><tr><td>Termina em ie: → ying</td><td>lie → lying, die → dying</td></tr><tr><td>ee, y, w, x: só + ing</td><td>see → seeing, study → studying, snow → snowing</td></tr></table>',ex:[['The children are swimming.','As crianças estão a nadar.'],['He is writing an email.','Ele está a escrever um email.']]},
{h:'Simple ou continuous?',p:'<b>Present simple</b>: rotinas, hábitos, factos. Pistas: <b>every day, usually, always, often, never, on Mondays</b>.<br><b>Present continuous</b>: agora, temporário. Pistas: <b>now, right now, at the moment, today, Look!, Listen!</b>',ex:[['I usually walk to school, but today I am taking the bus.','Normalmente vou a pé, mas hoje vou de autocarro.'],['Look! It is raining.','Olha! Está a chover.'],['She works in a hospital. Right now she is sleeping.','Ela trabalha num hospital. Agora está a dormir.']],t:'Verbos de estado não vão para -ing: know, like, love, want, need, understand, believe, prefer. "I know" (não "I am knowing").'},
{h:'Planos para o futuro',p:'O present continuous também serve para <b>planos já combinados</b>, com uma expressão de tempo futuro.',ex:[['I am meeting Diana tomorrow.','Vou encontrar-me com a Diana amanhã.'],['We are travelling to Benguela next week.','Vamos viajar para Benguela na próxima semana.']]}
],
Q:[
{t:'mc',q:'Look! The children ___ in the playground.',o:['play','are playing','plays'],a:1,e:'Look! → agora → are playing.'},
{t:'mc',q:'I ___ TV at the moment.',o:['watch','am watching','watching'],a:1,e:'at the moment → am + ing. Não esqueças o am!'},
{t:'mc',q:'She usually ___ to work, but today she ___ the bus.',o:['walks / is taking','is walking / takes','walk / taking'],a:0,e:'usually → simple; today → continuous.'},
{t:'mc',q:'___ you listening to me?',o:['Do','Are','Is'],a:1,e:'Pergunta: Are + you + ing.'},
{t:'mc',q:'Qual está correta?',o:['I am knowing the answer.','I know the answer.','I knowing the answer.'],a:1,e:'know é verbo de estado: não vai para -ing.'},
{t:'mc',q:'Is it raining? — No, it ___.',o:['doesn\'t','isn\'t','not'],a:1,e:'Resposta curta: No, it isn\'t.'},
gap('make → ___',[['making']],'Termina em e: tira o e.'),
gap('run → ___',[['running']],'Curto C+V+C: dobra o n.'),
gap('swim → ___',[['swimming']],'Dobra o m.'),
gap('lie → ___',[['lying']],'ie → ying.'),
gap('study → ___',[['studying']],'y mantém-se: studying.'),
gap('Be quiet! The baby ___ (sleep).',[['is sleeping','\'s sleeping']],'Agora → is sleeping.'),
gap('We ___ (not / work) today. It\'s a holiday.',[['aren\'t working','are not working','\'re not working']],'Negativa: aren\'t + ing.'),
gap('What ___ you ___ (do) right now?',['are','doing'],'Pergunta: What + are + you + doing?'),
{t:'order',q:'Eu estou a estudar inglês agora.',w:'I am studying English now',e:'am + -ing.'},
{t:'order',q:'O que é que ela está a fazer?',w:'What is she doing',e:'Wh- + is + sujeito + ing.'},
{t:'write',q:'Olha à tua volta: escreve 4 frases sobre o que as pessoas estão a fazer agora.',min:20,need:[{l:'am / is / are + -ing',r:"\\b(am|is|are|'m|'s|'re) \\w+ing\\b"},{l:'Uma negativa (isn\'t / aren\'t / I\'m not + -ing)',r:"(isn't|aren't|'m not|am not|is not|are not) \\w+ing"},{l:'Uma pista de tempo (now / at the moment / right now)',r:'\\b(now|at the moment)\\b'}],starters:['Right now,','I am','My mother is','My friends are','isn\'t','At the moment'],model:'Right now I am sitting in my room and I am studying English. My mother is cooking dinner. My little brothers are playing football outside. My father isn\'t watching TV at the moment, he is reading the newspaper.',e:'am/is/are + -ing, com pistas de tempo.'}
]},

/* ------------------------------------------------------------------ */
{id:'pastv',g:G,name:'Verbos no passado (lista completa)',sub:'Todos os irregulares + regulares: decorar e treinar',
L:[
{h:'Como decorar',p:'1. Aprende 10 por dia em voz alta: <b>go – went – gone</b>.<br>2. Agrupa por som: <b>bring / buy / think / teach / catch → -ought / -aught</b>; <b>sing / drink / swim / begin → i-a-u</b>; <b>put / cut / let / shut / hurt → não mudam</b>.<br>3. Faz frases sobre o teu dia de ontem: "Yesterday I <b>woke</b> up, <b>had</b> breakfast and <b>went</b> to school."',ex:[['bought, brought, thought, taught, caught','os -ought / -aught'],['drink – drank – drunk','grupo i-a-u'],['put – put – put','não muda']]},
{h:'Tabela dos irregulares',p:'A coluna do meio é a que usas no Past simple.'+irregTable},
{h:'Regulares: + ed',p:'Regras: + ed; e → + d; consoante + y → ied; curto C+V+C dobra (stop → stopped).'+regTable,t:'Pronúncia do -ed: /t/ worked, /d/ played, /ɪd/ só depois de t ou d: wanted, needed.'}
],
gen:() => irregularQuestions(12),
Q:[]},

/* ------------------------------------------------------------------ */
{id:'pastc',g:G,name:'Past continuous',sub:'was / were + -ing: o que estava a acontecer',
L:[
{h:'A forma',p:'<b>was / were + verbo-ing</b>.<table><tr><th>Afirmativa</th><th>Negativa</th><th>Pergunta</th></tr><tr><td>I / He / She / It was working</td><td>wasn\'t working</td><td>Was she working?</td></tr><tr><td>You / We / They were working</td><td>weren\'t working</td><td>Were they working?</td></tr></table>',ex:[['At 8 o\'clock I was having dinner.','Às 8 horas eu estava a jantar.'],['They were playing football.','Eles estavam a jogar futebol.'],['Were you sleeping?','Estavas a dormir?']]},
{h:'Quando se usa',p:'1. Ação <b>em progresso num momento do passado</b>: At 9 pm yesterday I was studying.<br>2. Ação longa <b>interrompida</b> por outra curta (past simple): I was walking home <b>when</b> it started to rain.<br>3. Duas ações ao mesmo tempo, com <b>while</b>: While I was cooking, she was cleaning.',ex:[['I was walking home when I saw John.','Ia a caminho de casa quando vi o John.'],['While my mother was cooking, I was doing my homework.','Enquanto a minha mãe cozinhava, eu fazia os trabalhos.'],['What were you doing when the phone rang?','O que estavas a fazer quando o telefone tocou?']],t:'when + ação curta (past simple); while + ação longa (past continuous).'},
{h:'Past simple × past continuous',p:'<b>Past simple</b> = ação completa, curta, ou uma sequência (I got up, had a shower and left). <b>Past continuous</b> = o "cenário" que estava a decorrer.',ex:[['I was sleeping when the alarm rang.','Estava a dormir quando o despertador tocou.'],['It was raining, so we stayed at home.','Estava a chover, por isso ficámos em casa.']]}
],
Q:[
{t:'mc',q:'At 8 pm yesterday I ___ dinner.',o:['had','was having','am having'],a:1,e:'Em progresso num momento do passado → was having.'},
{t:'mc',q:'They ___ football when it started to rain.',o:['were playing','was playing','played'],a:0,e:'they → were + ing.'},
{t:'mc',q:'I was walking home when I ___ John.',o:['was seeing','saw','see'],a:1,e:'Ação curta que interrompe → past simple.'},
{t:'mc',q:'___ my mother was cooking, I was doing my homework.',o:['When','While','During'],a:1,e:'Duas ações longas ao mesmo tempo → while.'},
{t:'mc',q:'What ___ you doing at 10 o\'clock last night?',o:['was','were','did'],a:1,e:'you → were.'},
{t:'mc',q:'She ___ sleeping when I called. She was awake.',o:['wasn\'t','weren\'t','didn\'t'],a:0,e:'she → wasn\'t.'},
gap('I ___ (study) when the lights went out.',[['was studying']],'I → was + studying.'),
gap('We ___ (watch) TV at 9 o\'clock.',[['were watching']],'we → were + watching.'),
gap('He ___ (run) when he fell.',[['was running']],'Dobra o n: running.'),
gap('While I ___ (cook), the phone ___ (ring).',[['was cooking'],['rang']],'Longa: was cooking; curta: rang (ring → rang).'),
gap('___ it raining when you left?',['Was'],'it → Was.'),
{t:'order',q:'Eu estava a dormir quando o telefone tocou.',w:'I was sleeping when the phone rang',e:'was + ing … when + past simple.'},
{t:'order',q:'O que estavas a fazer?',w:'What were you doing',e:'What + were + you + doing?'},
{t:'write',q:'Conta o que estavas a fazer ontem às 8 da noite e o que aconteceu (3 a 5 frases).',min:25,need:[{l:'was / were + -ing',r:"\\b(was|were) \\w+ing\\b"},{l:'when ou while',r:'\\b(when|while)\\b'},{l:'Um verbo no past simple',r:'\\b(went|came|called|rang|saw|started|arrived|said|got|had|heard|\\w+ed)\\b'}],starters:['Yesterday at 8 pm I was','while','when','suddenly','My sister was'],model:'Yesterday at 8 pm I was doing my homework in my room. My mother was cooking and my brothers were watching TV. Suddenly the lights went out. While we were looking for a candle, my father arrived with a torch.',e:'was/were + -ing para o cenário, past simple para o que aconteceu.'}
]},

/* ------------------------------------------------------------------ */
{id:'verbs',g:G,name:'Conjugador de verbos',sub:'100 verbos em 6 tempos: escolhe um verbo e vê tudo',
tool:'conj',
L:[
{h:'Os tempos verbais num relance',p:'<table><tr><th>Tempo</th><th>Fórmula</th><th>Exemplo</th></tr><tr><td>Present simple</td><td>verbo (+s com he/she/it)</td><td>She works.</td></tr><tr><td>Present continuous</td><td>am/is/are + -ing</td><td>She is working.</td></tr><tr><td>Past simple</td><td>verbo-ed / irregular</td><td>She worked. She went.</td></tr><tr><td>Past continuous</td><td>was/were + -ing</td><td>She was working.</td></tr><tr><td>Future</td><td>will + verbo</td><td>She will work.</td></tr><tr><td>Present perfect</td><td>have/has + particípio</td><td>She has worked.</td></tr></table>Usa o conjugador acima: escolhe qualquer verbo e ouve todas as formas.',ex:[['I go to school every day.','Present simple'],['I am going to school now.','Present continuous'],['I went to school yesterday.','Past simple'],['I was going to school when I saw her.','Past continuous'],['I will go to school tomorrow.','Future'],['I have been to Lisbon.','Present perfect']]}
],
gen:() => verbQuestions(12),
Q:[]},

/* ------------------------------------------------------------------ */
{id:'dirs',g:C,name:'Give directions',sub:'Pedir e dar direções, preposições de lugar, com mapa',
L:[
{h:'Pedir direções',p:'Começa sempre com <b>Excuse me</b>.',ex:[['Excuse me, how do I get to the hospital?','Desculpe, como chego ao hospital?'],['Excuse me, where is the nearest bank?','Desculpe, onde fica o banco mais próximo?'],['Is there a pharmacy near here?','Há alguma farmácia aqui perto?'],['Is it far from here?','Fica longe daqui?'],['Could you repeat that, please?','Pode repetir, por favor?']]},
{h:'Dar direções',p:'<table><tr><th>Inglês</th><th>Português</th></tr><tr><td>⬆️ Go straight on / Go along Main Street</td><td>Siga em frente / ao longo da rua</td></tr><tr><td>⬅️ Turn left / ➡️ Turn right</td><td>Vire à esquerda / à direita</td></tr><tr><td>Take the first / second street on the left</td><td>Apanhe a primeira / segunda à esquerda</td></tr><tr><td>Go past the bank</td><td>Passe o banco</td></tr><tr><td>Cross the road</td><td>Atravesse a rua</td></tr><tr><td>at the traffic lights / at the roundabout</td><td>nos semáforos / na rotunda</td></tr><tr><td>It\'s on your left / on your right</td><td>Fica à sua esquerda / direita</td></tr></table>',ex:[['Go straight on and turn left at the traffic lights.','Siga em frente e vire à esquerda nos semáforos.'],['Take the second street on the right.','Apanhe a segunda rua à direita.'],['Go past the school. The library is on your left.','Passe a escola. A biblioteca fica à sua esquerda.']]},
{h:'Onde fica? Preposições de lugar',p:'<table><tr><td><b>next to</b> = ao lado de</td><td><b>opposite</b> = em frente (do outro lado da rua)</td></tr><tr><td><b>between</b> X and Y = entre</td><td><b>on the corner of</b> = na esquina de</td></tr><tr><td><b>in front of</b> = à frente de</td><td><b>behind</b> = atrás de</td></tr><tr><td><b>near</b> = perto de</td><td><b>far from</b> = longe de</td></tr></table>Olha para o mapa: estás no 📍 e caminhas para a direita (para leste). O lado de cima fica <b>à tua esquerda</b> e o de baixo <b>à tua direita</b>.',map:true,ex:[['The bank is opposite the supermarket.','O banco fica em frente ao supermercado.'],['The post office is next to the cinema.','Os correios ficam ao lado do cinema.'],['The café is on the corner of Main Street and First Street.','O café fica na esquina da Main Street com a First Street.']]},
{h:'Diálogo modelo',p:'Ouve e repete os dois papéis.',map:true,ex:[['Excuse me, how do I get to the library?','Desculpe, como chego à biblioteca?'],['Go straight on along Main Street and cross First Street.','Siga em frente pela Main Street e atravesse a First Street.'],['The library is on your left, next to the school.','A biblioteca fica à sua esquerda, ao lado da escola.'],['It\'s opposite the cinema. You can\'t miss it!','Fica em frente ao cinema. Não tem como errar!'],['Thank you very much!','Muito obrigado!']]}
],
Q:[
{t:'mc',map:true,q:'Go straight on. Cross First Street. It\'s on your left, next to the library. What is it?',o:['the school','the post office','the cinema'],a:0,e:'Depois da First Street, do lado esquerdo (em cima): school e library.'},
{t:'mc',map:true,q:'Go straight on. It\'s the first building on your right. What is it?',o:['the bank','the supermarket','the pharmacy'],a:1,e:'À direita = lado de baixo. O primeiro é o supermarket.'},
{t:'mc',map:true,q:'Go straight on, past First Street and Second Street. It\'s on your right. What is it?',o:['the hospital','the park','the cinema'],a:1,e:'Depois das duas ruas, à direita (em baixo): park.'},
{t:'mc',map:true,q:'Where is the café?',o:['It\'s on the corner of Main Street and First Street.','It\'s opposite the cinema.','It\'s next to the hospital.'],a:0,e:'O café está mesmo na esquina com a First Street.'},
{t:'mc',map:true,q:'The cinema is ___ the library.',o:['next to','opposite','between'],a:1,e:'Do outro lado da rua, frente a frente → opposite.'},
{t:'mc',map:true,q:'The post office is ___ the cinema.',o:['next to','opposite','behind'],a:0,e:'Mesmo lado, encostados → next to.'},
{t:'mc',map:true,q:'The pharmacy is ___ the supermarket and First Street.',o:['between','opposite','in front of'],a:0,e:'entre X and Y → between.'},
{t:'mc',map:true,q:'How do I get to the hospital?',o:['Go straight on, past two streets. It\'s on your left.','Turn right at First Street.','It\'s the first building on your left.'],a:0,e:'Hospital: depois das duas ruas, em cima = esquerda.'},
gap('The bank is opposite the ___.',['supermarket'],'Olha para o mapa: bank (em cima) e supermarket (em baixo) estão frente a frente.',{map:true}),
{t:'mc',q:'⬅️ = ?',o:['Turn left','Turn right','Go straight on'],a:0,e:'left = esquerda.'},
{t:'mc',q:'"Siga em frente" em inglês:',o:['Go straight on','Go past','Turn around'],a:0,e:'Go straight on.'},
{t:'mc',q:'Take the ___ street on the left. (2.ª)',o:['two','second','twice'],a:1,e:'Ordinal: first, second, third.'},
gap('Is there a bank ___ here?',['near'],'near here = aqui perto.'),
gap('It\'s ___ the corner of King Street.',['on'],'on the corner of.'),
gap('Turn left ___ the traffic lights.',['at'],'at the traffic lights / at the roundabout.'),
{t:'listen',say:'Go straight on and take the second street on the left.',q:'O que ouviste?',o:['Go straight on and take the second street on the left.','Go straight on and take the first street on the right.','Turn left and go past the second street.'],a:0,e:'second … on the left.'},
{t:'order',q:'Desculpe, como chego à estação?',w:'Excuse me how do I get to the station',e:'Excuse me, how do I get to…?'},
{t:'order',q:'Vire à direita nos semáforos.',w:'Turn right at the traffic lights',e:'Turn right at…'},
{t:'write',q:'Explica a um turista como ir da tua casa até à loja ou escola mais próxima.',min:25,need:[{l:'Go straight on / go along',r:'go straight|go along|walk along'},{l:'Turn left / right',r:'turn (left|right)'},{l:'Uma preposição de lugar (next to, opposite, between, on the corner)',r:'next to|opposite|between|on the corner|in front of|behind|near'},{l:'on your left / right',r:'on your (left|right)'}],starters:['Go straight on','Turn left','Turn right','Take the first street on the','It\'s on your left,','next to','opposite'],model:'From my house, go straight on along the main road for about five minutes. At the roundabout, turn right. Take the second street on the left and go past the church. The school is on your right, next to a small pharmacy and opposite the market.',e:'Sequência de passos + localização final com uma preposição.'}
]},

/* ------------------------------------------------------------------ */
{id:'talk',g:C,name:'Debates e opiniões',sub:'Dar opinião, concordar, argumentar e escrever um parágrafo',
L:[
{h:'Dar a tua opinião',p:'Nunca comeces só com "Yes" ou "No". Usa uma destas frases:',ex:[['I think (that) homework is important.','Acho que os trabalhos de casa são importantes.'],['In my opinion, students must wear a uniform.','Na minha opinião, os alunos devem usar uniforme.'],['I believe that phones are useful in class.','Acredito que os telemóveis são úteis na aula.'],['Personally, I prefer living in a big city.','Pessoalmente, prefiro viver numa cidade grande.'],['I don\'t think it\'s a good idea.','Não acho que seja boa ideia.']],t:'Em inglês diz-se "I don\'t think it is good" (não "I think it isn\'t good").'},
{h:'Concordar e discordar',p:'Discordar com educação é a chave de um bom debate.',ex:[['I agree with you.','Concordo contigo.'],['That\'s true, but…','Isso é verdade, mas…'],['I see your point, but I disagree.','Percebo o teu ponto, mas discordo.'],['I\'m not sure about that.','Não tenho a certeza disso.'],['Exactly! / Absolutely!','Exatamente! / Sem dúvida!']],t:'Diz "I agree" (não "I am agree").'},
{h:'Dar razões e exemplos',p:'Uma opinião sem razão não convence. Junta <b>because</b> (porque), <b>so</b> (por isso), <b>for example / such as</b> (por exemplo).',ex:[['Homework is important because it helps us practise.','…porque nos ajuda a praticar.'],['I was tired, so I went to bed early.','Estava cansado, por isso fui deitar-me cedo.'],['Some homework is fun, for example projects and videos.','Alguns trabalhos são divertidos, por exemplo projetos e vídeos.']]},
{h:'Contrastar e organizar',p:'<b>but</b> (mas), <b>however</b> (no entanto), <b>on the other hand</b> (por outro lado), <b>although</b> (embora). Para organizar: <b>Firstly, Secondly, Finally, In conclusion</b>.',ex:[['On the one hand, phones are useful. On the other hand, they distract students.','Por um lado… Por outro lado…'],['Although homework takes time, it is useful.','Embora leve tempo, é útil.'],['In conclusion, I think homework is important.','Em conclusão, acho que…']]},
{h:'Como escrever um parágrafo de opinião',p:'<table><tr><th>Parte</th><th>Frase-chave</th></tr><tr><td>1. Opinião</td><td>In my opinion, …</td></tr><tr><td>2. Razão 1 + exemplo</td><td>Firstly, … because … For example, …</td></tr><tr><td>3. Razão 2</td><td>Secondly, …</td></tr><tr><td>4. O outro lado</td><td>However, some people think …</td></tr><tr><td>5. Conclusão</td><td>In conclusion, …</td></tr></table>',ex:[['In my opinion, homework is important.','1. Opinião'],['Firstly, it helps us practise what we learn in class.','2. Razão'],['However, too much homework is stressful.','4. O outro lado'],['In conclusion, homework is useful, but teachers should not give too much.','5. Conclusão']]},
{h:'Temas para debater (com argumentos)',p:'<table><tr><th>Tema</th><th>A favor</th><th>Contra</th></tr><tr><td>Do you think homework is important? (EX13)</td><td>practise, prepare for exams, learn to work alone</td><td>stressful, no free time, too much</td></tr><tr><td>Students must wear a uniform.</td><td>everybody is equal, cheaper, safe</td><td>no freedom, uncomfortable</td></tr><tr><td>Phones in class</td><td>dictionary, research, videos</td><td>distract, cheating, noise</td></tr><tr><td>City or countryside?</td><td>there are jobs, hospitals, shops</td><td>there is traffic, noise, pollution</td></tr></table>',ex:[['Students must wear a uniform because everybody is equal.','Uniforme: a favor'],['Students mustn\'t use phones in class because they distract them.','Telemóveis: contra'],['There is more traffic in the city, but there are more jobs.','Cidade: os dois lados']]}
],
Q:[
{t:'mc',q:'Qual é a forma correta?',o:['I am agree with you.','I agree with you.','I agreeing with you.'],a:1,e:'agree é verbo: I agree.'},
{t:'mc',q:'___ my opinion, school is important.',o:['On','In','For'],a:1,e:'In my opinion.'},
{t:'mc',q:'I stayed at home ___ I was sick.',o:['because','so','but'],a:0,e:'Razão → because.'},
{t:'mc',q:'I was sick, ___ I stayed at home.',o:['because','so','although'],a:1,e:'Consequência → so.'},
{t:'mc',q:'Phones are useful. ___, they can distract students.',o:['However','Because','For example'],a:0,e:'Contraste → However.'},
{t:'mc',q:'Para fechar um texto de opinião:',o:['Firstly,','In conclusion,','For example,'],a:1,e:'In conclusion.'},
{t:'mc',q:'Discordar com educação:',o:['You are wrong!','I see your point, but I disagree.','No.'],a:1,e:'Reconhece o outro e depois discorda.'},
{t:'mc',q:'"Não acho que seja boa ideia."',o:['I think it isn\'t a good idea.','I don\'t think it\'s a good idea.','I not think it\'s a good idea.'],a:1,e:'Em inglês nega-se o think.'},
gap('___ homework takes time, it is useful. (embora)',['Although'],'although = embora.'),
gap('Some homework is fun, ___ example projects.',['for'],'for example.'),
gap('On the one hand… On the other ___…',['hand'],'on the other hand = por outro lado.'),
{t:'order',q:'Na minha opinião, os trabalhos de casa são importantes.',w:'In my opinion homework is important',e:'In my opinion + frase.'},
{t:'order',q:'Concordo contigo, mas…',w:'I agree with you but',e:'I agree with you.'},
{t:'order',q:'Percebo o teu ponto, mas discordo.',w:'I see your point but I disagree',e:'Discordar com educação.'},
{t:'write',q:'EX13 Discussion: Do you think homework is important? What kind of homework do you like?',min:45,need:[{l:'Dar opinião (I think / In my opinion)',r:'\\b(i think|in my opinion|i believe|personally)\\b'},{l:'Uma razão com because',r:'\\bbecause\\b'},{l:'Um exemplo (for example / such as)',r:'for example|such as|for instance'},{l:'O outro lado (but / however / on the other hand)',r:'\\b(but|however|on the other hand|although)\\b'},{l:'Diz que tipo de trabalho gostas (I like…)',r:'\\bi (like|love|enjoy|prefer)\\b'}],starters:['In my opinion,','I think','because','For example,','However,','I like','In conclusion,'],model:'In my opinion, homework is important because it helps us practise what we learn in class. For example, when I write sentences with must and have to at home, I remember them better in the test. However, too much homework is stressful, because we also need free time. I like homework that is creative, such as projects, videos or reading a short story. In conclusion, homework is useful, but teachers shouldn\'t give too much.',e:'Opinião → razão → exemplo → outro lado → conclusão.'},
{t:'write',q:'Debate: "Students must wear a uniform." Concordas? Dá duas razões.',min:40,need:[{l:'Opinião clara (I agree / I disagree / I think)',r:'\\b(i agree|i disagree|i think|in my opinion|i don\'t think)\\b'},{l:'Duas razões (because / firstly / secondly)',r:'\\b(because|firstly|secondly|first of all)\\b'},{l:'must / have to',r:"\\b(must|mustn't|have to|has to|don't have to)\\b"},{l:'Conclusão',r:'in conclusion|to sum up|that\'s why|so'}],starters:['I agree that','I disagree because','Firstly,','Secondly,','have to','In conclusion,'],model:'I agree that students must wear a uniform. Firstly, everybody looks the same, so poor students don\'t feel different. Secondly, parents don\'t have to buy a lot of clothes, because the uniform is cheaper. On the other hand, some students say they can\'t show their personality. In conclusion, I think uniforms are a good idea.',e:'Junta a gramática do exame (must / have to) com a estrutura de opinião.'},
{t:'write',q:'Debate: "Is it better to live in a big city or in the countryside?" Usa there is / there are.',min:40,need:[{l:'Opinião',r:'\\b(i think|in my opinion|i prefer|i believe|personally)\\b'},{l:'there is / there are',r:"there is|there are|there's"},{l:'Comparativo (bigger, more…, better)',r:'\\b(\\w+er than|more \\w+|better|worse)\\b'},{l:'Contraste (but / however)',r:'\\b(but|however|on the other hand|although)\\b'}],starters:['Personally, I prefer','In the city there are','In the countryside there is','However,','is quieter than','In conclusion,'],model:'Personally, I prefer living in a big city. In the city there are more jobs, schools and hospitals, and there is always something to do. However, there is a lot of traffic and the air is more polluted. The countryside is quieter and cheaper than the city, but there aren\'t many jobs. In conclusion, I think the city is better for young people.',e:'there is/are + comparativos + contraste.'}
]}
];
