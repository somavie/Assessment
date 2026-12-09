/* Units 11 e 12 · Assessment Prep (fichas do curso), exercício a exercício.
   Os textos de leitura foram reescritos por nós com a mesma informação das fichas. */
import { picQuestions, FOOD, CLOTHES, PICS } from "@/components/Pictures";

const X = (sec, ins, items) => items.map((q) => ({ ...q, x: true, sec, ins }));
const gap = (q, a, e, extra = {}) => ({ t: "gap", q, a: a.map((g) => (Array.isArray(g) ? g : [g])), e, ...extra });
const mc = (q, o, a, e, extra = {}) => ({ t: "mc", q, o, a, e, ...extra });
const U11 = "Unit 11 · Food, abilities, quantities";
const U12 = "Unit 12 · Clothes, preferences, quantities";

/* ---------- textos ---------- */
const LUNCH_P =
  "Skipping lunch? Most people do, and companies lose because of it. A study in the United States asked more than 1,000 workers about their day. 81 per cent of them do not take a real lunch break: they stay at their desk in the middle of the day. Workers who don't take a break often feel less productive at around 3 pm, and the problem can also affect their creativity. Even active workers who never stop have a bigger risk of heart disease. The company that did the study, Right Management, says that many workers feel they can't take a break because they have too much work to do. This can mean that stress is going up. In the UK, a health company called BUPA says that only three in ten people take their full lunch hour. Half of the people in their survey said their workload is too heavy, so they can't find a good reason to stop. Workers are less productive, and this costs small businesses about 50 million pounds a day. Dr Jenny Leeser, a doctor who works in occupational health, says that 21 per cent of UK workers can't concentrate without five or more coffees or other caffeinated drinks a day. But a lunch break can be more effective than drinking coffee all day. She also says that one long hour is not always the best answer: the best idea is to take regular short breaks during the day to stay alert.";

const LIBERTY_P =
  "Every year more than a million people move to the United States to start a new life, and many of them who arrive in New York see the Statue of Liberty first. The statue stands on Liberty Island, near Manhattan. Many people think it belongs to New York, but the island is federal property, so the statue belongs to the whole country. It is the tallest statue in America and one of the most famous American symbols. " +
  "The statue is enormous. From the torch at the top down to her feet on the pedestal, she is just over 151 feet tall. If you measure from the ground, including the pedestal, she is more than 305 feet tall. Her waist is 35 feet, the tablet in her hand is 23 feet long and her index finger is 8 feet long. " +
  "America paid for and built the pedestal, but the statue itself was a gift from France. America was once ruled by Great Britain, and France helped the Americans in the Revolutionary War with money, soldiers and weapons. So it makes sense that a statue that represents freedom was made by France and America together. The statue was finished and dedicated on 28 October 1886, a little more than one hundred years after American independence, by its designer, Frédéric Auguste Bartholdi. " +
  "Bartholdi did more than anyone to make the statue happen. He got approval from France and from the United States, he led the fundraising in France and he designed how the statue looks. Her appearance comes partly from Libertas, the Roman goddess of freedom. The torch shows how liberty lights up the world. The seven rays on the crown represent the sun, the seven seas and the seven continents, and also how liberty lights up the world. Bartholdi used his own mother as the model for the face. " +
  "Bartholdi designed the outside, but the inside was engineered by Gustave Eiffel, the man famous for the tower in Paris. Eiffel used a flexible structure so that heat, cold and strong winds from the ocean would not crack the statue. Because of this, the statue can move about three inches on a windy day, and the torch can move five inches when the wind is stronger than 50 miles per hour. Eiffel also added two spiral staircases inside so that visitors can climb to the crown. " +
  "Today most people love the statue, but in the 1870s many Americans criticised it. Some said that an American monument should be designed by Americans, not by a Frenchman. Others said it was not really a gift, because Americans had to pay for the pedestal. And after the Panic of 1873 the country was in an economic depression, so many people thought the money should not be spent on a giant French statue. The author thinks most Americans now agree it was a good investment.";

