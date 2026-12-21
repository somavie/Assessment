/* Conteúdo das lições e perguntas.
   Os módulos do Exame 13 seguem a ficha EX13 (Unit 13 · Assessment Prep) exercício a exercício.
   Perguntas com x:true são da ficha (modo "Ficha"); as restantes são treino extra. */
import { picQuestions, CONTAINERS, SCHOOL, PLACES, PICS } from "@/components/Pictures";
import { MORE_MODULES } from "./more";
import { UNIT_MODULES } from "./units";
import { UNIT14_MODULES } from "./unit14";

// marca perguntas como exercício da ficha, com a secção e a instrução original
const X = (sec, ins, items) => items.map((q) => ({ ...q, x: true, sec, ins }));
const gap = (q, a, e, extra = {}) => ({ t: 'gap', q, a: a.map((g) => (Array.isArray(g) ? g : [g])), e, ...extra });

const BANK_CONT = ['bowl', 'box', 'bottle', 'jar', 'jug', 'packet', 'tub', 'tube', 'carton', 'can', 'tin'];
const BANK_MODAL = ['must', "mustn't", 'have to', "don't have to"];
const BANK_READ = ['student', 'teacher', 'boy', 'girl', 'school bag', 'crayons', 'white board', 'desk', 'chair', 'table', 'pencil', 'book', 'ruler', 'lunch box', 'playground', 'ball', 'apple', 'banana', 'car', 'one', 'color', 'number', 'two', 'big', 'small', 'yellow', 'blue', 'marker', 'library', 'music room', 'keyboard', 'computer room'];
const BANK_LISTEN = ['links', 'appointment', 'know', 'assignment', 'test', 'term'];

const READ_P = 'My name is Rose. Today is my first day of school. I am a new student. My father drives me to school in the car. I have a blue school bag. There is a book, a pencil, a ruler and some crayons in my school bag. My lunch box is yellow. I have an apple and a banana in my lunch box. I like fruit. I am in classroom number two. It is big and has a white board. The teacher has a desk and a chair. I have a chair also. My teacher is very nice. I have to listen to the teacher and I have to be quiet when she speaks. My teacher tells me to sit next to the boy. His name is John. There are 20 students in my class. My school has different rooms. There are 15 classrooms, a library, a computer room and a music room. There is also a small playground with swings and a slide. I play with all the girls and boys. I only play in the playground, not in the classroom. I like my new school.';

const LISTEN_P = 'Student: Excuse me, Ms Henderson? Teacher: Yes, Diana. How can I help you? Student: I\'m sorry, but I can\'t come to class next Wednesday. I have a doctor\'s appointment. Teacher: OK. Thanks for letting me know. Student: Is there anything to do at home? Teacher: Let me just check my notebook. OK, first of all, you need to read chapters 17, 19 and 20 in the book. There are also some articles and a video to watch. Those are online. I\'ll post the links online in the usual place. Student: Chapters 17 to 20. Teacher: Yes, except chapter 18. Chapters 17, 19 and 20. Student: Ah, OK. Is there a deadline? Teacher: Yes, this Friday. But there\'s something else. I was going to give you all a practice test. Student: A practice test? Teacher: Yes, to help people prepare for the mid-term exam. Student: Ah. All right. Teacher: Don\'t worry, I can send you the practice test by email on Wednesday. Can you send it to me before Friday? Student: Sure, no problem. Teacher: And don\'t forget to bring a certificate from the doctor to the office. Student: Thanks, Ms Henderson! I\'ll do that. Teacher: You\'re welcome, Diana. Take care.';

const EXAM_MODULES = [
{id:'cont',g:'Exame 13 · Secção A · Vocabulário',name:'Containers',sub:'Picture matching e gap fill: bottle, jar, can, tin, tube, tub…',
L:[
{h:'Os 11 recipientes',p:'No exame aparecem fotografias e tens de <b>escrever</b> o nome por baixo. Vira os cartões, ouve a pronúncia e repete em voz alta.<table><tr><th>Palavra</th><th>Português</th><th>O que leva</th></tr><tr><td>bottle</td><td>garrafa</td><td>water, wine</td></tr><tr><td>jar</td><td>frasco de vidro</td><td>jam, honey</td></tr><tr><td>can</td><td>lata (metal)</td><td>cold drinks</td></tr><tr><td>tin</td><td>lata (metal)</td><td>beans, tuna</td></tr><tr><td>packet</td><td>pacote / saqueta</td><td>sugar, sweetener</td></tr><tr><td>jug</td><td>jarro</td><td>servir bebidas</td></tr><tr><td>carton</td><td>pacote de cartão</td><td>milk, juice</td></tr><tr><td>box</td><td>caixa</td><td>mudanças, lettuce</td></tr><tr><td>tube</td><td>tubo, bisnaga</td><td>toothpaste</td></tr><tr><td>tub</td><td>pote de plástico</td><td>butter, ice cream</td></tr><tr><td>bowl</td><td>tigela</td><td>soup, salad</td></tr></table>',ex:[['a bottle of water','uma garrafa de água'],['a jar of jam','um frasco de doce'],['a can of Coke','uma lata de Coca-Cola'],['a tin of tuna','uma lata de atum'],['a carton of milk','um pacote de leite'],['a tube of toothpaste','um tubo de pasta de dentes'],['a tub of ice cream','um pote de gelado'],['a box of lettuce','uma caixa de alface']],t:'Armadilhas: tube (toothpaste) ≠ tub (butter). carton = cartão, para líquidos; box = caixa.'},
{h:'Pistas nas frases do exame',p:'No exercício 2 (gap fill) cada frase tem uma <b>palavra-pista</b>. Encontra a pista e a resposta sai sozinha.<table><tr><th>Se a frase fala de…</th><th>Escreve</th></tr><tr><td>liquids, water, wine</td><td>bottle</td></tr><tr><td>jam, honey</td><td>jar</td></tr><tr><td>beans, tuna + metal</td><td>tin</td></tr><tr><td>cold drinks + metal</td><td>can</td></tr><tr><td>sugar, sweetener</td><td>packet</td></tr><tr><td>pour drinks for other people</td><td>jug</td></tr><tr><td>milk, juice + cardboard</td><td>carton</td></tr><tr><td>different sizes, move house</td><td>box</td></tr><tr><td>squeeze, toothpaste</td><td>tube</td></tr><tr><td>butter, ice cream</td><td>tub</td></tr></table>',ex:[['We keep jam in a jar.','Guardamos o doce num frasco.'],['You squeeze a tube to get your toothpaste out.','Apertas o tubo para tirar a pasta de dentes.']],t:'tin e can são ambos de metal: no exame aceitam-se os dois nas frases de metal, mas o costume é tin para comida e can para bebidas.'}
],
Q:[
...X('A1 · Picture matching','Write the correct word in the box below the picture.',
  CONTAINERS.map((k) => ({t:'type',img:k,q:'Write the correct word for this picture.',a:[k],bank:BANK_CONT,e:`${k} = ${PICS[k].pt}.`}))),
...X('A2 · Gap fill','Write the best word to complete the sentence.',[
gap('We keep liquids, such as water or wine, in a ___.',['bottle'],'Pista: liquids, water, wine → bottle (garrafa).',{bank:BANK_CONT}),
gap('We keep jam in a ___.',['jar'],'Pista: jam → jar (frasco de vidro).',{bank:BANK_CONT}),
gap('We keep food like beans or tuna in a ___ and it is made of metal.',[['tin','can']],'Pista: beans, tuna, metal → tin.',{bank:BANK_CONT}),
gap('We can find sugar or sweetener in a small ___.',['packet'],'Pista: sugar → packet (saqueta).',{bank:BANK_CONT}),
gap('We use a ___ to pour drinks for other people.',['jug'],'Pista: pour drinks → jug (jarro).',{bank:BANK_CONT}),
gap('We keep milk or juice in a ___. It is made of cardboard.',['carton'],'Pista: cardboard (cartão) → carton.',{bank:BANK_CONT}),
gap('A ___ can come in different sizes. You need many of these when you move house.',['box'],'Pista: move house (mudanças) → box.',{bank:BANK_CONT}),
gap('You can find cold drinks in a ___. It is made of metal.',[['can','tin']],'Pista: cold drinks, metal → can.',{bank:BANK_CONT}),
gap('You squeeze a ___ to get your toothpaste out.',['tube'],'Pista: squeeze, toothpaste → tube (com e no fim).',{bank:BANK_CONT}),
gap('You can find butter or ice cream in a ___.',['tub'],'Pista: butter, ice cream → tub (sem e).',{bank:BANK_CONT}),
]),
{t:'type',q:'Escreve em inglês: tigela (para sopa)',a:['bowl'],e:'bowl.',img:'bowl'},
{t:'listen',say:'a jar of honey',q:'Ouve e escolhe o que ouviste:',o:['a jar of honey','a jug of water','a tub of butter'],a:0,e:'jar soa /dʒɑː/.'},
{t:'listen',say:'a tube of toothpaste',q:'Ouve e escolhe:',o:['a tub of toothpaste','a tube of toothpaste','a can of toothpaste'],a:1,e:'tube soa "tiúb"; tub soa "tâb".'},
{t:'listen',say:'a carton of milk',q:'Ouve e escolhe:',o:['a can of milk','a carton of milk','a jar of milk'],a:1,e:'carton.'}
]},

{id:'modal',g:'Exame 13 · Secção B · Gramática',name:'Must e have to',sub:'35 frases: must, mustn\'t, have to, don\'t have to',
L:[
{h:'Os quatro verbos',p:'<table><tr><th>Verbo</th><th>Significado</th><th>Exemplo</th></tr><tr><td>must</td><td>tenho de (eu acho importante, conselho forte)</td><td>You must read this book.</td></tr><tr><td>have to / has to</td><td>tenho de (regra, lei, trabalho, necessidade)</td><td>In Britain you have to drive on the left.</td></tr><tr><td>mustn\'t</td><td>é <b>proibido</b> / não faças</td><td>You mustn\'t smoke here.</td></tr><tr><td>don\'t / doesn\'t have to</td><td><b>não é preciso</b> (podes, mas não és obrigado)</td><td>You don\'t have to come.</td></tr></table>',ex:[['You mustn\'t cross the road when the red light is showing.','Não podes atravessar com o sinal vermelho.'],['You don\'t have to go shopping today. We don\'t need anything.','Não precisas de ir às compras hoje.']],t:'mustn\'t ≠ don\'t have to. Proibido vs. não é necessário. É o erro mais comum no exame.'},
{h:'Pistas no exame',p:'Lê a <b>segunda frase</b>: quase sempre diz-te a resposta.<table><tr><th>Se a frase diz…</th><th>Escreve</th></tr><tr><td>It\'s dangerous · It\'s forbidden · in case of fire · red light</td><td>mustn\'t</td></tr><tr><td>It\'s automatic · We don\'t need anything · if you don\'t want to · I can hear you · It\'s a holiday</td><td>don\'t have to</td></tr><tr><td>Leis e profissões: In Britain · Soldiers · Doctors · Shop assistants · uniform</td><td>have to</td></tr><tr><td>Opinião / decisão minha: It\'s really good · I must work harder</td><td>must</td></tr><tr><td>Passado: was late · yesterday</td><td>had to</td></tr><tr><td>he / she / a player / my wife</td><td>has to · doesn\'t have to</td></tr></table>',ex:[['My wife doesn\'t have to go to work today. It\'s a holiday.','A minha mulher não precisa de ir trabalhar hoje. É feriado.'],['I was late this morning because I had to wait a long time for the bus.','Cheguei atrasado porque tive de esperar muito pelo autocarro.'],['Every player in a football team has to have a number.','Cada jogador tem de ter um número.']],t:'Depois de must / have to vem o verbo sem "to": must go (não "must to go").'}
],
Q:[
...X('B1 · Modal verbs','Use MUST, MUSTN\'T, HAVE TO or DON\'T HAVE TO to fill in the blanks. Muda para has to / doesn\'t have to / had to quando o sujeito ou o tempo pedir.',[
gap('At our school we ___ wear a uniform.',[['have to','must']],'Regra da escola → have to.'),
gap('You ___ cross the roads without looking. It\'s dangerous.',['mustn\'t'],'"It\'s dangerous" → é proibido: mustn\'t.'),
gap('You ___ turn on the central heating. It\'s automatic.',['don\'t have to'],'"It\'s automatic" → não é preciso: don\'t have to.'),
gap('The exams are next week. I ___ work harder.',[['must','have to']],'Decisão minha → must.'),
gap('You ___ forget your umbrella. It\'s going to rain.',['mustn\'t'],'Conselho: não te esqueças → mustn\'t.'),
gap('Students ___ listen to the teacher or they won\'t understand.',[['must','have to']],'É necessário → must / have to.'),
gap('You ___ cross the road when the red light is showing.',['mustn\'t'],'Sinal vermelho → proibido: mustn\'t.'),
gap('We ___ leave now or we\'ll miss the plane.',[['must','have to']],'É necessário agora → must / have to.'),
gap('Soldiers ___ obey orders.',[['have to','must']],'Regra da profissão → have to.'),
gap('Sorry, I ___ go now. I don\'t want to be late.',[['must','have to']],'Decisão minha → must.'),
gap('Shop assistants ___ deal with the public.',[['have to','must']],'Faz parte do trabalho → have to.'),
gap('You ___ come with us if you don\'t want to.',['don\'t have to'],'"if you don\'t want to" → não és obrigado: don\'t have to.'),
gap('I was late this morning because I ___ wait a long time for the bus.',['had to'],'"was late" está no passado → had to. must não tem passado.'),
gap('In Spain, teachers ___ wear uniforms.',['don\'t have to'],'Não é obrigatório para professores → don\'t have to.'),
gap('You ___ take food in your room.',['mustn\'t'],'Regra que proíbe → mustn\'t.'),
gap('You ___ use the elevators in case of fire.',['mustn\'t'],'"in case of fire" → proibido: mustn\'t.'),
gap('I ___ wear glasses because I can\'t see very well.',[['have to','must']],'Necessidade → have to.'),
gap('You ___ read this book. It\'s really good.',['must'],'"It\'s really good" → recomendação forte: must.'),
gap('You ___ go shopping today. We don\'t need anything.',['don\'t have to'],'"We don\'t need anything" → não é preciso: don\'t have to.'),
gap('You ___ use a mobile phone in class.',['mustn\'t'],'Regra da aula: proibido → mustn\'t.'),
gap('We ___ feed the animals. It\'s forbidden.',['mustn\'t'],'"It\'s forbidden" = proibido → mustn\'t.'),
gap('We ___ book the tickets before it\'s too late.',[['must','have to']],'É necessário → must / have to.'),
gap('In Spain, teachers ___ work on Saturdays.',['don\'t have to'],'Não é obrigatório → don\'t have to.'),
gap('In Britain you ___ drive on the left.',[['have to','must']],'É lei → have to.'),
gap('Every player in a football team ___ have a number.',[['has to','must']],'"Every player" = he → has to.'),
gap('You ___ forget his birthday again.',['mustn\'t'],'Não podes voltar a esquecer → mustn\'t.'),
gap('Doctors sometimes ___ work at the weekend.',[['have to','must']],'Obrigação do trabalho → have to.'),
gap('Nowadays in Spain pupils ___ learn Latin at school.',['don\'t have to'],'Já não é obrigatório → don\'t have to.'),
gap('You ___ smoke in public places.',['mustn\'t'],'Proibido por lei → mustn\'t.'),
gap('My wife ___ go to work today. It\'s a holiday.',['doesn\'t have to'],'"It\'s a holiday" → não é preciso; my wife = she → doesn\'t have to.'),
gap('You ___ shout. I can hear you.',['don\'t have to'],'"I can hear you" → não é preciso gritar: don\'t have to.'),
gap('We ___ be quiet in the library.',[['must','have to']],'Regra da biblioteca → must / have to.'),
gap('You ___ use a computer on the plane.',['mustn\'t'],'Regra do avião (descolagem) → mustn\'t.'),
gap('She ___ come to the dentist\'s with me.',[['doesn\'t have to','has to']],'she → doesn\'t have to (não é obrigada a vir comigo). has to também é possível.'),
gap('At a restaurant you ___ pay the bill but you ___ eat everything.',[['have to','must'],['don\'t have to']],'Pagar é obrigatório (have to); comer tudo não é preciso (don\'t have to).'),
].map((q) => ({...q, bank:BANK_MODAL}))),
{t:'mc',q:'Qual está correta?',o:['You must to go.','You must go.','You musts go.'],a:1,e:'must + verbo sem to, e nunca leva -s.'},
{t:'mc',q:'"You mustn\'t come" significa…',o:['Não precisas de vir.','Estás proibido de vir.'],a:1,e:'mustn\'t = proibido.'},
{t:'mc',q:'"You don\'t have to come" significa…',o:['Não precisas de vir.','Estás proibido de vir.'],a:0,e:'don\'t have to = não é necessário.'}
]},

{id:'pron',g:'Exame 13 · Secção B · Gramática',name:'Pronomes',sub:'16 possessivos, 8 de escolha e 3 frases para corrigir',
L:[
{h:'A tabela das 4 colunas',p:'<table><tr><th>Sujeito</th><th>Objeto</th><th>+ nome</th><th>Sozinho</th></tr><tr><td>I</td><td>me</td><td>my</td><td>mine</td></tr><tr><td>you</td><td>you</td><td>your</td><td>yours</td></tr><tr><td>he</td><td>him</td><td>his</td><td>his</td></tr><tr><td>she</td><td>her</td><td>her</td><td>hers</td></tr><tr><td>it</td><td>it</td><td>its</td><td>—</td></tr><tr><td>we</td><td>us</td><td>our</td><td>ours</td></tr><tr><td>they</td><td>them</td><td>their</td><td>theirs</td></tr></table>',ex:[['Sam and I went to that concert at the weekend.','O Sam e eu fomos ao concerto no fim de semana.'],['Let him help you with that.','Deixa-o ajudar-te com isso.'],['That pen is not mine. My pen is green.','Essa caneta não é minha. A minha caneta é verde.']]},
{h:'Como decidir em 3 perguntas',p:'1. Está <b>antes do verbo</b>? → I, you, he, she, we, they.<br>2. Está <b>depois do verbo ou de let/with/to</b>? → me, you, him, her, us, them.<br>3. Vem <b>um nome a seguir</b>? → my, your, his, her, its, our, their. <b>Não</b> vem nome? → mine, yours, his, hers, ours, theirs.',ex:[['The green one is her car.','O verde é o carro dela. (nome a seguir: her)'],['That car is hers.','Aquele carro é dela. (sem nome: hers)'],['It\'s your father\'s idea, not mine.','É ideia do teu pai, não minha.']],t:'Truque para "Sandy and ___ are going": tira "Sandy and" e lê "___ am going" → I. Possessivos nunca têm apóstrofo: its, yours, hers (it\'s = it is).'}
],
Q:[
...X('B2 · Possessives','Complete these sixteen sentences.',[
{t:'mc',q:'My sister bought that new car last week. That car is ___.',o:['his','hers','her'],a:1,e:'Sem nome a seguir e é da irmã → hers.'},
{t:'mc',q:'The blue car isn\'t my sister\'s car. The green one is ___ car.',o:['her','she','hers'],a:0,e:'Vem nome a seguir (car) → her.'},
{t:'mc',q:'Excuse me. Have you seen ___ cell phone? I lost it.',o:['my','mine','me'],a:0,e:'Vem nome a seguir (cell phone) → my.'},
{t:'mc',q:'That dog belongs to my neighbour. It\'s ___ dog.',o:['our','their','his'],a:2,e:'O vizinho (ele) + nome → his.'},
{t:'mc',q:'Is this ___ pen? Does it belong to you?',o:['you','yours','your'],a:2,e:'Vem nome a seguir (pen) → your.'},
{t:'mc',q:'No, that\'s not ___. That pen is blue. My pen is green.',o:['my','mine','me'],a:1,e:'Sem nome a seguir → mine.'},
{t:'mc',q:'___ home is located downtown, so it\'s close to my work.',o:['We','Ours','Our'],a:2,e:'Vem nome a seguir (home) → Our.'},
{t:'mc',q:'My brother doesn\'t like ___ new job because it\'s very boring.',o:['his','its','he'],a:0,e:'O irmão (ele) + nome → his.'},
{t:'mc',q:'The cat was hungry and tired, so it ate all ___ food and fell asleep.',o:['its','it\'s','it'],a:0,e:'Do gato → its. it\'s = it is.'},
{t:'mc',q:'It\'s not theirs, it\'s ___. We bought it yesterday.',o:['our','them','ours'],a:2,e:'We + sem nome → ours.'},
{t:'mc',q:'What time does ___ English class begin?',o:['yours','you','your'],a:2,e:'Vem nome a seguir (English class) → your.'},
{t:'mc',q:'___ friend is over there by the cafeteria. Can you see him?',o:['Me','My','Mine'],a:1,e:'Vem nome a seguir (friend) → My.'},
{t:'mc',q:'Her friend says it\'s ___, but I think it belongs to them.',o:['her','his','our'],a:1,e:'Sem nome a seguir: só his funciona sozinho (her e our precisam de um nome).'},
{t:'mc',q:'What do you like to do in ___ free time?',o:['your','yours','ours'],a:0,e:'Vem nome a seguir (free time) → your.'},
{t:'mc',q:'I don\'t think that sandwich is mine. I think it\'s ___.',o:['her','yours','their'],a:1,e:'Sem nome a seguir → yours.'},
{t:'mc',q:'Is it his, hers, yours, ours, or ___? I really don\'t know!',o:['they','theirs','them'],a:1,e:'A lista é de pronomes sozinhos → theirs.'},
]),
...X('B3 · Personal pronouns','Choose the correct word to complete the sentences.',[
{t:'mc',q:'Could ___ take a message, please?',o:['you','her','your'],a:0,e:'Sujeito antes do verbo (take) → you.'},
{t:'mc',q:'They showed us all ___ holiday photos last night.',o:['they','their','ours'],a:1,e:'Deles + nome (holiday photos) → their.'},
{t:'mc',q:'I\'m sorry but these seats are ___.',o:['my','their','ours'],a:2,e:'Sem nome a seguir → ours.'},
{t:'mc',q:'Sandy and ___ are going to the café.',o:['I','me','her'],a:0,e:'Sujeito → I. Tira "Sandy and": "I am going".'},
{t:'mc',q:'Do you want ___ to turn this off?',o:['I','me','my'],a:1,e:'Depois do verbo (want) → me.'},
{t:'mc',q:'I saw your sister\'s paintings yesterday. ___ were very good.',o:['She','They','It\'s'],a:1,e:'paintings (plural) + were → They.'},
{t:'mc',q:'They\'ve got two babies and they take ___ everywhere.',o:['they','their','them'],a:2,e:'Depois do verbo (take) → them.'},
{t:'mc',q:'Let ___ help you with that.',o:['he','my','him'],a:2,e:'Depois de let → him.'},
]),
...X('B4 · Error correction','Correct the mistakes and write the sentences on the line below.',[
{t:'type',q:'They don\'t look like they brothers.',pre:'They don\'t look like they brothers.',a:['They don\'t look like brothers.','They don\'t look like their brothers.'],e:'"they" não pode estar antes de um nome: tira-o, ou usa "their brothers".'},
{t:'type',q:'It\'s your father\'s idea, not my.',pre:'It\'s your father\'s idea, not my.',a:['It\'s your father\'s idea, not mine.'],e:'Sem nome a seguir → mine.'},
{t:'type',q:'Sam and me went to that concert at the weekend.',pre:'Sam and me went to that concert at the weekend.',a:['Sam and I went to that concert at the weekend.'],e:'É sujeito (quem foi) → I.'},
]),
{t:'mc',q:'It\'s ___ (it is) a nice day.',o:['its','it\'s'],a:1,e:'it\'s = it is.'}
]},

{id:'read',g:'Exame 13 · Secção C · Reading e Listening',name:'Reading',sub:'A day at school: True / False e fill in the blanks',
P:READ_P,
L:[
{h:'Técnica para True / False',p:'Lê primeiro as frases do exercício. Depois procura no texto os <b>números, cores e pessoas</b>: é quase sempre aí que a frase foi mudada (number 1 ↔ two, mother ↔ father, seventeen ↔ 15). Toca em qualquer frase do texto acima para a ouvir.',ex:[['My father drives me to school in the car.','O meu pai leva-me à escola de carro.'],['I am in classroom number two. It is big and has a white board.','Estou na sala número dois. É grande e tem um quadro branco.'],['There are 15 classrooms, a library, a computer room and a music room.','Há 15 salas, uma biblioteca, uma sala de informática e uma sala de música.']]},
{h:'Vocabulário do texto',p:'No fill in the blanks escolhes da lista de palavras. Conhece-as todas pela figura.',ex:[['I have an apple and a banana in my lunch box.','Tenho uma maçã e uma banana na lancheira.'],['My teacher tells me to sit next to the boy.','A professora manda-me sentar ao lado do rapaz.'],['There is also a small playground with swings and a slide.','Há também um pequeno recreio com baloiços e um escorrega.']]}
],
Q:[
...X('C1 · True or False','Read the sentences. Then choose T (True) or F (False).',[
{t:'mc',q:'"I am in classroom number 1 and it is small."',o:['True','False'],a:1,ev:'I am in classroom number two. It is big and has a white board.',e:'É a sala two e é big.'},
{t:'mc',q:'"My mother drives me to school in the car."',o:['True','False'],a:1,ev:'My father drives me to school in the car.',e:'É o pai (father), não a mãe.'},
{t:'mc',q:'"My school has seventeen classrooms."',o:['True','False'],a:1,ev:'There are 15 classrooms, a library, a computer room and a music room.',e:'São 15 (fifteen), não 17 (seventeen).'},
{t:'mc',q:'"There are twenty students in my class."',o:['True','False'],a:0,ev:'There are 20 students in my class.',e:'20 = twenty.'},
{t:'mc',q:'"When my teacher speaks, I have to be quiet."',o:['True','False'],a:0,ev:'I have to listen to the teacher and I have to be quiet when she speaks.',e:'Está no texto.'},
]),
...X('C2 · Fill in the blanks','Which words are missing? Fill in the blanks with some of these words.',[
gap('I have a ___ and an ___ in my lunch box.',['banana','apple'],'a + consoante (banana), an + vogal (apple).',{ev:'I have an apple and a banana in my lunch box.'}),
gap('I always listen to my ___.',['teacher'],'teacher.',{ev:'I have to listen to the teacher and I have to be quiet when she speaks.'}),
gap('I play in the ___.',['playground'],'playground = recreio.',{ev:'I only play in the playground, not in the classroom.'}),
gap('My school bag is ___ and my lunch box is ___.',['blue','yellow'],'Cores: bag blue, lunch box yellow.',{ev:'I have a blue school bag. My lunch box is yellow.'}),
gap('My classroom is ___ and has number ___.',['big',['two','2']],'big e two.',{ev:'I am in classroom number two. It is big and has a white board.'}),
gap('I sit next to a ___.',['boy'],'John é um boy.',{ev:'My teacher tells me to sit next to the boy. His name is John.'}),
gap('I color with my ___.',['crayons'],'crayons = lápis de cera.',{ev:'There is a book, a pencil, a ruler and some crayons in my school bag.'}),
gap('The teacher has a ___ and a ___.',['desk','chair'],'desk (secretária) e chair (cadeira).',{any:true,ev:'The teacher has a desk and a chair.'}),
gap('A computer has a ___.',['keyboard'],'Não está no texto: é vocabulário. keyboard = teclado.'),
gap('The teacher writes on the ___ with a blue ___.',[['white board','whiteboard'],'marker'],'white board + marker (marcador).',{ev:'It is big and has a white board.'}),
].map((q) => ({...q, bank:BANK_READ}))),
]},

{id:'listen',g:'Exame 13 · Secção C · Reading e Listening',name:'Listening',sub:'Missing a class: preparação, Task 1 e Task 2',
P:LISTEN_P,
L:[
{h:'Como fazer o listening',p:'1. Faz a <b>preparation task</b> (vocabulário) antes de ouvir.<br>2. Lê as perguntas da Task 1 e sublinha o que procuras: <b>porquê, capítulos, onde, prazo, como, o quê</b>.<br>3. Ouve uma vez para a ideia geral e outra para os <b>números e dias</b> (17, 19, 20 · Wednesday · Friday).',ex:[['I\'m sorry, but I can\'t come to class next Wednesday.','Desculpe, mas não posso vir à aula na próxima quarta.'],['You need to read chapters 17, 19 and 20.','Tens de ler os capítulos 17, 19 e 20.'],['Yes, except chapter 18.','Sim, exceto o capítulo 18.']],t:'A Diana diz "Chapters 17 to 20" e a professora corrige: "except chapter 18". É uma armadilha.'},
{h:'Vocabulário do áudio',p:'Estas são as palavras da preparation task. Toca para ouvir.',ex:[['a doctor\'s appointment','uma consulta médica'],['a homework assignment','um trabalho de casa'],['to let someone know','avisar alguém'],['to post links online','publicar links na internet'],['a practice test','um teste de treino'],['a mid-term exam','exame a meio do período'],['a deadline','um prazo'],['a certificate from the doctor','um atestado médico']]}
],
Q:[
...X('C3 · Preparation task','Complete the phrases with words from the box.',[
gap('a doctor\'s ___',['appointment'],'a doctor\'s appointment = consulta médica.'),
gap('a homework ___',['assignment'],'homework assignment = trabalho de casa.'),
gap('to let someone ___',['know'],'to let someone know = avisar alguém.'),
gap('to post ___ online',['links'],'to post links online = publicar links.'),
gap('a practice ___',['test'],'practice test = teste de treino.'),
gap('a mid-___ exam',['term'],'mid-term exam = exame intercalar.'),
].map((q) => ({...q, bank:BANK_LISTEN}))),
...X('C4 · Task 1','Listen and choose the best answer.',[
{t:'listen',say:'I\'m sorry, but I can\'t come to class next Wednesday. I have a doctor\'s appointment.',q:'Diana can\'t come to class because…',o:['she has a different class.','she has a mid-term exam.','she has a doctor\'s appointment.'],a:2,e:'"I have a doctor\'s appointment."'},
{t:'listen',say:'You need to read chapters 17, 19 and 20 in the book. Chapters 17 to 20. Yes, except chapter 18.',q:'For homework, she has to read…',o:['chapters 17, 18, 19 and 20.','chapters 17, 19 and 20.','chapters 17 and 20.'],a:1,e:'"except chapter 18" → 17, 19 e 20.'},
{t:'listen',say:'There are also some articles and a video to watch. Those are online.',q:'The articles and video are available…',o:['online.','via email.','in the library.'],a:0,e:'"Those are online."'},
{t:'listen',say:'Is there a deadline? Yes, this Friday.',q:'The deadline for the homework is…',o:['Wednesday.','Friday.','Sunday.'],a:1,e:'"this Friday". Wednesday é o dia em que falta.'},
{t:'listen',say:'Don\'t worry, I can send you the practice test by email on Wednesday.',q:'The teacher can give Diana the practice test…',o:['on Friday.','by email.','after the mid-term exam.'],a:1,e:'"by email on Wednesday".'},
{t:'listen',say:'And don\'t forget to bring a certificate from the doctor to the office.',q:'The office needs…',o:['a note from the doctor.','an email from Diana.','the mid-term exam.'],a:0,e:'certificate from the doctor = a note from the doctor.'},
]),
...X('C5 · Task 2','Put the words and phrases in order to make sentences.',[
{t:'order',q:'Desculpe, mas não posso vir à aula.',c:['I\'m','sorry','but','I','can\'t come','to class.'],e:'I\'m sorry, but I can\'t come…'},
{t:'order',q:'Pode dar-me o trabalho de casa?',c:['Can','you','give','me','the homework','assignment?'],e:'Pergunta: Can + you + verbo…?'},
{t:'order',q:'Tens de ler os capítulos 17 a 20.',c:['You need','to','read','chapters 17','to','20.'],e:'need to + verbo.'},
{t:'order',q:'O que devo fazer?',c:['What','should','I','do?'],e:'What + should + I + verbo.'},
{t:'order',q:'Vou publicar os links online.',c:['I\'ll','post','the','links','online.'],e:'I\'ll = I will.'},
{t:'order',q:'Posso dar-te o teste de treino.',c:['I','can','give','you','the practice','test.'],e:'can + verbo.'},
]),
]}
];