/* ---------- módulos ---------- */
export const UNIT_MODULES = [
/* ============================ UNIT 11 ============================ */
{id:"u11a",unit:11,g:U11,name:"Short answers e have got",sub:"Section A: Do/Be/Can, have got, haven't got",
L:[
{h:"Respostas curtas (short answers)",p:"Em inglês não se responde só \"Yes\" ou \"No\". Repete-se o <b>verbo auxiliar da pergunta</b>.<table><tr><th>Pergunta</th><th>Sim</th><th>Não</th></tr><tr><td>Can you dance?</td><td>Yes, I can.</td><td>No, I can't.</td></tr><tr><td>Do you have a sister?</td><td>Yes, I do.</td><td>No, I don't.</td></tr><tr><td>Does your mother like pizza?</td><td>Yes, she does.</td><td>No, she doesn't.</td></tr><tr><td>Are you from Argentina?</td><td>Yes, I am.</td><td>No, I'm not.</td></tr><tr><td>Has he got a car?</td><td>Yes, he has.</td><td>No, he hasn't.</td></tr></table>",ex:[["Can dolphins talk? No, they can't.","Os golfinhos falam? Não."],["Do your friends like horror movies? Yes, they do.","Os teus amigos gostam de filmes de terror? Sim."],["Are you a student? Yes, I am.","És estudante? Sim."]],t:"O sujeito da resposta muda: \"your mother\" → she, \"your friends\" → they, \"you and your sister\" → we."},
{h:"have got / has got",p:"<b>have got</b> = ter (muito usado no inglês britânico). I / you / we / they <b>have got</b> ('ve got). He / she / it <b>has got</b> ('s got).<table><tr><th>Afirmativa</th><th>Negativa</th><th>Pergunta</th></tr><tr><td>She has got long hair.</td><td>She hasn't got long hair.</td><td>Has she got long hair?</td></tr><tr><td>They have got two sons.</td><td>They haven't got any sons.</td><td>Have they got any sons?</td></tr></table>",ex:[["We have got three balls.","Temos três bolas."],["Alan has got a new car.","O Alan tem um carro novo."],["I haven't got a scarf.","Não tenho cachecol."]],t:"Truque: nomes no plural (Mark and Leo, my parents, Nick, Jack and Leo) → have got. Um só (Alan, Jane, it, my sister) → has got."}
],
Q:[
...X("A1 · Short answers","Match the Do, Be, Can questions and answers.",[
mc("Can you dance?",["No, I can't.","No, I don't.","Yes, I am."],0,"Can → can't."),
mc("Do you have a sister?",["No, I don't.","No, I can't.","Yes, she does."],0,"Do → don't."),
mc("Does your mother like pizza?",["Yes, she does.","Yes, she can.","Yes, she is."],0,"Does → does; your mother → she."),
mc("Are you from Argentina?",["Yes, I am.","Yes, I do.","Yes, I can."],0,"Are → am."),
mc("Do you go to school in the morning?",["No, I don't.","No, I'm not.","No, I can't."],0,"Do → don't."),
mc("Can your mother cook?",["Yes, she can.","Yes, she does.","Yes, she has."],0,"Can → can."),
mc("Does your father have a car?",["Yes, he has.","Yes, he can.","No, they can't."],0,"Na ficha a resposta é \"Yes, he has\". No inglês do dia a dia também se diz \"Yes, he does\" (porque a pergunta usa does)."),
mc("Do your friends like horror movies?",["Yes, they do.","Yes, they are.","Yes, she does."],0,"your friends → they; Do → do."),
mc("Can dolphins talk?",["No, they can't.","No, they don't.","No, I can't."],0,"dolphins → they; Can → can't."),
mc("Do you and your sister have a computer?",["Yes, we have.","Yes, I am.","Yes, they do."],0,"you and your sister → we. Na ficha: \"Yes, we have\" (também se diz \"Yes, we do\")."),
]),
...X("A2.1 · have / has got","Write the correct form (have got / has got).",[
gap("We ___ three balls.",[["have got","'ve got"]],"we → have got."),
gap("She ___ long brown hair.",[["has got","'s got"]],"she → has got."),
gap("Alan ___ a new car.",[["has got","'s got"]],"Alan (he) → has got."),
gap("Mark and Leo ___ a camera.",["have got"],"Duas pessoas → have got."),
gap("Jane ___ a little puppy.",["has got"],"Jane (she) → has got."),
gap("It ___ a long tail.",[["has got","'s got"]],"it → has got."),
gap("I ___ some apples in my bag.",[["have got","'ve got"]],"I → have got."),
gap("My parents ___ a big garden.",["have got"],"parents (plural) → have got."),
gap("They ___ two sons.",[["have got","'ve got"]],"they → have got."),
gap("We ___ good teachers.",[["have got","'ve got"]],"we → have got."),
gap("Nick, Jack and Leo ___ two hamsters in the cage.",["have got"],"Três pessoas → have got."),
gap("My sister ___ a new boyfriend.",["has got"],"my sister (she) → has got."),
gap("They ___ good video films.",[["have got","'ve got"]],"they → have got."),
gap("My friend ___ a super PC game.",["has got"],"my friend (he/she) → has got."),
gap("We ___ lots of friends.",[["have got","'ve got"]],"we → have got."),
gap("Snow White ___ seven dwarfs.",["has got"],"Snow White (she) → has got."),
].map((q) => ({...q, bank:["have got","has got"]}))),
...X("A2.2 · haven't / hasn't got","Write the negative form (haven't got / hasn't got).",[
gap("We ___ got any cheese in the fridge.",[["haven't","have not"]],"we → haven't got."),
gap("She ___ got blue eyes.",[["hasn't","has not"]],"she → hasn't got."),
gap("Nick ___ got a karate lesson today.",[["hasn't","has not"]],"Nick (he) → hasn't got."),
gap("My sisters ___ got a bike.",[["haven't","have not"]],"sisters (plural) → haven't got."),
gap("Kate and Zoe ___ got a pet.",[["haven't","have not"]],"Duas pessoas → haven't got."),
gap("I ___ got a scarf.",[["haven't","have not"]],"I → haven't got."),
gap("They ___ got a favourite music.",[["haven't","have not"]],"they → haven't got."),
gap("He ___ got a new baseball cap.",[["hasn't","has not"]],"he → hasn't got."),
gap("Snow White ___ eight dwarfs.",[["hasn't got","has not got"]],"Aqui falta o got: hasn't got."),
gap("My friend ___ any brothers.",[["hasn't got","has not got"]],"Falta o got: hasn't got."),
gap("His father ___ got black hair.",[["hasn't","has not"]],"his father (he) → hasn't got."),
gap("Mary ___ got a favourite pet.",[["hasn't","has not"]],"Mary (she) → hasn't got."),
gap("It ___ got big ears.",[["hasn't","has not"]],"it → hasn't got."),
gap("You ___ got a nice collection.",[["haven't","have not"]],"you → haven't got."),
gap("Angels ___ a tail.",[["haven't got","have not got"]],"angels (plural), falta o got → haven't got."),
].map((q) => ({...q, bank:["haven't","hasn't","haven't got","hasn't got"]}))),
mc("___ you got a pen? — Yes, I have.",["Have","Has","Do"],0,"you → Have you got…?"),
mc("Has she got a brother? — No, she ___.",["hasn't","haven't","doesn't"],0,"has → hasn't."),
{t:"order",q:"Ele tem um carro novo.",w:"He has got a new car",e:"he → has got."}
]},

{id:"u11food",unit:11,g:U11,name:"Food, drinks e restaurantes",sub:"Section A: o que há no frigorífico e tipos de restaurante",
L:[
{h:"Comida e bebida",p:"Vira os cartões e diz a palavra em voz alta. Repara nos <b>incontáveis</b> (sem plural): cheese, honey, milk, butter, soup, ice cream, juice, cereal, ketchup, mustard, yoghurt. E nos contáveis no plural: tomatoes, oranges, carrots, grapes, eggs, bananas.",gal:FOOD,ex:[["What is there in the fridge?","O que há no frigorífico?"],["There are some eggs and there is some cheese.","Há ovos e há queijo."],["There isn't any milk.","Não há leite."]],t:"tomato → tomatoes, potato → potatoes (+es). Mas: pizzas, bananas, melons (+s)."},
{h:"Tipos de restaurante",p:"<table><tr><th>Tipo</th><th>Como é</th><th>Preço</th></tr><tr><td><b>Fine dining</b></td><td>formal, roupa elegante, empregados muito atentos, pratos especiais, para ocasiões especiais (aniversário, casamento)</td><td>$$$–$$$$</td></tr><tr><td><b>Fast food</b></td><td>serviço rápido, ao balcão ou drive-thru, comida igual em todo o lado, embalagens descartáveis</td><td>$</td></tr><tr><td><b>Café</b></td><td>café, chá, bolos, pequenos-almoços e almoços leves; ambiente descontraído, pessoas a trabalhar ou a conversar</td><td>$–$$</td></tr><tr><td><b>Buffet</b></td><td>preço fixo, as pessoas servem-se sozinhas, muita escolha (\"all you can eat\")</td><td>$$</td></tr></table>",ex:[["A burger and fries to take away, please.","Um hambúrguer e batatas fritas para levar. (fast food)"],["Could we see the wine list, please?","Podemos ver a carta de vinhos? (fine dining)"],["A cappuccino and a croissant, please.","Um cappuccino e um croissant. (café)"],["Is it all you can eat?","É à vontade? (buffet)"]]},
{h:"Frases para pedir comida",p:"Educado: <b>I'd like…</b> / <b>Could I have…?</b> / <b>Can I have…?</b>",ex:[["Are you ready to order?","Já posso anotar o pedido?"],["I'd like the chicken soup, please.","Queria a sopa de galinha, por favor."],["Could I have the bill, please?","Pode trazer a conta, por favor?"],["Eat in or take away?","Para comer aqui ou para levar?"]]}
],
Q:[
...X("A3 · Food and drinks","What is there in the fridge? Write the word for each picture.",
  ["tomatoes","oranges","carrots","eggplant","grapes","chicken","cabbage","eggs","pie","pizza","melon","cheese"].map((k) => ({t:"type",img:k,q:"What is this? Write it in English.",a:[k],e:`${k} = ${PICS[k].pt}.`}))),
...X("A4 · Types of restaurants","Read what the people say and choose the place.",[
mc("\"A burger and fries to take away, please. Can I pay at the counter?\"",["Fast-food restaurant","Restaurant","Home"],0,"take away, counter → fast food."),
mc("\"Good evening, sir. Here is the menu and the wine list.\"",["Restaurant","School cafeteria","Café"],0,"menu, wine list, formal → restaurant."),
mc("\"I'd like a cup of tea and a piece of cake, please. I'm meeting a friend here.\"",["Café","Fast-food restaurant","School cafeteria"],0,"tea, cake, encontrar amigos → café."),
mc("\"Take a tray, children, and stand in line with your class.\"",["School cafeteria","Restaurant","Home"],0,"tray, class → school cafeteria."),
mc("\"Mum, what's for dinner tonight?\"",["Home","Café","Restaurant"],0,"Mum, dinner → home."),
mc("Formal dress code, expensive, for special occasions:",["Fine dining","Fast food","Buffet"],0,"fine dining."),
mc("Fixed price, guests serve themselves:",["Buffet","Café","Fine dining"],0,"buffet."),
]),
...picQuestions(FOOD, (() => { let s = 11; return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646; })()).filter((q) => q.t !== "type"),
gap("Could I have the ___, please? (a conta)",["bill"],"bill = conta."),
mc("Eat in or take ___?",["away","out","off"],0,"take away = para levar."),
]},

{id:"u11some",unit:11,g:U11,name:"Some / any (quantifiers)",sub:"Section B: some e any com contáveis e incontáveis",
L:[
{h:"some ou any?",p:"<table><tr><th></th><th>Contáveis (plural)</th><th>Incontáveis</th></tr><tr><td>Afirmativa</td><td>I have <b>some</b> pens.</td><td>I need <b>some</b> help.</td></tr><tr><td>Negativa</td><td>He doesn't have <b>any</b> pens.</td><td>I don't need <b>any</b> money.</td></tr><tr><td>Pergunta</td><td>Do you have <b>any</b> coins?</td><td>Do we have <b>any</b> time?</td></tr></table>",ex:[["They have some apples, but they don't have any bananas.","Têm maçãs, mas não têm bananas."],["Do you have any coins for the bus? No, I don't have any.","Tens moedas para o autocarro? Não, não tenho."]],t:"Exceção: pedidos e ofertas usam some mesmo em pergunta: \"Would you like some tea?\" \"Can I have some water?\""},
{h:"Outros quantificadores",p:"<b>many / a few</b> + contáveis (many books, a few friends). <b>much / a little</b> + incontáveis (much time, a little sugar). <b>a lot of / lots of</b> servem para os dois.",ex:[["I read some interesting books last month.","Li alguns livros interessantes."],["Excuse me, I need some information about the flight.","Preciso de informação sobre o voo."]]}
],
Q:[
...X("B1 · some / any","Fill in the blanks. Use 'some' or 'any'.",[
gap("I don't need ___ money because I'm going to bring my lunch to school.",["any"],"Negativa → any."),
gap("He doesn't have ___ pens, but I have ___ pens.",["any","some"],"Negativa → any; afirmativa → some."),
gap("Our teacher didn't give us ___ homework yesterday.",["any"],"Negativa (didn't) → any."),
gap("I'm tired. Do we have ___ time to take a nap?",["any"],"Pergunta → any."),
gap("A: Do they have ___ library cards? B: No, they don't have ___.",["any","any"],"Pergunta e negativa → any, any."),
gap("Paul wants to buy ___ new shoes.",["some"],"Afirmativa → some."),
gap("Excuse me, I need ___ information about the flight to Boston.",["some"],"Afirmativa → some."),
gap("I don't have ___ paper, but Mary has ___.",["any","some"],"Negativa → any; afirmativa → some."),
gap("Mr. Smith has ___ questions that he wants to ask you.",["some"],"Afirmativa → some."),
gap("They have ___ apples, but they don't have ___ bananas.",["some","any"],"some na afirmativa, any na negativa."),
gap("I'm sorry, but we don't have ___ more tickets.",["any"],"Negativa → any."),
gap("Thomas read ___ interesting books last month.",["some"],"Afirmativa → some."),
gap("I bought ___ milk and ___ sugar at the supermarket.",["some","some"],"Afirmativa → some, some."),
gap("A: Do you have ___ coins for the bus? B: No, I don't have ___.",["any","any"],"Pergunta e negativa → any."),
gap("I need ___ help with my homework.",["some"],"Afirmativa → some."),
].map((q) => ({...q, bank:["some","any"]}))),
mc("Would you like ___ tea?",["some","any"],0,"Oferta → some (mesmo sendo pergunta)."),
mc("There aren't ___ eggs in the fridge.",["some","any"],1,"Negativa → any."),
mc("Can I have ___ water, please?",["some","any"],0,"Pedido → some."),
]},

{id:"u11can",unit:11,g:U11,name:"Can, could, be able to",sub:"Section B e C: capacidade e possibilidade",
L:[
{h:"can e could",p:"<b>can</b> = capacidade ou possibilidade <b>agora</b> (e futuro). <b>could</b> = capacidade no <b>passado</b>, ou condicional. Depois vem o verbo <b>sem to</b>.<table><tr><th></th><th>Presente</th><th>Passado</th></tr><tr><td>+</td><td>I can swim.</td><td>I could swim when I was five.</td></tr><tr><td>−</td><td>I can't swim.</td><td>I couldn't swim last year.</td></tr><tr><td>?</td><td>Can you swim?</td><td>Could you swim?</td></tr></table>",ex:[["I can ride a horse.","Sei andar a cavalo. (capacidade)"],["She can't come this evening.","Ela não pode vir esta noite. (possibilidade)"],["She could speak Chinese when she was twelve.","Sabia falar chinês aos doze anos."]],t:"Com verbos dos sentidos usa-se can/could: \"I can't see very well\", \"I could smell her cooking\"."},
{h:"be able to",p:"<b>be able to</b> = can, mas funciona em <b>todos os tempos</b>, onde can não pode ir: depois de will, should, used to, have/has (present perfect), depois de to e de verbos com -ing.<table><tr><th>Situação</th><th>Usa</th></tr><tr><td>Futuro</td><td>I will be able to / I won't be able to</td></tr><tr><td>Present perfect</td><td>I have (never) been able to / I haven't been able to</td></tr><tr><td>Depois de should / used to / would love to</td><td>be able to</td></tr><tr><td>Depois de remember / hate (+ -ing)</td><td>being able to / not being able to</td></tr><tr><td>Conseguir uma vez, com esforço (passado)</td><td>was / were able to</td></tr></table>",ex:[["Sorry, I won't be able to see you tomorrow.","Não vou poder ver-te amanhã."],["I haven't been able to answer my emails.","Não consegui responder aos emails."],["Finally we were able to find a breakdown van.","Por fim conseguimos encontrar um reboque."]],t:"Conseguiu fazer uma coisa concreta no passado (com esforço) → was/were able to, não could. \"Luckily my colleague was able to repair it.\""},
{h:"Can para possibilidade (texto da Unit 11)",p:"<b>can</b> também diz que algo é <b>possível</b>, e <b>can't</b> que <b>não é possível</b>. Is able to = can; is possible = can; is not possible = can't.",ex:[["This problem can affect creativity.","Este problema pode afetar a criatividade."],["They can't find a good reason to take a break.","Não conseguem encontrar uma boa razão para fazer pausa."],["You can't park here.","Não pode estacionar aqui."]]}
],
Q:[
...X("B2.1 · can / can't / could / couldn't","Fill in the blanks to complete the sentences.",[
gap("I ___ go to the party last night because I was sick.",["couldn't"],"Passado + negativa → couldn't."),
gap("A: ___ Noel cook Italian food? B: Yes, he ___.",["Can","can"],"Presente → Can… can."),
gap("My sister ___ swim last year, but now she ___.",["couldn't","can"],"last year → couldn't; now → can."),
gap("They ___ go shopping yesterday because the store was closed.",["couldn't"],"yesterday → couldn't."),
gap("A: ___ you read when you were four years old? B: Yes, I ___.",["Could","could"],"when you were four → Could… could."),
gap("Ellie ___ ride a bicycle. She rides it to school every day.",["can"],"Agora, todos os dias → can."),
gap("I'm very tired, so I ___ go out to the park to play.",["can't"],"Agora, não é possível → can't."),
gap("A: ___ you see the moon last night? B: No, I ___.",["Could","couldn't"],"last night → Could… couldn't."),
gap("When ___ I talk to you about the company report?",["can"],"Pedido / futuro → can."),
gap("Most dinosaurs walked on land, but some ___ fly or even swim.",["could"],"Passado → could."),
gap("Excuse me, I ___ hear you right now. The music is too loud.",["can't"],"right now + não → can't."),
gap("I ___ drive a truck when I was only sixteen years old.",["could"],"when I was sixteen → could."),
gap("Douglas hit the tree because he ___ stop his car.",["couldn't"],"Passado + não → couldn't."),
gap("How many hot dogs ___ you eat at one time?",["can"],"Capacidade geral → can."),
gap("I ___ read without my reading glasses. Where are they?",["can't"],"Agora, não consigo → can't."),
].map((q) => ({...q, bank:["can","can't","could","couldn't"]}))),
...X("B2.2 · can, could, be able to","Complete with can, could, be able to, can't, couldn't or not be able to.",[
gap("___ you translate into Spanish?",[["Can","Could"]],"Pedido → Can / Could."),
gap("I have ___ start the engine. I think it has broken down. (not)",[["not been able to"]],"Depois de have → not been able to."),
gap("His daughter ___ speak three languages when she was only seven.",[["could","was able to"]],"Passado → could."),
gap("Sorry, I will ___ see you tomorrow. I'll be very busy. (not)",[["not be able to"]],"Depois de will → not be able to."),
gap("I'd love ___ go with you to the museum, but I'm afraid it will be impossible.",[["to be able to"]],"Depois de would love → to be able to."),
gap("Five years ago, I ___ speak English at all. (not)",[["couldn't","could not","wasn't able to"]],"Passado → couldn't."),
gap("We had a flat tyre on the way to London, but finally we ___ find a breakdown van.",[["were able to"]],"Conseguimos com esforço → were able to."),
gap("We should ___ answer the questions without looking in a dictionary.",[["be able to"]],"Depois de should → be able to."),
gap("I ___ write with my right hand. I'm left-handed.",[["can't","cannot"]],"Presente, não consigo → can't."),
gap("They've never ___ understand a word of Russian.",[["been able to"]],"Present perfect → been able to."),
gap("___ you help me with my homework?",[["Can","Could"]],"Pedido → Can / Could."),
gap("He remembers ___ open the door after several attempts.",[["being able to"]],"Depois de remember → being able to."),
gap("She used to ___ drive on the left when she lived in England.",[["be able to"]],"Depois de used to → be able to."),
gap("He hates ___ tell her the truth. (not)",[["not being able to"]],"Depois de hate → not being able to."),
gap("We ___ meet after work if you didn't have to go to the dentist's.",[["could"]],"Condicional → could."),
gap("I ___ come tomorrow, I have to study for my exams.",[["can't","won't be able to","cannot"]],"Não vou poder → can't."),
gap("I've been so busy, I ___ answer my emails. (not)",[["haven't been able to"]],"Present perfect negativo → haven't been able to."),
gap("I will ___ get married when I am 20.",[["be able to"]],"Depois de will → be able to."),
gap("I ___ fly a helicopter.",[["can","can't"]],"Capacidade agora → can (ou can't)."),
gap("The printer wasn't working this morning, but luckily my colleague ___ repair it in the end.",[["was able to"]],"Conseguiu, com esforço, no passado → was able to."),
]),
...X("C2.3 · Rewrite with can / can't","Rewrite the sentences using 'can' or 'can't'.",[
{t:"type",q:"The boss is able to meet you now.",a:["The boss can meet you now."],e:"is able to → can."},
{t:"type",q:"Taking lots of breaks has the ability to make you more productive.",a:["Taking lots of breaks can make you more productive."],e:"has the ability to → can."},
{t:"type",q:"Is it possible for us to go home now?",a:["Can we go home now?"],e:"Is it possible for us…? → Can we…?"},
{t:"type",q:"It is not possible for you to park here.",a:["You can't park here.","You cannot park here."],e:"not possible → can't."},
{t:"type",q:"It is possible for you to smoke outside.",a:["You can smoke outside."],e:"possible → can."},
{t:"type",q:"The battery is able to last up to 10 hours.",a:["The battery can last up to 10 hours.","The battery can last up to ten hours."],e:"is able to → can."},
{t:"type",q:"I'm afraid, I'm unable to help you.",a:["I'm afraid I can't help you.","I'm afraid, I can't help you.","I'm afraid I cannot help you."],e:"unable to → can't."},
{t:"type",q:"Where is it possible for me to buy a coffee machine?",a:["Where can I buy a coffee machine?"],e:"Where is it possible for me…? → Where can I…?"},
].map((q) => ({...q, ins:"Rewrite the sentence using 'can' or 'can't'."}))),
]},

{id:"u11read",unit:11,g:U11,name:"Reading: Skipping lunch",sub:"Section C: ler, responder e vocabulário de compras",
P:LUNCH_P,
L:[
{h:"Vocabulário do texto",p:"Lê o texto acima (toca nas frases para ouvir). Estas palavras são a chave das perguntas.",ex:[["to skip lunch","saltar o almoço"],["a lunch break","pausa para almoço"],["productive / productivity","produtivo / produtividade"],["heart disease","doença cardíaca"],["workload","carga de trabalho"],["caffeinated drinks","bebidas com cafeína"],["to stay alert","manter-se atento"]]},
{h:"Compras (vídeo Mr Winner goes shopping)",p:"Na ficha há um vídeo sobre compras num supermercado. O inglês que precisas:",ex:[["How much is the plastic bag?","Quanto custa o saco de plástico?"],["He takes some bananas.","Ele leva bananas."],["He takes a bottle of wine.","Ele leva uma garrafa de vinho."],["How many cans of beer does he take?","Quantas latas de cerveja leva?"],["Do you want to pay by cash or by card?","Quer pagar em dinheiro ou com cartão?"]],t:"how many + contáveis (cans, bananas); how much + incontáveis e preços (bread, money, How much is it?)."}
],
Q:[
...X("C2.1 · Reading","Read the text and answer the questions.",[
mc("What happens when workers don't take a lunch break?",["They feel less productive, especially around 3 pm.","They become more creative.","They drink less coffee."],0,"Less productive at around 3 pm, and it can affect creativity.",{ev:"Workers who don't take a break often feel less productive at around 3 pm, and the problem can also affect their creativity."}),
mc("What medical problem could they have?",["Heart disease","Bad eyes","A broken leg"],0,"heart disease.",{ev:"Even active workers who never stop have a bigger risk of heart disease."}),
mc("Why do workers feel that they cannot take a lunch break?",["Because they have too much work to do.","Because the food is bad.","Because the boss doesn't allow it."],0,"too much work.",{ev:"many workers feel they can't take a break because they have too much work to do."}),
mc("What is more effective than drinking caffeinated drinks, according to Dr Jenny Leeser?",["A lunch break","More coffee","Working faster"],0,"a lunch break.",{ev:"But a lunch break can be more effective than drinking coffee all day."}),
mc("What is better than taking a one-hour lunch break?",["Taking regular short breaks during the day","Not taking any breaks","Drinking five coffees"],0,"regular short breaks.",{ev:"the best idea is to take regular short breaks during the day to stay alert."}),
mc("How many workers in the US study don't take a real lunch break?",["81 per cent","21 per cent","Three in ten"],0,"81%.",{ev:"81 per cent of them do not take a real lunch break."}),
]),
...X("C1 · Shopping (vídeo)","Grammar from the video 'Mr Winner goes shopping'.",[
{t:"order",q:"Ele leva um saco de plástico? Não.",c:["No,","he","doesn't."],e:"Resposta curta: No, he doesn't."},
{t:"type",q:"He takes any bread.",pre:"He takes any bread.",a:["He takes some bread."],e:"Afirmativa → some."},
gap("He takes ___ bananas.",["some"],"Afirmativa → some."),
{t:"order",q:"Ele leva uma garrafa de vinho.",c:["He","takes","a","bottle","of","wine."],e:"a bottle of + líquido."},
{t:"type",q:"How much cans of beer does he take?",pre:"How much cans of beer does he take?",a:["How many cans of beer does he take?"],e:"cans é contável → How many."},
]),
{t:"write",q:"Do you take a lunch break at school or work? Is it a good idea? Why?",min:35,need:[{l:"Opinião (I think / In my opinion)",r:"\\b(i think|in my opinion|i believe|personally)\\b"},{l:"can / can't",r:"\\b(can|can't|cannot)\\b"},{l:"Uma razão com because",r:"\\bbecause\\b"}],starters:["I usually","In my opinion,","because","A break can","I can't"],model:"I usually take a short lunch break at school. In my opinion, it is a good idea because I can rest and eat something healthy. When I don't stop, I can't concentrate in the afternoon and I feel tired. A short walk can also help me to stay alert.",e:"Opinião + can/can't + razão."}
]},

/* ============================ UNIT 12 ============================ */
{id:"u12clo",unit:12,g:U12,name:"Clothes",sub:"Section A: picture matching e definições",
L:[
{h:"A roupa",p:"Vira os cartões e repete. Repara: <b>jeans, trousers, trainers</b> são sempre plural (a pair of jeans).<table><tr><th>Palavra</th><th>Português</th></tr><tr><td>hat</td><td>chapéu</td></tr><tr><td>sweatshirt</td><td>sweat (de algodão)</td></tr><tr><td>shirt</td><td>camisa (com botões)</td></tr><tr><td>jeans</td><td>calças de ganga</td></tr><tr><td>skirt</td><td>saia</td></tr><tr><td>jacket</td><td>casaco curto, blusão</td></tr><tr><td>jumper</td><td>camisola de lã</td></tr><tr><td>trainers</td><td>ténis</td></tr><tr><td>T-shirt</td><td>t-shirt (manga curta)</td></tr><tr><td>coat</td><td>casaco comprido (inverno)</td></tr><tr><td>top</td><td>blusa / top</td></tr><tr><td>trousers</td><td>calças</td></tr></table>",gal:CLOTHES,ex:[["She's wearing a blue skirt and a white top.","Ela tem vestida uma saia azul e um top branco."],["Put on your coat, it's cold!","Veste o casaco, está frio!"],["I need a new pair of trainers.","Preciso de uns ténis novos."]],t:"wear = ter vestido/usar; put on = vestir; take off = tirar."}
],
Q:[
...X("A1 · Picture matching","Write the correct word for the picture.",
  ["hat","shirt","jeans","trainers","T-shirt","coat","top"].map((k) => ({t:"type",img:k,q:"What is this? Write it in English.",a:[k],bank:["hat","sweatshirt","shirt","jeans","skirt","jacket","jumper","trainers","T-shirt","coat","top","trousers"],e:`${k} = ${PICS[k].pt}.`}))),
...X("A2 · Gap fill","Complete the definitions.",[
gap("Casual denim trousers are called ___.",["jeans"],"denim = ganga → jeans."),
gap("You wear a ___ on your head.",["hat"],"head → hat."),
gap("___ are a type of sports shoe.",[["Trainers"]],"sports shoe → trainers."),
gap("A ___ is a casual short-sleeved top.",["T-shirt"],"short-sleeved → T-shirt."),
gap("A ___ is similar to a jumper, but made of cotton.",["sweatshirt"],"cotton (algodão) → sweatshirt."),
gap("Girls wear a ___ on their bottom half.",["skirt"],"bottom half (parte de baixo) → skirt."),
gap("Girls and boys wear ___ to keep their legs warm.",["trousers"],"legs → trousers."),
gap("You put a ___ on over your clothes to go out in winter.",["coat"],"winter, over your clothes → coat."),
gap("A smart top with buttons is called a ___.",["shirt"],"buttons → shirt."),
gap("You wear a ___ on your top half. It's normally made of wool.",["jumper"],"wool (lã) → jumper."),
].map((q) => ({...q, bank:["hat","sweatshirt","shirt","jeans","skirt","jacket","jumper","trainers","T-shirt","coat","top","trousers"]}))),
...picQuestions(CLOTHES, (() => { let s = 12; return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646; })()).filter((q) => q.t !== "type"),
mc("Calças de ganga são sempre…",["plural: jeans","singular: a jean"],0,"jeans, trousers, trainers → plural."),
]},

{id:"u12nat",unit:12,g:U12,name:"Countries e nationalities",sub:"Section A: country → nationality → language",
L:[
{h:"Países e nacionalidades",p:"Em inglês, países e nacionalidades escrevem-se sempre com <b>letra maiúscula</b>.<table><tr><th>Country</th><th>Nationality</th></tr><tr><td>the United States of America (the USA)</td><td>American</td></tr><tr><td>the United Kingdom (the UK)</td><td>British</td></tr><tr><td>England</td><td>English</td></tr><tr><td>Scotland</td><td>Scottish</td></tr><tr><td>Wales</td><td>Welsh</td></tr><tr><td>Ireland</td><td>Irish</td></tr><tr><td>Canada</td><td>Canadian</td></tr><tr><td>Australia</td><td>Australian</td></tr><tr><td>Angola</td><td>Angolan</td></tr><tr><td>Portugal</td><td>Portuguese</td></tr><tr><td>Brazil</td><td>Brazilian</td></tr><tr><td>France</td><td>French</td></tr><tr><td>Spain</td><td>Spanish</td></tr><tr><td>China</td><td>Chinese</td></tr></table>",ex:[["I'm from Angola. I'm Angolan.","Sou de Angola. Sou angolano."],["She's from Wales. She's Welsh.","Ela é do País de Gales. É galesa."],["The UK is England, Scotland, Wales and Northern Ireland.","O Reino Unido é…"]],t:"the + países com \"United\", \"Kingdom\", \"States\": the UK, the USA. Sem the: England, Canada, Angola."}
],
Q:[
...X("A3 · Countries and nationalities","Complete with the nationality or the country.",[
gap("Someone from the USA is ___.",["American"],"USA → American."),
gap("Someone from Australia is ___.",["Australian"],"Australia → Australian."),
gap("Someone from the UK is ___.",["British"],"UK → British."),
gap("Someone from Canada is ___.",["Canadian"],"Canada → Canadian."),
gap("Someone from England is ___.",["English"],"England → English."),
gap("Someone from Ireland is ___.",["Irish"],"Ireland → Irish."),
gap("Someone from Scotland is ___.",["Scottish"],"Scotland → Scottish."),
gap("Someone from Wales is ___.",["Welsh"],"Wales → Welsh."),
gap("A Canadian person is from ___.",["Canada"],"Canadian → Canada."),
gap("A Welsh person is from ___.",["Wales"],"Welsh → Wales."),
]),
gap("I'm from Angola. I'm ___.",["Angolan"],"Angola → Angolan."),
gap("Cristiano Ronaldo is from Portugal. He's ___.",["Portuguese"],"Portugal → Portuguese."),
gap("People in Brazil are ___.",["Brazilian"],"Brazil → Brazilian."),
mc("Qual está correta?",["She is english.","She is English.","She is England."],1,"Nacionalidade com maiúscula: English."),
mc("___ UK has four countries.",["The","—","A"],0,"the UK."),
]},

{id:"u12pref",unit:12,g:U12,name:"Prefer, would prefer, would rather",sub:"Section B: falar de preferências",
L:[
{h:"As três estruturas",p:"<table><tr><th>Estrutura</th><th>Quando</th><th>Exemplo</th></tr><tr><td><b>prefer</b> + -ing / nome</td><td>gostos gerais</td><td>I prefer living on my own. I prefer chocolate ice cream.</td></tr><tr><td><b>would prefer</b> + to + verbo / nome</td><td>escolha concreta, agora</td><td>I'd prefer to go to the cinema. I'd prefer a beach holiday.</td></tr><tr><td><b>would rather</b> + verbo (sem to)</td><td>escolha concreta, agora</td><td>I'd rather go home now.</td></tr></table>",ex:[["I prefer chocolate to strawberry ice cream.","Prefiro chocolate a morango."],["I'd prefer to sit in the garden rather than watch TV.","Preferia sentar-me no jardim a ver TV."],["I'd rather talk to him in person than call him.","Preferia falar com ele pessoalmente a telefonar."]],t:"Negativa: would prefer NOT to drive; would rather NOT go."},
{h:"Comparar: to, rather than, than",p:"<b>prefer</b> A <b>to</b> B (prefer coffee to tea; prefer walking to running).<br><b>would prefer to</b> A <b>rather than</b> B.<br><b>would rather</b> A <b>than</b> B (I'd rather live in Paris than in London).",ex:[["I prefer trains to cars.","Prefiro comboios a carros."],["I'd rather go to the cinema than to the theatre.","Prefiro ir ao cinema do que ao teatro."]],t:"Truque para \"Do you prefer / Would you prefer to / Would you rather\": olha para o verbo a seguir. -ing → Do you prefer. to + verbo → Would you prefer. Verbo sem to → Would you rather."},
{h:"Conversar sobre preferências",p:"Responde sempre com uma razão (because…).",ex:[["Do you prefer texting or talking on the phone?","Preferes mensagens ou falar ao telefone?"],["I prefer talking on the phone because it's more personal.","Prefiro falar porque é mais pessoal."],["Would you rather go on holiday with your friends or with your family?","Preferias ir de férias com amigos ou família?"]]}
],
Q:[
...X("B1 · Do you prefer / Would you prefer to / Would you rather","Choose the right start for each question.",
  [["___ to go on a package tour or a cruise?",1],["___ watching a film at home or at the cinema?",0],["___ being home-loving or party-loving?",0],["___ go on holiday with your friends or with your family?",2],["___ to work at home or in an office?",1],["___ be an only child or have brothers and sisters?",2],["___ being good-looking and poor or being ugly and rich?",0],["___ to live in the past or in the future?",1],["___ living with no mobile phone or living with no friends?",0],["___ find your perfect job or find the love of your dreams?",2],["___ know every time someone lies to you or have everyone believe everything you say?",2],["___ taking care of a cat or taking care of a dog?",0],["___ have a nose like Pinocchio or have ears like Dumbo?",2],["___ to be SpongeBob or be Patrick?",1]]
  .map(([q,a]) => mc(q,["Do you prefer","Would you prefer","Would you rather"],a,["Vem -ing → Do you prefer.","Vem to + verbo → Would you prefer.","Vem verbo sem to → Would you rather."][a]))),
...X("B2 · Choose the best answer","Choose the best answer to fill the gap.",[
mc("I prefer coffee ___ tea.",["to","than","from"],0,"prefer A to B."),
mc("I don't fancy the theatre again. I'd rather ___ to the cinema.",["to","go","going"],1,"would rather + verbo sem to."),
mc("Although I love relaxing on beaches, I think I prefer ___ in the mountains.",["walk","walking"],1,"prefer + -ing."),
mc("I'd rather speak to him in person ___ things over the phone.",["than discuss","to discussing","to discuss"],0,"would rather A than B (sem to)."),
mc("I prefer trains ___ cars.",["from","than","to"],2,"prefer A to B."),
mc("I'm not a big fan of cars; I prefer ___ by train.",["travelling","travel"],0,"prefer + -ing."),
mc("If I had a choice I think I'd rather ___ London.",["live in Paris than in","live in Paris to","to live in Paris than"],0,"would rather + verbo + than."),
mc("They'd rather have lunch inside, but I'd prefer ___ outside in the garden.",["eat","eating","to eat"],2,"would prefer + to + verbo."),
]),
{t:"write",q:"Escolhe uma: \"Would you rather live in the past or in the future?\" ou \"Do you prefer texting or talking on the phone?\" Responde com razões.",min:30,need:[{l:"prefer / would rather / would prefer",r:"\\b(prefer|would rather|'d rather)\\b"},{l:"Uma razão com because",r:"\\bbecause\\b"},{l:"Comparar (than / to / more…)",r:"\\b(than|rather than|more \\w+|\\w+er)\\b"}],starters:["I'd rather","I prefer","because","rather than","It's more"],model:"I'd rather live in the future than in the past because there will be better technology and medicine. People will be able to travel faster and cure more diseases. However, I prefer the music from the past, because it is more relaxing.",e:"Preferência + razão + comparação."}
]},

{id:"u12like",unit:12,g:U12,name:"Would like / would like to",sub:"Section B: pedir e oferecer com educação",
L:[
{h:"would like + nome · would like to + verbo",p:"<b>I would like</b> (I'd like) é a forma educada de <b>I want</b>.<table><tr><th>+ nome</th><th>+ verbo</th></tr><tr><td>I'd like a cup of tea.</td><td>I'd like to drink tea.</td></tr><tr><td>Would you like a sandwich?</td><td>Would you like to see a movie?</td></tr><tr><td>He wouldn't like a coffee.</td><td>He wouldn't like to work on Saturday.</td></tr></table>Respostas: <b>Yes, I would.</b> / <b>No, I wouldn't.</b> (ou, mais educado: No, thank you.)",ex:[["I'm thirsty. I would like a glass of water, please.","Tenho sede. Queria um copo de água."],["Would you like to come with us? Yes, I would.","Queres vir connosco? Sim."],["What would you like to do tomorrow?","O que gostarias de fazer amanhã?"]],t:"Nunca se contrai a resposta curta: \"Yes, I would\" (não \"Yes, I'd\")."}
],
Q:[
...X("B3 · would like","Fill in the blanks to complete the sentences.",[
gap("I'm thirsty. I ___ a glass of water, please.",[["would like","'d like"]],"+ nome → would like."),
gap("A: ___ you ___ a break? B: Yes, we ___.",["Would","like","would"],"Would you like + nome? Yes, we would."),
gap("I don't understand this. I ___ some help with my homework.",[["would like","'d like"]],"+ nome (help) → would like."),
gap("Patrick ___ go to the supermarket. He needs milk.",[["would like to","'d like to"]],"+ verbo → would like to."),
gap("A: ___ Tom ___ come with us? B: Yes, he ___.",["Would","like to","would"],"Would… like to + verbo; Yes, he would."),
gap("A: Can I help you? B: Yes, I ___ a ticket to Melbourne.",[["would like","'d like"]],"+ nome → would like."),
gap("My friends ___ come to the party next week.",[["would like to","'d like to"]],"+ verbo → would like to."),
gap("A: ___ you ___ work on Saturday? B: No, I ___.",["Would","like to",["wouldn't","would not"]],"Would… like to; No, I wouldn't."),
gap("___ you ___ chocolate ice cream or vanilla ice cream?",["Would","like"],"+ nome → Would you like…?"),
gap("A: ___ you ___ see a movie? B: No, I ___.",["Would","like to",["wouldn't","would not"]],"+ verbo → like to; No, I wouldn't."),
gap("What ___ you ___ do tomorrow?",["would","like to"],"What would you like to do?"),
]),
...X("B4 · would like vs would like to","Choose the best answer.",[
mc("I ___ travel to Spain next summer, but I don't have enough money.",["would like","would like to"],1,"+ verbo (travel) → would like to."),
mc("___ you ___ see an action movie tomorrow night?",["Would / like","Would / like to"],1,"+ verbo (see) → like to."),
mc("A: Are you ready to order? B: Yes, I ___ a sandwich, please.",["would like","would like to"],0,"+ nome → would like."),
mc("I'm bored. What ___ you ___ do this weekend?",["would / like","would / like to"],1,"+ verbo (do) → like to."),
mc("How many chocolate chip cookies ___ you ___?",["would / like","would / like to"],0,"Sem verbo a seguir → like."),
mc("___ your kids ___ play at the park next weekend?",["Would / like","Would / like to"],1,"+ verbo (play) → like to."),
mc("A: Would you like a cup of tea? B: Yes, I ___, thank you!",["would","would like"],0,"Resposta curta: Yes, I would."),
mc("I feel sick, so I ___ go home early today.",["would like","would like to"],1,"+ verbo (go) → would like to."),
mc("A: Who ___ some apple pie? B: We would!",["would like","would like to"],0,"+ nome → would like."),
mc("Which ___ you ___, strawberry or vanilla ice cream?",["would / like","would / like to"],0,"Sem verbo → like."),
mc("A: ___ you ___ drink some tea? B: Yes, I would, thank you!",["Would / like","Would / like to"],1,"+ verbo (drink) → like to."),
mc("A: Hello? B: Hello, I ___ speak to Sarah, please.",["would like","would like to"],1,"+ verbo (speak) → would like to."),
mc("A: Are you ready to order? B: Yes, I ___ try the garden salad.",["would like","would like to"],1,"+ verbo (try) → would like to."),
mc("Jim said he ___ cook dinner for us this evening.",["would like","would like to"],1,"+ verbo (cook) → would like to."),
mc("Which restaurant ___ you ___ go to tonight?",["would like","would like to"],1,"+ verbo (go) → like to."),
mc("A: Can I help you? B: Yes, I ___ buy a baseball cap.",["would like","would like to"],1,"+ verbo (buy) → would like to."),
mc("What kind of present ___ you ___ for your birthday?",["would / like","would / like to"],0,"Sem verbo → like."),
mc("A: Would you like more rice? B: Yes, we ___! We're very hungry!",["would","would like"],0,"Resposta curta: Yes, we would."),
]),
{t:"order",q:"Gostaria de falar com a Sarah, por favor.",w:"I would like to speak to Sarah please",e:"would like to + verbo."}
]},

{id:"u12much",unit:12,g:U12,name:"Much / many",sub:"Section B: how much, how many, too much, too many",
L:[
{h:"much ou many?",p:"<b>many</b> + contáveis no plural (books, people, eggs). <b>much</b> + incontáveis (water, money, time, homework, information, noise). Usam-se sobretudo em <b>perguntas</b> e <b>negativas</b>; nas afirmativas diz-se mais <b>a lot of</b>.<table><tr><th>many</th><th>much</th></tr><tr><td>How many eggs?</td><td>How much milk?</td></tr><tr><td>There aren't many pens.</td><td>I don't have much money.</td></tr><tr><td>too many dishes</td><td>too much noise</td></tr></table>",ex:[["How many brothers and sisters do you have?","Quantos irmãos tens?"],["How much water should I drink?","Quanta água devo beber?"],["How much does it cost?","Quanto custa?"]],t:"Preço e peso → How much: How much is it? How much do you weigh? Atenção: people, mice, children são contáveis → many. information, advice, homework, food, cheese são incontáveis → much."}
],
Q:[
...X("B5 · much or many","Choose much or many.",
  [["How ___ gas do you want me to put in the car?",0],["How ___ pieces of candy should I give each trick-or-treater?",1],["There aren't ___ towels to go around.",1],["How ___ paper is in the copier?",0],["Please tell me how ___ water I should drink each day.",0],["There aren't ___ pens for the students to use.",1],["How ___ exercises did you do this morning?",1],["How ___ smoke comes out of a barbecue grill?",0],["There aren't ___ people on the train this morning.",1],["How ___ puppies would you like to take home with you?",1],["Does it snow ___ in the winter?",0],["There are too ___ dishes for one person to clean.",1],["I don't have ___ money saved up for vacation.",0],["How ___ televisions do you have in your home?",1],["This room does not have ___ curtains.",1],["How ___ chillies would you like?",1],["How ___ homework do you have tonight?",0],["The school doesn't have ___ printers for students to use.",1],["How ___ sentences should I write?",1]]
  .map(([q,a]) => mc(q,["much","many"],a,a ? "Contável no plural → many." : "Incontável → much."))),
...X("B6 · much or many (words)","Much or many?",
  [["tea",0],["flowers",1],["money",0],["food",0],["mice",1],["information",0],["cheese",0],["websites",1]]
  .map(([w,a]) => mc(`___ ${w}`,["much","many"],a,a ? `${w}: contável → many.` : `${w}: incontável → much.`))),
...X("B7 · much or many (sentences)","Complete with much or many.",[
gap("My brother is very busy. He hasn't got ___ time.",["much"],"time → much."),
gap("There is too ___ noise in the street. I can't sleep.",["much"],"noise → much."),
gap("How ___ eggs do I need for an omelette?",["many"],"eggs → many."),
gap("Does your student know ___ words in English?",["many"],"words → many."),
gap("Because of e-mails, people don't receive ___ letters nowadays.",["many"],"letters → many."),
gap("My mother always puts too ___ salt when she cooks.",["much"],"salt → much."),
gap("There haven't been ___ sunny days lately.",["many"],"days → many."),
gap("I like that dress very ___.",["much"],"very much = muito."),
].map((q) => ({...q, bank:["much","many"]}))),
...X("B8 · How much or how many","Choose How much or How many.",
  [["___ do you weigh?",0],["___ does it cost to fly to America?",0],["___ brothers and sisters do you have?",1],["___ people did he invite to his birthday party?",1],["___ was your computer?",0],["___ mistakes did you make on the test?",1],["___ books did you borrow from the library?",1],["___ water did they bring with them in the desert?",0],["___ photos did you take when you went to London?",1],["___ times a day do you brush your teeth?",1]]
  .map(([q,a]) => mc(q,["How much","How many"],a,a ? "Contável → How many." : "Incontável, preço ou peso → How much."))),
]},

{id:"u12read",unit:12,g:U12,name:"Reading: The Statue of Liberty",sub:"Section C: leitura, vocabulário de listening e writing",
P:LIBERTY_P,
L:[
{h:"Como responder a perguntas de leitura",p:"<b>main idea</b> = a ideia principal de um parágrafo. <b>author's purpose</b> = para que é que o autor escreveu: <b>inform</b> (informar com factos), <b>persuade</b> (convencer), <b>entertain</b> (divertir), <b>describe</b>. <b>fact</b> = pode provar-se (151 feet). <b>opinion</b> = o que alguém pensa (\"a tremendous amount\", \"a good investment\").",ex:[["The statue was a gift from France.","Facto"],["I think it was a good investment.","Opinião"],["To inform readers with interesting facts.","Propósito: informar"]],t:"Perguntas com NOT ou false: procura a opção que NÃO está no texto ou que muda um número."},
{h:"Listening: vocabulário (diversity)",p:"A ficha tem um áudio sobre uma reunião de equipa. Aprende primeiro o vocabulário (preparation task).",ex:[["a charter","um documento com os princípios de um grupo"],["to promote","ajudar algo a acontecer, promover"],["isolation","sentir-se separado dos outros, isolamento"],["diversity","incluir pessoas, coisas ou ideias diferentes"],["to pay attention to","pensar com cuidado em, prestar atenção a"],["equality","todos têm os mesmos direitos, igualdade"],["a venue","o local de um evento"],["inclusion","sentir-se parte do grupo, inclusão"]]}
],
Q:[
...X("C1 · Reading","Read each question and choose the best answer.",[
mc("Which is NOT represented by the seven points on the crown?",["How liberty lights up the world","The seven continents","The sun","The seven days of creation"],3,"Os raios representam o sol, os sete mares, os sete continentes e a liberdade.",{ev:"The seven rays on the crown represent the sun, the seven seas and the seven continents, and also how liberty lights up the world."}),
mc("The second paragraph describes the statue from the top to the bottom. Which text structure is that?",["Spatial order","Order of importance","Chronological order","Cause and effect"],0,"Descreve tamanhos e partes no espaço → spatial order.",{ev:"From the torch at the top down to her feet on the pedestal, she is just over 151 feet tall."}),
mc("Which best expresses the main idea of the third paragraph?",["France helped the US in the war.","The statue was a joint effort of France and the US, just like US independence.","The US was once ruled by Great Britain.","The statue was finished 100 years after independence."],1,"A ideia principal é o esforço conjunto França + EUA."),
mc("Which is NOT a reason why people criticised the statue?",["They felt it should be bigger.","They felt an American should design it.","They felt France should pay for the pedestal too.","They felt America shouldn't spend money during a depression."],0,"Ninguém disse que devia ser maior.",{ev:"Some said that an American monument should be designed by Americans, not by a Frenchman."}),
mc("Which statement is false?",["The tablet is 23 feet long.","Her waist is 35 feet.","The pedestal alone is 305 feet tall.","The statue is over 151 feet tall."],2,"305 feet é a altura total desde o chão, com o pedestal, não o pedestal sozinho.",{ev:"If you measure from the ground, including the pedestal, she is more than 305 feet tall."}),
mc("What is the purpose of the last paragraph?",["To describe a depression","To show people didn't like the French","To argue the statue was a good investment","To explain why some people were against the statue"],3,"O último parágrafo explica porque é que alguns eram contra."),
mc("Which of the following is an OPINION?",["It was a good investment.","Bartholdi designed the statue.","The statue is over 151 feet tall.","The statue can move 3 inches on a windy day."],0,"\"good investment\" é o que o autor pensa: opinião."),
mc("Which statement is false?",["The man who built the Eiffel Tower designed the inside of the statue.","The Eiffel Tower was a gift to the Americans from France.","The statue is on federal property.","Bartholdi got approval from France and the US."],1,"O presente foi a estátua, não a Torre Eiffel."),
mc("Which was NOT one of Bartholdi's contributions?",["He designed the inside of the statue.","He got approval from the US and France.","He designed the outside of the statue.","He raised money in France."],0,"O interior foi do Gustave Eiffel.",{ev:"Bartholdi designed the outside, but the inside was engineered by Gustave Eiffel."}),
mc("What is the author's purpose in the whole text?",["To persuade people to visit the statue","To inform readers with interesting facts about the statue","To entertain with funny stories","To describe only the appearance of the statue"],1,"Muitos factos → inform."),
]),
...X("C2 · Listening: preparation task","Match the vocabulary with the definitions.",[
mc("a charter",["a document that describes the beliefs of a group","a place where an event happens","when you feel separate from others"],0,"charter = documento com os princípios."),
mc("to promote",["to help something to happen","to think carefully about","when people feel part of a group"],0,"promote = ajudar a acontecer."),
mc("isolation",["when you feel separate from others","when everyone has the same rights","a place where an event happens"],0,"isolation = isolamento."),
mc("diversity",["when different people, things or ideas are included","when you feel separate from others","to help something to happen"],0,"diversity = diversidade."),
mc("to pay attention to",["to think carefully about","to help something to happen","a document of beliefs"],0,"pay attention to = prestar atenção."),
mc("equality",["when everyone has the same rights and advantages","when people feel part of a group","a place where an event happens"],0,"equality = igualdade."),
mc("a venue",["a place where an event happens","a document of beliefs","when you feel separate"],0,"venue = local."),
mc("inclusion",["when people feel part of a group","when you feel separate from others","to think carefully about"],0,"inclusion = inclusão."),
]),
...X("C3 · Writing","Answer in a paragraph. Make your point, give a reason and an example.",[
{t:"write",q:"Why were some Americans against the construction of the Statue of Liberty? Use information from the text.",min:35,need:[{l:"Diz a tua ideia (Some Americans were against it because…)",r:"\\bbecause\\b"},{l:"Cita o texto (The text says / According to the text)",r:"the text says|according to the text|in the text"},{l:"Uma das razões: French / pedestal / depression",r:"french|frenchman|pedestal|depression"}],starters:["Some Americans were against the statue because","According to the text,","This shows that","Also,"],model:"Some Americans were against the statue because they did not want to spend money on it. According to the text, the country was in an economic depression after 1873, so many people thought the money should not be spent on a giant French statue. Also, some people said an American monument should be designed by Americans. This shows that money and national pride were the main problems.",e:"Ideia → citação do texto → explicação."},
{t:"write",q:"How diverse is your workplace or school? How can diversity benefit a team?",min:40,need:[{l:"Descreve (there are people from… / there is…)",r:"there are|there is|people from"},{l:"Uma vantagem com can",r:"\\bcan\\b"},{l:"Uma razão com because",r:"\\bbecause\\b"},{l:"Vocabulário: diversity / equality / inclusion",r:"diversity|diverse|equality|inclusion"}],starters:["In my school there are people from","Diversity can","because","For example,","In conclusion,"],model:"My workplace is quite diverse. There are people from different provinces of Angola, and there are men and women of different ages. In my opinion, diversity can help a team because people have different ideas and experiences. For example, older colleagues know the clients well, and younger colleagues are good with technology. In conclusion, equality and inclusion make everybody feel part of the team.",e:"Descrição + vantagens + exemplo + conclusão."},
]),
]},
];