const BASE_MODULES=[
{id:'base',g:'Gramática essencial',name:'Construir frases',sub:'Ordem da frase, verbo to be, artigos, perguntas',
L:[
{h:'A ordem da frase',p:'Em inglês a ordem é quase sempre fixa: <b>Sujeito + Verbo + Complemento</b>. O sujeito nunca desaparece (em português dizemos "Trabalho em Luanda", em inglês tem de ser "<b>I</b> work in Luanda").',ex:[['I work in Luanda.','Eu trabalho em Luanda.'],['She drinks coffee every morning.','Ela bebe café todas as manhãs.'],['It is hot today.','Está calor hoje. (o "it" é obrigatório)']]},
{h:'Verbo to be (ser / estar)',p:'<table><tr><th>Afirmativa</th><th>Negativa</th><th>Pergunta</th></tr><tr><td>I am (I\'m)</td><td>I\'m not</td><td>Am I?</td></tr><tr><td>You are</td><td>You aren\'t</td><td>Are you?</td></tr><tr><td>He / She / It is</td><td>isn\'t</td><td>Is he?</td></tr><tr><td>We / They are</td><td>aren\'t</td><td>Are they?</td></tr></table>',ex:[['I am a developer.','Eu sou programador.'],['They are not at home.','Eles não estão em casa.'],['Is she your sister?','Ela é a tua irmã?']]},
{h:'Artigos: a, an, the',p:'<b>a</b> antes de som de consoante (a car, a university). <b>an</b> antes de som de vogal (an apple, an hour). <b>the</b> quando falamos de algo específico ou já conhecido.',ex:[['I have a car. The car is blue.','Tenho um carro. O carro é azul.'],['She eats an apple every day.','Ela come uma maçã todos os dias.']],t:'Não se usa "the" para coisas em geral: "I like music" (não "I like the music").'},
{h:'There is / There are (há, existe)',p:'<b>There is</b> + singular. <b>There are</b> + plural.',ex:[['There is a library in my school.','Há uma biblioteca na minha escola.'],['There are 20 students in my class.','Há 20 alunos na minha turma.']]},
{h:'Fazer perguntas',p:'Palavras de pergunta: <b>what</b> (o quê), <b>where</b> (onde), <b>when</b> (quando), <b>who</b> (quem), <b>why</b> (porquê), <b>how</b> (como), <b>how much / how many</b> (quanto/quantos). Com outros verbos usa-se <b>do / does</b>.',ex:[['Where do you live?','Onde moras?'],['What does she do?','O que é que ela faz (profissão)?'],['How many classrooms are there?','Quantas salas há?']]},
{h:'Frases úteis para falar',p:'Decora estas frases: servem em quase qualquer conversa.',ex:[['Could you repeat that, please?','Pode repetir, por favor?'],['I\'m sorry, but I can\'t come.','Desculpe, mas não posso vir.'],['What does this word mean?','O que significa esta palavra?'],['Thanks for letting me know.','Obrigado por me avisar.'],['Can you help me, please?','Pode ajudar-me, por favor?']]}
],
Q:[
{t:'mc',q:'I ___ a student.',o:['am','is','are'],a:0,e:'I + am.'},
{t:'mc',q:'They ___ at school now.',o:['is','am','are'],a:2,e:'They + are.'},
{t:'mc',q:'She ___ not my teacher.',o:['are','is','am'],a:1,e:'She + is.'},
{t:'mc',q:'I eat ___ apple every day.',o:['a','an','the'],a:1,e:'"apple" começa com som de vogal: an.'},
{t:'mc',q:'He works at ___ university.',o:['an','a','—'],a:1,e:'"university" soa "iu", som de consoante: a.'},
{t:'mc',q:'There ___ fifteen classrooms.',o:['is','are','be'],a:1,e:'Plural: there are.'},
{t:'mc',q:'___ do you live? — In Cacuaco.',o:['What','Where','Who'],a:1,e:'Lugar: where.'},
{t:'mc',q:'___ does she work? — Because she needs money.',o:['Why','When','How'],a:0,e:'Razão: why.'},
{t:'order',q:'Eu trabalho em Luanda.',w:'I work in Luanda',e:'Sujeito + verbo + complemento.'},
{t:'order',q:'Onde é que ele mora?',w:'Where does he live',e:'Pergunta: Wh- + does + sujeito + verbo.'},
{t:'order',q:'Há um computador na sala.',w:'There is a computer in the room',e:'There is + singular.'},
{t:'type',q:'Escreve a negativa curta: She is → She ___ (uma palavra)',a:['isn\'t','is not'],e:'is not = isn\'t.'},
{t:'mc',q:'Qual está correta?',o:['Is hot today.','It is hot today.','Hot is today.'],a:1,e:'O sujeito "it" é obrigatório.'},
{t:'mc',q:'Como pedes para repetir?',o:['Repeat you, please?','Could you repeat that, please?','You can repeat?'],a:1,e:'Forma educada: Could you…, please?'}
]},
{id:'nouns',g:'Gramática essencial',name:'Substantivos (nouns)',sub:'Tipos, plurais, contáveis/incontáveis, compostos, género, \'s',
L:[
{h:'Plural regular',p:'<table><tr><th>Regra</th><th>Exemplo</th></tr><tr><td>Normal: + s</td><td>car → cars, book → books</td></tr><tr><td>-s, -sh, -ch, -x, -o: + es</td><td>bus → buses, box → boxes, watch → watches, potato → potatoes</td></tr><tr><td>consoante + y: -y → ies</td><td>city → cities, baby → babies</td></tr><tr><td>vogal + y: + s</td><td>day → days, boy → boys</td></tr><tr><td>-f / -fe: → ves</td><td>knife → knives, wife → wives</td></tr></table>',ex:[['two boxes','duas caixas'],['three cities','três cidades']]},
{h:'Plural irregular (decorar)',p:'<table><tr><td>man → men</td><td>woman → women</td></tr><tr><td>child → children</td><td>person → people</td></tr><tr><td>foot → feet</td><td>tooth → teeth</td></tr><tr><td>mouse → mice</td><td>fish → fish</td></tr></table>',ex:[['There are many people here.','Há muitas pessoas aqui.'],['I have two children.','Tenho dois filhos.']]},
{h:'Contáveis e incontáveis',p:'Incontáveis não têm plural nem "a/an": <b>water, milk, money, bread, rice, information, advice, homework, music</b>. Para contar, usa um recipiente ou medida: <b>a bottle of water, a carton of milk, a piece of advice</b>. Com contáveis: <b>many / a few</b>. Com incontáveis: <b>much / a little</b>. <b>some / a lot of</b> servem para os dois.',ex:[['How much money do you have?','Quanto dinheiro tens?'],['How many bottles do we need?','Quantas garrafas precisamos?'],['Can I have a glass of water?','Pode dar-me um copo de água?']]},
{h:'Tipos de nomes',p:'<table><tr><th>Tipo</th><th>Exemplos</th></tr><tr><td><b>Comum</b> (letra minúscula)</td><td>city, teacher, dog</td></tr><tr><td><b>Próprio</b> (maiúscula)</td><td>Luanda, Diana, Monday, January, English, Angola</td></tr><tr><td><b>Concreto</b> (vê-se, toca-se)</td><td>table, apple, water</td></tr><tr><td><b>Abstrato</b> (ideias, sentimentos)</td><td>love, freedom, happiness, idea</td></tr><tr><td><b>Coletivo</b> (grupo)</td><td>family, team, class, people</td></tr><tr><td><b>Composto</b> (2 palavras)</td><td>bus stop, toothpaste, classroom, mobile phone</td></tr></table>Em inglês os dias, meses, línguas e nacionalidades levam sempre maiúscula.',ex:[['I study English on Mondays.','Estudo inglês às segundas.'],['My family is big.','A minha família é grande.'],['Freedom is important.','A liberdade é importante. (sem the)']],t:'Nomes abstratos e gerais não levam the: \"Love is beautiful\", \"Life is hard\".'},
{h:'Nomes compostos e masculino/feminino',p:'Num nome composto a <b>primeira palavra descreve a segunda</b> e só a segunda vai para o plural: a bus stop → two bus stops; a toothbrush → toothbrushes. Quase todos os nomes servem para os dois géneros (teacher, doctor, student), mas alguns mudam:<table><tr><td>man / woman</td><td>boy / girl</td><td>father / mother</td></tr><tr><td>husband / wife</td><td>son / daughter</td><td>brother / sister</td></tr><tr><td>uncle / aunt</td><td>king / queen</td><td>waiter / waitress</td></tr><tr><td>actor / actress</td><td>prince / princess</td><td>nephew / niece</td></tr></table>',ex:[['a school bag → two school bags','mochila → duas mochilas'],['a coffee cup = uma chávena de café','coffee descreve cup'],['My aunt is a doctor.','A minha tia é médica.']]},
{h:'Possessivo \'s',p:'Para dizer "de alguém" usa-se <b>nome + \'s</b>. Plural terminado em s: só o apóstrofo.',ex:[['my sister\'s car','o carro da minha irmã'],['your father\'s idea','a ideia do teu pai'],['the students\' books','os livros dos alunos']]}
],
Q:[
{t:'type',q:'Plural de "box":',a:['boxes'],e:'-x → + es.'},
{t:'type',q:'Plural de "city":',a:['cities'],e:'consoante + y → ies.'},
{t:'type',q:'Plural de "child":',a:['children'],e:'Irregular.'},
{t:'type',q:'Plural de "person":',a:['people'],e:'Irregular.'},
{t:'type',q:'Plural de "day":',a:['days'],e:'vogal + y → só + s.'},
{t:'type',q:'Plural de "knife":',a:['knives'],e:'-fe → ves.'},
{t:'type',q:'Plural de "tooth":',a:['teeth'],e:'Irregular.'},
{t:'mc',q:'How ___ water do you drink?',o:['many','much','a'],a:1,e:'water é incontável: much.'},
{t:'mc',q:'How ___ students are there?',o:['much','many','a little'],a:1,e:'students é contável: many.'},
{t:'mc',q:'Qual está correta?',o:['I need an advice.','I need some advice.','I need advices.'],a:1,e:'advice é incontável.'},
{t:'mc',q:'The car of my sister → em inglês natural:',o:['my sister car','my sister\'s car','my sisters car\''],a:1,e:'nome + \'s.'},
{t:'mc',q:'Can I have ___ of milk?',o:['a carton','a milk','an milk'],a:0,e:'Incontável: usa um recipiente.'},
{t:'mc',q:'There are three ___ in the office.',o:['womans','women','woman'],a:1,e:'woman → women.'},
{t:'type',q:'Plural de "bus":',a:['buses'],e:'-s → + es.'},
{t:'type',q:'Plural de "potato":',a:['potatoes'],e:'-o → + es.'},
{t:'type',q:'Plural de "woman":',a:['women'],e:'Irregular.'},
{t:'type',q:'Plural de "foot":',a:['feet'],e:'Irregular.'},
{t:'type',q:'Plural de "mouse":',a:['mice'],e:'Irregular.'},
{t:'type',q:'Plural de "bus stop":',a:['bus stops'],e:'Só a última palavra vai para o plural.'},
{t:'type',q:'Feminino de "uncle":',a:['aunt'],e:'uncle / aunt.'},
{t:'type',q:'Feminino de "waiter":',a:['waitress'],e:'waiter / waitress.'},
{t:'mc',q:'Qual está correta?',o:['I study english on monday.','I study English on Monday.','I study English on monday.'],a:1,e:'Línguas e dias com maiúscula.'},
{t:'mc',q:'___ is important. (A liberdade)',o:['The freedom','Freedom','A freedom'],a:1,e:'Nome abstrato em geral: sem the.'},
{t:'mc',q:'I need some ___. (conselhos)',o:['advices','advice','an advice'],a:1,e:'advice é incontável.'},
{t:'mc',q:'My ___ is very big. We are eight. (família)',o:['family','familys','families'],a:0,e:'family (coletivo, singular).'},
{t:'order',q:'O telemóvel da minha irmã é novo.',w:'My sister\'s phone is new',e:'nome + \'s.'}
]},
{id:'adj',g:'Gramática essencial',name:'Adjetivos',sub:'Posição, comparativos, superlativos, opostos',
L:[
{h:'Onde fica o adjetivo',p:'Ao contrário do português, o adjetivo vem <b>antes do nome</b> e <b>nunca vai para o plural</b>. Também pode vir depois de <b>be</b>.',ex:[['a blue car','um carro azul'],['two big houses (não "bigs")','duas casas grandes'],['The classroom is big.','A sala é grande.']]},
{h:'Comparativo e superlativo',p:'<table><tr><th>Adjetivo</th><th>Comparativo</th><th>Superlativo</th></tr><tr><td>curto: small</td><td>smaller than</td><td>the smallest</td></tr><tr><td>termina em e: nice</td><td>nicer</td><td>the nicest</td></tr><tr><td>cons.+vogal+cons.: big</td><td>bigger</td><td>the biggest</td></tr><tr><td>termina em y: easy</td><td>easier</td><td>the easiest</td></tr><tr><td>longo: expensive</td><td>more expensive</td><td>the most expensive</td></tr><tr><td>good</td><td>better</td><td>the best</td></tr><tr><td>bad</td><td>worse</td><td>the worst</td></tr><tr><td>far</td><td>further</td><td>the furthest</td></tr></table>',ex:[['Luanda is bigger than Benguela.','Luanda é maior que Benguela.'],['This is the best book.','Este é o melhor livro.']]},
{h:'Opostos úteis',p:'<table><tr><td>big ↔ small</td><td>hot ↔ cold</td><td>old ↔ new / young</td></tr><tr><td>cheap ↔ expensive</td><td>easy ↔ difficult</td><td>fast ↔ slow</td></tr><tr><td>happy ↔ sad</td><td>early ↔ late</td><td>quiet ↔ noisy</td></tr><tr><td>full ↔ empty</td><td>tired ↔ rested</td><td>right ↔ wrong</td></tr></table>',ex:[['The bus was late.','O autocarro estava atrasado.'],['Be quiet in the library.','Fica calado na biblioteca.']]},
{h:'-ed ou -ing?',p:'<b>-ed</b> = como a pessoa se sente. <b>-ing</b> = o que causa esse sentimento.',ex:[['I am bored.','Estou entediado.'],['The job is boring.','O trabalho é aborrecido.'],['I am interested in English.','Interesso-me por inglês.']]}
],
Q:[
{t:'mc',q:'Qual está correta?',o:['a car blue','a blue car','a blues car'],a:1,e:'Adjetivo antes do nome.'},
{t:'mc',q:'Qual está correta?',o:['two bigs houses','two big houses','two houses bigs'],a:1,e:'Adjetivo nunca no plural.'},
{t:'type',q:'Comparativo de "big":',a:['bigger'],e:'Dobra o g: bigger.'},
{t:'type',q:'Comparativo de "easy":',a:['easier'],e:'y → ier.'},
{t:'type',q:'Superlativo de "good": the ___',a:['best'],e:'good, better, best.'},
{t:'type',q:'Comparativo de "bad":',a:['worse'],e:'bad, worse, worst.'},
{t:'mc',q:'English is ___ than Chinese.',o:['easyer','more easy','easier'],a:2,e:'easy → easier.'},
{t:'mc',q:'This phone is ___ expensive one in the shop.',o:['the most','the more','most'],a:0,e:'Adjetivo longo: the most.'},
{t:'mc',q:'O oposto de "cheap":',o:['expensive','empty','late'],a:0,e:'cheap ↔ expensive.'},
{t:'mc',q:'O oposto de "early":',o:['slow','late','old'],a:1,e:'early ↔ late.'},
{t:'mc',q:'The film was very long. I was ___.',o:['boring','bored'],a:1,e:'Como a pessoa se sente: -ed.'},
{t:'order',q:'O meu carro é mais pequeno do que o teu.',w:'My car is smaller than yours',e:'adjetivo + er + than.'}
]},
{id:'present',g:'Gramática essencial',name:'Present simple',sub:'Rotinas e factos: -s com he/she/it, do/does, have/has',
L:[
{h:'Present simple (rotinas, factos)',p:'Igual ao infinitivo, mas com <b>he / she / it</b> junta-se <b>-s</b> (ou -es: goes, watches; -ies: studies). Negativa e pergunta com <b>do / does</b>, e o verbo volta à forma base.',ex:[['I work every day.','Trabalho todos os dias.'],['She works in a hospital.','Ela trabalha num hospital.'],['He doesn\'t like his job.','Ele não gosta do trabalho.'],['Do you speak English?','Falas inglês?']],t:'Depois de does / doesn\'t, o verbo NÃO leva -s: "Does she work?" (não "Does she works?").'},
{h:'have / has',p:'I / you / we / they <b>have</b>; he / she / it <b>has</b>.',ex:[['I have a blue school bag.','Tenho uma mochila azul.'],['The teacher has a desk.','A professora tem uma secretária.']]}
],
Q:[
{t:'mc',q:'She ___ in a hospital.',o:['work','works','working'],a:1,e:'she + verbo + s.'},
{t:'mc',q:'He ___ to school by car.',o:['go','goes','gos'],a:1,e:'go → goes.'},
{t:'mc',q:'___ you speak English?',o:['Does','Do','Are'],a:1,e:'you → do.'},
{t:'mc',q:'Does she ___ fruit?',o:['likes','like','liking'],a:1,e:'Depois de does, forma base.'},
{t:'mc',q:'My brother ___ like his new job.',o:['don\'t','doesn\'t','isn\'t'],a:1,e:'he → doesn\'t.'},
{t:'mc',q:'Look! The children ___ in the playground.',o:['play','are playing','plays'],a:1,e:'Agora mesmo: continuous.'},
{t:'mc',q:'The teacher ___ a desk and a chair.',o:['have','has','haves'],a:1,e:'she → has.'},
{t:'type',q:'Forma com he: "study" → he ___',a:['studies'],e:'consoante + y → ies.'},
{t:'type',q:'Forma com she: "watch" → she ___',a:['watches'],e:'-ch → es.'},
{t:'order',q:'Ela não gosta do trabalho dela.',w:'She doesn\'t like her job',e:'doesn\'t + forma base.'}
]},
{id:'past',g:'Gramática essencial',name:'Past simple',sub:'Regulares, irregulares, didn\'t e did, was/were',
L:[
{h:'Past simple regular: + ed',p:'<table><tr><th>Regra</th><th>Exemplo</th></tr><tr><td>Normal: + ed</td><td>work → worked, play → played</td></tr><tr><td>termina em e: + d</td><td>live → lived, like → liked</td></tr><tr><td>consoante + y: → ied</td><td>study → studied, try → tried</td></tr><tr><td>cons.+vogal+cons. curto: dobra</td><td>stop → stopped, plan → planned</td></tr></table>',ex:[['I worked yesterday.','Trabalhei ontem.'],['She studied for the exam.','Ela estudou para o exame.'],['The bus stopped.','O autocarro parou.']]},
{h:'Pronúncia do -ed',p:'Três sons: <b>/t/</b> depois de p, k, s, sh, ch, f (worked, stopped). <b>/d/</b> depois de som vozeado (played, lived). <b>/ɪd/</b> só depois de t ou d (wanted, needed). Não digas "work-ed".',ex:[['worked','som final /t/'],['played','som final /d/'],['wanted','som final /ɪd/']]},
{h:'Irregulares mais usados (decorar)',p:'<table><tr><td>be → was / were</td><td>go → went</td><td>have → had</td></tr><tr><td>do → did</td><td>make → made</td><td>say → said</td></tr><tr><td>see → saw</td><td>come → came</td><td>take → took</td></tr><tr><td>get → got</td><td>give → gave</td><td>eat → ate</td></tr><tr><td>drink → drank</td><td>buy → bought</td><td>bring → brought</td></tr><tr><td>think → thought</td><td>teach → taught</td><td>write → wrote</td></tr><tr><td>read → read</td><td>speak → spoke</td><td>drive → drove</td></tr><tr><td>leave → left</td><td>meet → met</td><td>sleep → slept</td></tr><tr><td>feel → felt</td><td>find → found</td><td>know → knew</td></tr><tr><td>tell → told</td><td>sit → sat</td><td>run → ran</td></tr><tr><td>begin → began</td><td>forget → forgot</td><td>put → put</td></tr><tr><td>send → sent</td><td>spend → spent</td><td>lose → lost</td></tr><tr><td>pay → paid</td><td>sell → sold</td><td>wear → wore</td></tr></table>',ex:[['I went to Luanda last week.','Fui a Luanda na semana passada.'],['My father drove me to school.','O meu pai levou-me à escola de carro.'],['I bought a new phone.','Comprei um telemóvel novo.']]},
{h:'Negativa e pergunta: did',p:'Negativa: <b>didn\'t + forma base</b>. Pergunta: <b>Did + sujeito + forma base</b>. O passado fica só no did.',ex:[['I didn\'t go to work.','Não fui trabalhar.'],['Did you see the video?','Viste o vídeo?'],['She didn\'t buy anything.','Ela não comprou nada.']],t:'Erro comum: "I didn\'t went". O correto é "I didn\'t go".'},
{h:'was / were e expressões de tempo',p:'I / he / she / it <b>was</b>; you / we / they <b>were</b>. Palavras de passado: <b>yesterday, last week, last year, two days ago, in 2020</b>.',ex:[['I was late this morning.','Cheguei atrasado esta manhã.'],['We were at home yesterday.','Estávamos em casa ontem.'],['I had to wait a long time for the bus.','Tive de esperar muito pelo autocarro.']]}
],
Q:[
{t:'type',q:'Passado de "work":',a:['worked'],e:'Regular.'},
{t:'type',q:'Passado de "study":',a:['studied'],e:'y → ied.'},
{t:'type',q:'Passado de "stop":',a:['stopped'],e:'Dobra o p.'},
{t:'type',q:'Passado de "live":',a:['lived'],e:'Termina em e: + d.'},
{t:'type',q:'Passado de "go":',a:['went'],e:'Irregular.'},
{t:'type',q:'Passado de "buy":',a:['bought'],e:'Irregular.'},
{t:'type',q:'Passado de "eat":',a:['ate'],e:'Irregular.'},
{t:'type',q:'Passado de "write":',a:['wrote'],e:'Irregular.'},
{t:'type',q:'Passado de "think":',a:['thought'],e:'Irregular.'},
{t:'type',q:'Passado de "drive":',a:['drove'],e:'Irregular.'},
{t:'type',q:'Passado de "teach":',a:['taught'],e:'Irregular.'},
{t:'type',q:'Passado de "leave":',a:['left'],e:'Irregular.'},
{t:'type',q:'Passado de "speak":',a:['spoke'],e:'Irregular.'},
{t:'type',q:'Passado de "pay":',a:['paid'],e:'Irregular (não "payed").'},
{t:'type',q:'Passado de "have":',a:['had'],e:'Irregular.'},
{t:'mc',q:'I ___ to work yesterday.',o:['didn\'t went','didn\'t go','don\'t went'],a:1,e:'didn\'t + forma base.'},
{t:'mc',q:'___ you see the video?',o:['Do','Did','Was'],a:1,e:'Pergunta no passado: Did.'},
{t:'mc',q:'They ___ at home last night.',o:['was','were','are'],a:1,e:'they → were.'},
{t:'mc',q:'I ___ late this morning.',o:['were','was','am'],a:1,e:'I → was.'},
{t:'mc',q:'"wanted" pronuncia-se com o som final…',o:['/t/','/d/','/ɪd/'],a:2,e:'Depois de t ou d: /ɪd/.'},
{t:'mc',q:'Qual é o passado de "must" (obrigação)?',o:['musted','had to','must have'],a:1,e:'must não tem passado: had to.'},
{t:'order',q:'O meu pai levou-me à escola de carro.',w:'My father drove me to school',e:'drive → drove.'},
{t:'order',q:'Eu não comprei nada ontem.',w:'I didn\'t buy anything yesterday',e:'didn\'t + buy.'}
]},
];

const U14 = ['u14town','u14pics','u14prep','u14going','u14plans','u14past','u14verbs','u14dirs','u14read'];
const ORDER = [...U14,'cont','modal','pron','read','listen','u11a','u11food','u11some','u11can','u11read','u12clo','u12nat','u12pref','u12like','u12much','u12read','base','there','nouns','quant','objpos','pronall','adj','comp','present','presc','past','pastv','pastc','verbs','dirs','talk'];
EXAM_MODULES.forEach((m) => (m.unit = 13));
const ALL = [...UNIT14_MODULES, ...EXAM_MODULES, ...UNIT_MODULES, ...BASE_MODULES, ...MORE_MODULES];
export const MODULES = ORDER.map((id) => ALL.find((m) => m.id === id));
// exame que estás a preparar agora (a ficha mais recente)
export const EXAM = U14;
export const CURRENT_UNIT = 14;
// módulos de cada ficha (para o simulado de cada unidade)
export const UNITS = {
  14: U14,
  13: ['cont', 'modal', 'pron', 'read', 'listen'],
  11: ['u11a', 'u11food', 'u11some', 'u11can', 'u11read'],
  12: ['u12clo', 'u12nat', 'u12pref', 'u12like', 'u12much', 'u12read'],
};

/* ---- Imagens: galerias nas lições e perguntas de identificar figuras ---- */
// gerador fixo (as opções ficam iguais no servidor e no browser)
const seeded = (s) => () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
const byId = (id) => MODULES.find((m) => m.id === id);

byId('cont').L[0].gal = CONTAINERS;
byId('read').L[1].gal = SCHOOL;
// no treino há também "ver a figura → escolher" e "ouvir → escolher a figura"
byId('cont').Q.push(...picQuestions(CONTAINERS, seeded(13)).filter((q) => q.t !== 'type'));
byId('read').Q.push(...picQuestions(SCHOOL, seeded(7)));
byId('u14pics').Q.push(...picQuestions(PLACES, seeded(14)).filter((q) => q.t !== 'type'));

// imagem de apoio em perguntas que já existiam
const IMG = {
  'I play in the ___.': 'playground',
  'I sit next to a ___.': 'boy',
  'I color with my ___.': 'crayons',
  'A computer has a ___.': 'computer',
  'Plural de "box":': 'box',
  'Plural de "child":': 'children',
  'Plural de "person":': 'people',
  'Plural de "knife":': 'knife',
  'Plural de "tooth":': 'tooth',
  'Plural de "city":': 'city',
};
MODULES.forEach((m) => m.Q.forEach((q) => { q.m = m.id; if (m.unit) q.u = m.unit; if (IMG[q.q]) q.img = IMG[q.q]; }));
