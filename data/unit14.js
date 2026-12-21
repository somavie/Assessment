/* Unit 14 · Assessment Prep (ficha EX14), exercício a exercício.
   Os textos do reading e do listening foram reescritos por nós com a mesma informação da ficha. */
import { PLACES } from "@/components/Pictures";

const X = (sec, ins, items) => items.map((q) => ({ ...q, x: true, sec, ins }));
const gap = (q, a, e, extra = {}) => ({ t: "gap", q, a: a.map((g) => (Array.isArray(g) ? g : [g])), e, ...extra });
const mc = (q, o, a, e, extra = {}) => ({ t: "mc", q, o, a, e, ...extra });
const type = (q, a, e, extra = {}) => ({ t: "type", q, a, e, ...extra });
const order = (q, c, e) => ({ t: "order", q, c, e });

const GA = "Unit 14 · Secção A · Places in town";
const GB = "Unit 14 · Secção B · Gramática";
const GC = "Unit 14 · Secção C · Directions e Reading";

/* ---------- textos ---------- */
const DIRS_P =
  "Jane: Hello, excuse me. Can you tell me how to get to the nearest Post Office? " +
  "Stranger: Erm, yes, sure. You go straight up this street. Take the second turn on the right. Keep going along there, across one junction, and it's right there on your left. " +
  "Jane: Thanks. " +
  "Stranger: Oh, no, hang on, wait a minute, there's a closer one. Walk up this street, take the first left and there's a Post Office on your right at the next junction. Sorry, I forgot about that one. " +
  "Jane: Thanks again.";

const VENUE_P =
  "The International Centre. Are you looking for a conference venue, or a place for your meetings and training days? The International Centre is the perfect modern space for your event. " +
  "We offer free Wi-Fi, secure parking and refreshments all day. There are 120 meeting rooms and a theatre for up to 1,000 people. " +
  "The centre is conveniently located in the city centre. It is close to the shops and only a ten-minute walk from the train station. " +
  "The Grand West. The Grand West is a country house with rolling hills and beautiful scenery all around it. It is only a 30-minute drive from the airport. " +
  "It has 76 hotel rooms, 12 meeting rooms and a conference room for up to 200 people. There is free Wi-Fi and a whiteboard in every room. " +
  "You can also use the gardens for team-building events and outdoor activities. Our indoor swimming pool, gym and 18-hole golf course make your event relaxing and enjoyable for everyone.";

/* ---------- bancos de palavras ---------- */
const BANK_A1 = ["post office", "pet shop", "bakery", "library", "park", "sports centre", "record shop", "newsagents", "hotel", "restaurant"];
const BANK_A2 = ["computer", "library", "post", "car", "train", "swimming", "fast food", "café", "bus", "sports"];
const BANK_BE = ["am", "is", "are"];
const VB = "Pay · Ring · Think · Drink · See · Eat · Go · Take · Leave · Say";

/* planos do Tom: aceita "Tom is / Tom's / he is / he's" + a atividade */
const plan = (day, emo, acts, e) =>
  gap(`${emo} On ${day}, ___.`, [["Tom is", "Tom's", "he is"].flatMap((s) => acts.map((a) => `${s} ${a}`))], e);

/* frases de be going to: afirmativa, negativa, pergunta */
const BG = [
  ["I", "am", "wear jeans"],
  ["You", "are", "do your homework"],
  ["He", "is", "text his friends"],
  ["She", "is", "kiss Steve"],
  ["It", "is", "rain"],
  ["We", "are", "be late"],
  ["They", "are", "watch a DVD"],
];
const NEG = { am: "'m not", is: " isn't", are: " aren't" };

export const UNIT14_MODULES = [
/* ============================ SECÇÃO A ============================ */
{id:"u14town",unit:14,g:GA,name:"Places in town",sub:"Onde fazes isto? Nomes compostos, ortografia e True/False",
L:[
{h:"Os lugares da cidade",p:"Na ficha tens de saber <b>o que se faz em cada lugar</b>. Toca para ouvir e repete em voz alta.<table><tr><th>Lugar</th><th>Português</th><th>O que fazes lá</th></tr><tr><td>pet shop</td><td>loja de animais</td><td>buy dog food</td></tr><tr><td>hotel</td><td>hotel</td><td>sleep in a nice bed</td></tr><tr><td>newsagents</td><td>papelaria / quiosque</td><td>buy a magazine, a newspaper</td></tr><tr><td>park</td><td>parque</td><td>walk with your dog, sit under a tree</td></tr><tr><td>post office</td><td>correios</td><td>send a present, buy stamps</td></tr><tr><td>sports centre</td><td>pavilhão desportivo</td><td>play basketball</td></tr><tr><td>restaurant</td><td>restaurante</td><td>eat Chinese food, have lunch</td></tr><tr><td>bakery</td><td>padaria</td><td>buy bread and cakes</td></tr><tr><td>library</td><td>biblioteca</td><td>read about history, borrow books</td></tr><tr><td>record shop</td><td>loja de discos</td><td>buy a CD</td></tr><tr><td>café</td><td>café</td><td>drink a milkshake, have a snack</td></tr><tr><td>supermarket</td><td>supermercado</td><td>buy vegetables, bananas</td></tr></table>",ex:[["Mike hasn't got any food for his dog. He goes to the pet shop.","O Mike não tem comida para o cão. Vai à loja de animais."],["Harry is buying a magazine at the newsagents.","O Harry está a comprar uma revista na papelaria."],["Laura is sending a present to France from the post office.","A Laura está a enviar um presente para França nos correios."],["Dino is buying a CD at the record shop.","O Dino está a comprar um CD na loja de discos."]],t:"Library ≠ livraria! library = biblioteca (empresta livros). Livraria = bookshop."},
{h:"Nomes compostos de lugares",p:"Muitos lugares têm <b>duas palavras</b>. A primeira diz o tipo, a segunda o lugar:<table><tr><th>+ pool</th><td>swimming pool</td></tr><tr><th>+ station</th><td>train station · bus station</td></tr><tr><th>+ shop</th><td>computer shop · pet shop · record shop</td></tr><tr><th>+ park</th><td>car park (parque de estacionamento)</td></tr><tr><th>+ centre</th><td>sports centre · shopping centre</td></tr><tr><th>+ stop</th><td>bus stop</td></tr><tr><th>+ office</th><td>post office</td></tr><tr><th>+ place</th><td>fast food place</td></tr></table>",ex:[["I'm waiting at the bus stop.","Estou à espera na paragem."],["Leave the car in the car park.","Deixa o carro no parque de estacionamento."],["Let's eat at the fast food place.","Vamos comer ao restaurante de fast food."]],t:"Na ficha há 10 palavras e 8 lacunas: library e café sobram (já são lugares sozinhos)."},
{h:"Ortografia: as armadilhas",p:"O exercício 3 tem palavras mal escritas. Decora a forma certa:<table><tr><th>Errado</th><th>Certo</th></tr><tr><td>cinemar</td><td><b>cinema</b></td></tr><tr><td>supermaket</td><td><b>supermarket</b> (super + market)</td></tr><tr><td>bark</td><td><b>park</b></td></tr><tr><td>stashun</td><td><b>station</b> (-tion soa \"chan\")</td></tr><tr><td>newagents</td><td><b>newsagents</b> (news + agents)</td></tr><tr><td>threater</td><td><b>theatre</b> (britânico) / theater (americano)</td></tr><tr><td>hotle</td><td><b>hotel</b></td></tr><tr><td>fuud</td><td><b>food</b></td></tr><tr><td>restawrant</td><td><b>restaurant</b> (rest-au-rant)</td></tr><tr><td>librarie</td><td><b>library</b></td></tr></table>",ex:[["Nick is at the theatre. He's watching a play.","O Nick está no teatro. Está a ver uma peça."],["Robert is at the station. He's waiting for a train.","O Robert está na estação. Espera um comboio."]],t:"Inglês britânico: theatre, centre (-re). Americano: theater, center (-er). Na ficha usa-se o britânico."},
{h:"True or False: lugar + ação",p:"Em cada frase vê se a <b>ação combina com o lugar</b>. Se não combina, é FALSE.",ex:[["Melissa is in the park. She's buying a computer. → FALSE","Não se compram computadores no parque."],["Jamie is at the pet shop. He's buying some dog food. → TRUE","Combina."],["Ken is at the bus stop. He's waiting for a train. → FALSE","Na paragem de autocarro espera-se o autocarro."]]}
],
Q:[
...X("A1 · Places in towns","Where can you do these things? Choose the best place from the box.",[
type("Mike hasn't got any food for his dog.",["pet shop","the pet shop"],"Comida de cão → pet shop."),
type("Kelly is sleeping in a nice bed.",["hotel","the hotel"],"Dormir numa cama boa → hotel."),
type("Harry is buying a magazine.",["newsagents","newsagent","the newsagents"],"Revistas e jornais → newsagents."),
type("Mrs Harris is walking with her dog.",["park","the park"],"Passear o cão → park."),
type("Laura is sending a present to her friend in France.",["post office","the post office"],"Enviar uma encomenda → post office."),
type("Martin is playing basketball.",["sports centre","sports center","the sports centre"],"Basquetebol → sports centre."),
type("Mr and Mrs Cole are eating Chinese food.",["restaurant","the restaurant"],"Comer comida chinesa → restaurant."),
type("Fiona is buying some bread and six cakes.",["bakery","the bakery"],"Pão e bolos → bakery (padaria)."),
type("David is reading about the history of his town.",["library","the library"],"Ler sobre história → library."),
type("Dino is buying a CD for his sister.",["record shop","the record shop"],"CDs → record shop."),
].map((q) => ({...q, bank:BANK_A1}))),
...X("A2 · Names of places","Complete these names of places. Use words from the box. (There are two words you don't use.)",[
gap("___ pool",["swimming"],"swimming pool = piscina."),
gap("___ station",[["train","bus"]],"train station (bus station também existe, mas bus vai para \"bus stop\")."),
gap("___ shop",["computer"],"computer shop = loja de computadores."),
gap("___ park",["car"],"car park = parque de estacionamento."),
gap("___ centre",["sports"],"sports centre = centro desportivo."),
gap("___ stop",["bus"],"bus stop = paragem de autocarro."),
gap("___ office",["post"],"post office = correios."),
gap("___ place",["fast food"],"fast food place = restaurante de fast food. Sobram library e café."),
].map((q) => ({...q, bank:BANK_A2}))),
...X("A3 · Spelling","Correct the spelling of the places in these sentences. Escreve só a palavra certa.",[
type("Jonathan is at the cinemar. He's watching a horror film.",["cinema"],"cinema (sem r)."),
type("Carol is at the supermaket. She's buying some vegetables.",["supermarket"],"super + market."),
type("Sarah is sitting under a tree. She's in the bark.",["park"],"park (bark = latido)."),
type("Robert is at the stashun. He's waiting for a train.",["station"],"station: -tion."),
type("Delia is at the newagents. She's buying a newspaper.",["newsagents","newsagent"],"news + agents."),
type("Nick is at the threater. He's watching a play.",["theatre","theater"],"theatre (britânico) / theater (americano)."),
type("George is visiting the town. He's sleeping in a hotle.",["hotel"],"hotel: -el."),
type("Richard is eating a pizza at the fast fuud place.",["food","fast food"],"food: dois o."),
type("Martha and Peter are having lunch in a restawrant.",["restaurant"],"rest-au-rant."),
type("Vince is in the librarie. He's reading an old newspaper.",["library"],"library: -ary."),
]),
...X("A4 · True or False","Read these sentences. Are they TRUE or FALSE?",[
mc("Melissa is in the park. She's buying a computer.",["TRUE","FALSE"],1,"Não se compram computadores no parque."),
mc("Simon is in the library. He's reading an exciting book.",["TRUE","FALSE"],0,"Ler livros → library."),
mc("Darren is in the café. He's playing basketball.",["TRUE","FALSE"],1,"Basquetebol é no sports centre."),
mc("Tasha is at the sports centre. She's buying some magazines.",["TRUE","FALSE"],1,"Revistas → newsagents."),
mc("Davinder is drinking a milkshake. He's at the post office.",["TRUE","FALSE"],1,"Milkshake → café."),
mc("Jamie is at the pet shop. He's buying some dog food.",["TRUE","FALSE"],0,"Comida de cão → pet shop."),
mc("Justin is at the newsagents. He's buying some bananas.",["TRUE","FALSE"],1,"Bananas → supermarket."),
mc("Helga loves playing in the water. She's at the swimming pool.",["TRUE","FALSE"],0,"Água → swimming pool."),
mc("Ken is at the bus stop. He's waiting for a train.",["TRUE","FALSE"],1,"Na bus stop espera-se o autocarro (bus)."),
mc("Belinda is at the post office. She's buying some stamps.",["TRUE","FALSE"],0,"stamps = selos → post office."),
]),
mc("Onde compras pão?",["bakery","bank","library"],0,"bakery = padaria."),
mc("\"Livraria\" em inglês é…",["library","bookshop"],1,"library = biblioteca; bookshop = livraria."),
mc("Onde vês uma peça de teatro?",["theatre","cinema","factory"],0,"play (peça) → theatre."),
{t:"listen",say:"newsagents",q:"Ouve e escolhe:",o:["newsagents","restaurant","record shop"],a:0,e:"newsagents."},
{t:"listen",say:"Robert is at the station. He's waiting for a train.",q:"Onde está o Robert?",o:["at the station","at the bus stop","at the hotel"],a:0,e:"station."},
]},

{id:"u14pics",unit:14,g:GA,name:"Picture matching e gap fill",sub:"12 lugares pela figura e frases de definição (a place where…)",
L:[
{h:"Os 12 lugares da figura",p:"No exame vês 12 fotografias e escreves o nome por baixo. Vira os cartões e repete em voz alta.",gal:PLACES,ex:[["train station","estação de comboios"],["sports centre","centro desportivo"],["factory","fábrica"],["castle","castelo"]]},
{h:"Definições: a place where / which",p:"O exercício 2 dá definições. Procura a <b>palavra-pista</b>:<table><tr><th>Se a frase diz…</th><th>Escreve</th></tr><tr><td>deals with money</td><td>bank</td></tr><tr><td>learn in a class</td><td>school</td></tr><tr><td>catch the bus</td><td>bus stop</td></tr><tr><td>borrow books</td><td>library</td></tr><tr><td>send letters and parcels</td><td>post office</td></tr><tr><td>makes something in big quantities</td><td>factory</td></tr><tr><td>a drink or a snack</td><td>café</td></tr><tr><td>catch a train</td><td>(train) station</td></tr><tr><td>see films</td><td>cinema</td></tr><tr><td>big, strong building… to protect the town</td><td>castle</td></tr></table>",ex:[["A bank is a place which deals with money.","Um banco é um lugar que trata de dinheiro."],["A library is a place where you borrow books.","Uma biblioteca é um lugar onde pedes livros emprestados."],["A castle is a big, strong building used in the past to protect the town.","Um castelo é um edifício grande e forte usado no passado para proteger a cidade."]],t:"\"a place where\" + pessoa + verbo (where you see films). \"a place which\" + verbo (which deals with money)."}
],
Q:[
...X("A5 · Picture matching","Write the correct words in the boxes below the pictures.",
  PLACES.map((k) => type("Write the correct word for this picture.",[k,"a "+k],`${k}.`,{img:k,bank:PLACES}))),
...X("A6 · Gap fill","Write a word or words to complete the sentences.",[
gap("A ___ is a place which deals with money.",["bank"],"money → bank."),
gap("A ___ is a place where people go to learn in a class.",["school"],"learn in a class → school."),
gap("A ___ is a place where you catch the bus.",["bus stop"],"catch the bus → bus stop."),
gap("A ___ is a place where you borrow books.",["library"],"borrow books → library."),
gap("A ___ is a place where you send letters and parcels.",["post office"],"letters and parcels → post office."),
gap("A ___ is a place which makes something in big quantities.",["factory"],"makes things → factory."),
gap("A ___ is a place where you can have a drink or a snack.",[["café","cafe"]],"drink or snack → café."),
gap("To catch a train, you go to the train ___.",["station"],"train station."),
gap("A ___ is a place where you see films.",["cinema"],"films → cinema."),
gap("A ___ is a big, strong building used in the past to protect the town.",["castle"],"protect the town → castle."),
].map((q) => ({...q, bank:PLACES}))),
]},

/* ============================ SECÇÃO B ============================ */
{id:"u14prep",unit:14,g:GB,name:"Preposições de movimento",sub:"up, over, across, through, along, around, into, as far as…",
L:[
{h:"As preposições de movimento",p:"Dizem <b>para onde</b> algo se move. Usam-se com verbos de movimento (go, walk, run, sail, come).<table><tr><th>Preposição</th><th>Movimento</th><th>Exemplo</th></tr><tr><td>up ⬆️</td><td>para cima</td><td>go up the ladder, the mountain</td></tr><tr><td>down ⬇️</td><td>para baixo</td><td>come down the stairs</td></tr><tr><td>over 🌉</td><td>por cima de</td><td>go over the bridge</td></tr><tr><td>under</td><td>por baixo de</td><td>the train goes under the river</td></tr><tr><td>across ↔️</td><td>de um lado ao outro (superfície)</td><td>walk across the park</td></tr><tr><td>through 🚇</td><td>através de (por dentro)</td><td>through the forest, tunnels</td></tr><tr><td>along</td><td>ao longo de</td><td>walk along the path, the river bank</td></tr><tr><td>around 🔄</td><td>à volta de, por vários sítios</td><td>around the park, the corner</td></tr><tr><td>into</td><td>para dentro de</td><td>went into the house</td></tr><tr><td>to</td><td>para (destino)</td><td>go to work, to Paris</td></tr><tr><td>as far as</td><td>até (e parar ali)</td><td>go as far as the cinema</td></tr><tr><td>by / past</td><td>junto a / passar por</td><td>walk by the river</td></tr></table>",ex:[["The cat is up the tree again.","O gato está outra vez em cima da árvore."],["Go over the bridge and turn left.","Passa a ponte e vira à esquerda."],["Let's walk through the forest.","Vamos caminhar pela floresta."],["The café is just around the corner.","O café fica mesmo ao virar da esquina."]],t:"across = superfície plana (rua, parque). through = por dentro de algo com volume (floresta, túnel). over = por cima (ponte, muro)."},
{h:"Pistas nas frases da ficha",p:"<table><tr><th>Se a frase tem…</th><th>Escolhe</th></tr><tr><td>temperature, prices (sobe)</td><td>up</td></tr><tr><td>tree, ladder, mountain</td><td>up</td></tr><tr><td>bridge</td><td>over</td></tr><tr><td>house, room (entrar)</td><td>into</td></tr><tr><td>work, Paris, the shops (destino)</td><td>to</td></tr><tr><td>bay, park, old town (dar uma volta)</td><td>around</td></tr><tr><td>forest, tunnels</td><td>through</td></tr><tr><td>River Thames (o metro passa por baixo)</td><td>under</td></tr><tr><td>path, bank (margem)</td><td>along</td></tr><tr><td>…the cinema and turn left (ir até lá)</td><td>as far as</td></tr><tr><td>the corner</td><td>around</td></tr></table>",ex:[["I'm going to work – see you later.","Vou para o trabalho, até logo."],["Walk along the path, then go as far as the cinema and turn left.","Segue pelo caminho, vai até ao cinema e vira à esquerda."],["The London Underground goes under the River Thames.","O metro de Londres passa por baixo do Tamisa."]]}
],
Q:[
...X("B1 · Prepositions of movement","Choose the correct preposition in these sentences.",[
mc("The temperature is going ___.",["along","over","up"],2,"A temperatura sobe → up."),
mc("The cat is ___ the tree again.",["down","up","over"],1,"Em cima da árvore → up."),
mc("Be careful when you go ___ the ladder.",["up","over","to"],0,"Subir a escada → up."),
mc("Go ___ the bridge and turn left.",["over","on","up"],0,"Ponte → over."),
mc("Let's go for a walk ___ the river.",["across","under","by"],2,"Passear junto ao rio → by."),
mc("He went ___ that house over there.",["up","into","over"],1,"Entrar → into."),
mc("I'm going ___ work – see you later.",["to","as far as","around"],0,"Destino → to."),
mc("We sailed ___ the bay today.",["over","under","around"],2,"Dar a volta à baía → around."),
mc("Let's walk ___ the forest.",["under","over","through"],2,"Por dentro da floresta → through."),
mc("We had a lovely walk ___ the park.",["around","over","by"],0,"Dar uma volta pelo parque → around."),
mc("The London underground goes ___ the River Thames several times.",["under","over","by"],0,"O metro passa por baixo do rio → under."),
mc("Walk ___ the bank, then go along/as far as/into the cinema and turn left.",["along","past","on"],0,"Ao longo da margem → along."),
mc("Walk along the bank, then go ___ the cinema and turn left.",["along","as far as","into"],1,"Ir até ao cinema e virar → as far as."),
mc("I'm going ___ Paris in May.",["over","into","to"],2,"Destino → to."),
mc("Look who's coming ___ the park.",["around","across","up"],1,"Atravessar o parque → across."),
mc("Let's walk ___ this path and see where it goes.",["over","along","across"],1,"Seguir o caminho → along."),
mc("We walked all the way ___ the mountain.",["across","up","into"],1,"Subir a montanha → up."),
mc("We had a lovely walk ___ the old town.",["around","over","along"],0,"Andar pela cidade velha → around."),
mc("I don't like going ___ tunnels.",["across","through","under"],1,"Por dentro do túnel → through."),
mc("The café is just ___ the corner.",["along","around","to"],1,"around the corner = ao virar da esquina."),
mc("I'm going ___ the shops – do you want anything?",["by","to","as far as"],1,"Destino → to the shops."),
]),
mc("\"Atravessar a rua\" =",["walk across the road","walk through the road","walk into the road"],0,"Superfície plana → across."),
mc("The train goes ___ the tunnel.",["across","through","over"],1,"Túnel → through."),
mc("The plane flew ___ the mountains.",["over","through","into"],0,"Por cima → over."),
{t:"listen",say:"Go over the bridge and turn left.",q:"O que ouviste?",o:["Go over the bridge and turn left.","Go under the bridge and turn right.","Go along the bridge and turn left."],a:0,e:"over the bridge."},
]},

{id:"u14going",unit:14,g:GB,name:"Be going to",sub:"Intenções e planos: afirmativa, negativa, pergunta",
L:[
{h:"Para que serve",p:"Usa-se <b>be going to + verbo</b> para falar de <b>intenções e planos</b> (o que já decidiste fazer).<table><tr><th>Sujeito</th><th>be</th><th></th><th>verbo</th></tr><tr><td>I</td><td>am ('m)</td><td rowspan=7>going to</td><td rowspan=7>wear / do / rain…</td></tr><tr><td>You</td><td>are ('re)</td></tr><tr><td>He</td><td>is ('s)</td></tr><tr><td>She</td><td>is ('s)</td></tr><tr><td>It</td><td>is ('s)</td></tr><tr><td>We</td><td>are ('re)</td></tr><tr><td>They</td><td>are ('re)</td></tr></table>",ex:[["The dog is dirty. We are going to wash him.","O cão está sujo. Vamos lavá-lo."],["I am going to visit my grandparents on Saturday.","Vou visitar os meus avós no sábado."],["Paul is going to play basketball later.","O Paul vai jogar basquetebol mais logo."]],t:"Depois de going to, o verbo fica na forma base: going to play (não \"going to plays\" nem \"going to playing\")."},
{h:"Negativa e pergunta",p:"<b>Negativa:</b> põe <b>not</b> depois de be: I'm not / he isn't / we aren't going to…<br><b>Pergunta:</b> troca a ordem: <b>Am / Is / Are + sujeito + going to + verbo?</b><br>Com palavra de pergunta: <b>What / When + are + you + going to…?</b><table><tr><th>Afirmativa</th><th>Negativa</th><th>Pergunta</th></tr><tr><td>I'm going to wear jeans.</td><td>I'm not going to wear jeans.</td><td>Am I going to wear jeans?</td></tr><tr><td>He's going to text his friends.</td><td>He isn't going to text his friends.</td><td>Is he going to text his friends?</td></tr><tr><td>They're going to watch a DVD.</td><td>They aren't going to watch a DVD.</td><td>Are they going to watch a DVD?</td></tr></table>",ex:[["My mum isn't going to work this week. She's on holiday.","A minha mãe não vai trabalhar esta semana. Está de férias."],["When are you going to study for the test?","Quando é que vais estudar para o teste?"],["What are you going to do this afternoon?","O que vais fazer esta tarde?"]],t:"Com I a negativa é sempre \"I'm not\" (nunca \"I amn't\")."}
],
Q:[
...X("B2 · be going to","Complete the sentences with the correct form of be going to.",[
gap("The dog is dirty. We ___ (wash) him.",["are going to wash"],"We → are going to + wash."),
gap("I ___ (visit) my grandparents on Saturday.",[["am going to visit","'m going to visit"]],"I → am going to."),
gap("We ___ (eat) at a restaurant tonight. It's my mum's birthday.",["are going to eat"],"We → are going to."),
gap("Paul ___ (play) basketball later.",["is going to play"],"Paul (he) → is going to."),
gap("When ___ you ___ (study) for the test?",["are","going to study"],"Pergunta: When + are + you + going to + verbo."),
gap("My mum ___ (not work) this week. She's on holiday.",[["isn't going to work","is not going to work"]],"she → isn't going to."),
gap("What ___ you ___ (do) this afternoon?",["are","going to do"],"What + are + you + going to do."),
]),
...X("B3 · Write sentences","Write sentences with the words below. Use be going to.",[
type("I / wear / these shoes / to the party",["I am going to wear these shoes to the party."],"I + am going to + wear…"),
type("He / make / pizza / tomorrow",["He is going to make pizza tomorrow."],"He + is going to + make…"),
type("My brothers / not watch / TV / tonight",["My brothers aren't going to watch TV tonight.","My brothers are not going to watch TV tonight."],"brothers (plural) → aren't going to."),
type("You / study / for your test / this evening",["You are going to study for your test this evening."],"You + are going to + study…"),
]),
...X("B4 · Complete the table","Complete the table with the correct form of be.",
  BG.map(([s, b, v]) => gap(`${s} ___ going to ${v}.`,[[b, b === "am" ? "'m" : b === "is" ? "'s" : "'re"]],`${s} → ${b}.`,{bank:BANK_BE}))),
...X("B5 · Negative","Now make the sentences negative. e.g. I'm not going to wear jeans.",
  BG.map(([s, b, v]) => type(`${s} ${b} going to ${v}. → negativa`,[`${s}${NEG[b]} going to ${v}.`],`${s} + ${NEG[b].trim()} going to…`))),
...X("B6 · Questions","Now make questions. e.g. Am I going to wear jeans?",
  BG.map(([s, b, v]) => type(`${s} ${b} going to ${v}. → pergunta`,[`${b[0].toUpperCase() + b.slice(1)} ${s.toLowerCase() === "i" ? "I" : s.toLowerCase()} going to ${v}?`],"Pergunta: be vem antes do sujeito."))),
mc("Look at those clouds! It ___ rain.",["is going to","are going to","going to"],0,"it → is going to."),
mc("Qual está correta?",["She is going to plays.","She is going to play.","She going to play."],1,"is + going to + forma base."),
mc("A negativa de \"I am going to call him\":",["I amn't going to call him.","I'm not going to call him.","I don't going to call him."],1,"I'm not."),
]},

{id:"u14plans",unit:14,g:GB,name:"Planos, perguntas e diálogo",sub:"Os planos do Tom (present continuous), ordenar palavras, Rosie e Sara",
L:[
{h:"Present continuous para planos",p:"Para <b>planos já combinados</b> (com dia marcado) também se usa o present continuous: <b>am / is / are + -ing</b>.<table><tr><th>Dia</th><th>Plano do Tom</th></tr><tr><td>Monday 🏸</td><td>Tom is playing tennis.</td></tr><tr><td>Tuesday 🍝</td><td>He is inviting a friend for lunch.</td></tr><tr><td>Wednesday 📝</td><td>He is doing his homework.</td></tr><tr><td>Thursday 📚</td><td>He is going to the library.</td></tr><tr><td>Friday 🌳</td><td>He is going to the park.</td></tr><tr><td>Saturday 🎬</td><td>He is going to the cinema.</td></tr><tr><td>Sunday 📦</td><td>He is helping a friend move house.</td></tr></table>",ex:[["On Monday, Tom is playing tennis.","Na segunda, o Tom vai jogar ténis."],["On Wednesday, he is doing his homework.","Na quarta, vai fazer os trabalhos de casa."],["On Saturday, he is going to the cinema.","No sábado, vai ao cinema."]],t:"-ing: do → doing, go → going, invite → inviting (tira o e), help → helping. A caixa da ficha só tem 4 frases: sábado e domingo descreves pela figura (cinema e caixas de mudanças)."},
{h:"Ordenar palavras e diálogo",p:"Para ordenar, procura primeiro o <b>sujeito</b> e <b>be</b>. Se termina em <b>?</b>, be vai para o início (ou depois de What).",ex:[["Are you going to tell him?","Vais contar-lhe?"],["No, I'm not going to tell him.","Não, não lhe vou contar."],["Is Steve going to be at the barbecue?","O Steve vai estar no churrasco?"],["What are you going to wear?","O que vais vestir?"],["I'm going to wear jeans and a T-shirt.","Vou vestir calças de ganga e uma t-shirt."]]}
],
Q:[
...X("B7 · Tom's plans","Look at Tom's plans for next week and complete the sentences. Use the Present Continuous.",[
plan("Monday","🏸",["playing tennis"],"Exemplo da ficha: Tom is playing tennis."),
plan("Tuesday","🍝",["inviting a friend for lunch","having lunch with a friend","having lunch with his friend","inviting his friend for lunch"],"invite → inviting a friend for lunch."),
plan("Wednesday","📝",["doing his homework"],"do → doing his homework."),
plan("Thursday","📚",["going to the library"],"go → going to the library."),
plan("Friday","🌳",["going to the park"],"going to the park."),
plan("Saturday","🎬",["going to the cinema"],"Na figura: cinema → going to the cinema."),
plan("Sunday","📦",["helping a friend move house","helping his friend move house","helping a friend to move house","helping his friend to move house","helping a friend move","helping his friend move","moving house","helping a friend","helping his friend"],"Na figura: caixas de mudanças → helping a friend move house."),
]),
...X("B8 · Word order","Put the words in the correct order.",[
order("Vais contar-lhe?",["Are","you","going","to","tell","him?"],"Pergunta: Are + you + going to…"),
order("Não, não lhe vou contar.",["No,","I'm","not","going","to","tell","him."],"I'm not going to…"),
order("O que vais fazer mais logo?",["What","are","you","going","to","do","later?"],"What + are + you + going to…"),
order("Vou ver um DVD.",["I'm","going","to","watch","a","DVD."],"I'm going to + verbo."),
order("O Steve vai estar no churrasco?",["Is","Steve","going","to","be","at","the","barbecue?"],"Is + Steve + going to…"),
order("O que vais vestir?",["What","are","you","going","to","wear?"],"What are you going to…"),
order("Vou vestir calças de ganga e uma t-shirt.",["I'm","going","to","wear","jeans","and","a","T-shirt."],"I'm going to wear…"),
order("Vamos chegar atrasados.",["We","are","going","to","be","late."],"We are going to be…"),
]),
...X("B9 · Conversation","Complete the conversation using the prompts (be going to).",[
type("ROSIE: Hi Sara! (1) ___ (you / be at the barbecue tonight?) · SARA: Yes, I am.",["Are you going to be at the barbecue tonight?"],"Pergunta: Are you going to be…?"),
type("ROSIE: What (2) ___ (you / wear?) · SARA: I don't know. What about you?",["are you going to wear?","What are you going to wear?"],"What + are you going to wear?"),
type("ROSIE: (3) ___ (I / wear my summer dress) · SARA: Is Anita coming?",["I'm going to wear my summer dress."],"I'm going to wear…"),
type("ROSIE: I think so. (4) ___ (I / send her a message) and check.",["I'm going to send her a message"],"I'm going to send…"),
type("SARA: (5) ___ (Steve / be there?) · ROSIE: Yes, he is.",["Is Steve going to be there?"],"Is Steve going to be…?"),
type("ROSIE: Ok. What (6) ___ (you / do now?)",["are you going to do now?","What are you going to do now?"],"What are you going to do now?"),
type("SARA: (7) ___ (I / get ready). I want to wash my hair.",["I'm going to get ready."],"I'm going to get ready."),
type("ROSIE: Ok. (8) ___ (I / do my homework). I'll see you later.",["I'm going to do my homework."],"I'm going to do my homework."),
]),
{t:"listen",say:"Is Steve going to be at the barbecue?",q:"O que ouviste?",o:["Is Steve going to be at the barbecue?","Steve is going to the barbecue.","Was Steve at the barbecue?"],a:0,e:"Pergunta com Is…?"},
mc("On Friday, Tom ___ to the park.",["is going","going","goes to going"],0,"is + going."),
]},

{id:"u14past",unit:14,g:GB,name:"Past simple: textos e frases",sub:"Ficha A, B e E: regulares, irregulares, um dia muito ocupado",
L:[
{h:"Regulares: + ed",p:"<table><tr><th>Regra</th><th>Da ficha</th></tr><tr><td>Normal: + ed</td><td>finish → finished, help → helped, clean → cleaned, yawn → yawned, vacuum → vacuumed, repair → repaired, wish → wished, paint → painted</td></tr><tr><td>termina em e: + d</td><td>wobble → wobbled</td></tr><tr><td>consoante + y → ied</td><td>tidy → tidied</td></tr></table>",ex:[["I finished at noon.","Acabei ao meio-dia."],["I tidied up the living room.","Arrumei a sala."],["We repaired his chair.","Arranjámos a cadeira dele."]]},
{h:"Irregulares da ficha",p:"<table><tr><td>be → was</td><td>wake → woke</td><td>have → had</td></tr><tr><td>go → went</td><td>eat → ate</td><td>drive → drove</td></tr><tr><td>buy → bought</td><td>come → came</td><td>pay → paid</td></tr><tr><td>ring → rang</td><td>think → thought</td><td>drink → drank</td></tr><tr><td>see → saw</td><td>take → took</td><td>leave → left</td></tr><tr><td>say → said</td><td>bite → bit</td><td>catch → caught</td></tr><tr><td>stick → stuck</td><td>fly → flew</td><td>feel → felt</td></tr><tr><td>give → gave</td><td>make → made</td><td>dig → dug</td></tr><tr><td>break → broke</td><td></td><td></td></tr></table>",ex:[["I woke up at 6am and went to work.","Acordei às 6h e fui trabalhar."],["A mosquito bit me!","Um mosquito picou-me!"],["The dog dug a hole in the yard.","O cão fez um buraco no quintal."]],t:"pay → paid (não \"payed\"). say → said. Atenção: rang (ring) e drank (drink) têm a."},
{h:"Os verbos da caixa (ex. B)",p:"Lê a frase e pensa: <b>que ação faz sentido?</b> Depois põe no passado.<table><tr><th>Pista</th><th>Verbo</th></tr><tr><td>…me last night but I wasn't at home</td><td>rang</td></tr><tr><td>to the zoo</td><td>went</td></tr><tr><td>four cakes… I feel sick</td><td>ate</td></tr><tr><td>…him to see the doctor</td><td>took</td></tr><tr><td>that new movie</td><td>saw</td></tr><tr><td>his son alone all day</td><td>left</td></tr><tr><td>two bottles of grape juice</td><td>drank</td></tr><tr><td>it was too expensive… too much for it</td><td>paid</td></tr><tr><td>…that he was fired / it tasted horrible</td><td>thought / said</td></tr></table>",ex:[["My mum rang me last night.","A minha mãe ligou-me ontem à noite."],["He left his son alone all day!","Deixou o filho sozinho o dia todo!"],["We paid too much for it.","Pagámos demasiado por isso."]]}
],
Q:[
...X("B10 · Past tense: a busy day","Change the verbs in brackets into the past tense. Some are regular and some are irregular.",[
gap("Yesterday ___ (to be) a busy day. I ___ (wake) up at 6am, ___ (have) breakfast quickly and then I ___ (go) to work.",["was","woke","had","went"],"be → was, wake → woke, have → had, go → went."),
gap("I ___ (finish) at noon and then ___ (eat) some lunch.",["finished","ate"],"finish → finished, eat → ate."),
gap("Afterwards I ___ (drive) to the shops, ___ (buy) some paint and then ___ (paint) my bedroom.",["drove","bought","painted"],"drive → drove, buy → bought, paint → painted."),
gap("My housemate ___ (come) home from work so I ___ (help) him paint his room.",["came","helped"],"come → came, help → helped."),
gap("Then we ___ (repair) his chair as it ___ (wobble) a lot.",["repaired","wobbled"],"repair → repaired, wobble → wobbled."),
gap("I ___ (wish) I hadn't, as I hurt my hand! After that I ___ (clean) my house.",["wished","cleaned"],"wish → wished, clean → cleaned."),
gap("I ___ (vacuum) all the downstairs and then ___ (tidy) up the living room and the kitchen.",["vacuumed","tidied"],"vacuum → vacuumed, tidy → tidied (y → ied)."),
gap("I was pretty tired by then so I ate some dinner, ___ (yawn), and ___ (go) to bed!",["yawned","went"],"yawn → yawned, go → went."),
]),
...X("B11 · Verbs in the box","Change the verbs into the past tense and put them into the correct place: " + VB,[
gap("I ___ that he was fired.",[["thought","said"]],"think → thought (say → said também serve)."),
gap("My mum ___ me last night but I wasn't at home to take her answer.",["rang"],"ring → rang (ligou)."),
gap("I ___ to the zoo with my son last weekend.",["went"],"go → went."),
gap("I ___ four cakes for lunch. I feel sick!",["ate"],"eat → ate."),
gap("He ___ him to see the doctor because he had been ill for so long.",["took"],"take → took."),
gap("I ___ that new movie last night. It was great!",["saw"],"see → saw."),
gap("He ___ his son alone all day!",["left"],"leave → left."),
gap("I ___ two bottles of grape juice last night. I don't feel too well today.",["drank"],"drink → drank."),
gap("They ___ it tasted horrible.",[["said","thought"]],"say → said (think → thought também serve)."),
gap("It was too expensive and we ___ too much for it.",["paid"],"pay → paid."),
]),
...X("B12 · Past simple","Fill in the blanks with the past simple form of the verb in parentheses.",[
gap("A mosquito ___ (bite) me!",["bit"],"bite → bit."),
gap("Grandpa ___ (catch) eight fish on our fishing trip.",["caught"],"catch → caught."),
gap("When Whitney stepped in the gum, her flip-flop ___ (stick) to it.",["stuck"],"stick → stuck."),
gap("They ___ (wake) up at 4:30 a.m. to catch their 7:00 flight.",["woke"],"wake → woke."),
gap("We ___ (fly) from New York to Atlanta for the conference last month.",["flew"],"fly → flew."),
gap("My stomach ___ (feel) strange for hours after I ate that old bread.",["felt"],"feel → felt."),
gap("Stephanie ___ (give) her sister a CD for her birthday.",["gave"],"give → gave."),
gap("Ben and Matt ___ (make) a movie about a really smart janitor at Harvard.",["made"],"make → made."),
gap("The dog ___ (dig) a hole in the yard.",["dug"],"dig → dug."),
gap("I stepped in the hole and ___ (break) my ankle.",["broke"],"break → broke."),
]),
mc("Qual está correta?",["We payed too much.","We paid too much.","We pay too much yesterday."],1,"pay → paid."),
mc("I ___ to the zoo yesterday.",["go","went","goed"],1,"go → went."),
]},

{id:"u14verbs",unit:14,g:GB,name:"Tabelas de verbos irregulares",sub:"Ficha C e D: presente ↔ passado e as 3 formas (base, past, participle)",
L:[
{h:"Presente ↔ passado (tabela C)",p:"Na tabela umas vezes dão o presente e escreves o passado, outras dão o passado e escreves o presente.<table><tr><th>Presente</th><th>Passado</th><th>Presente</th><th>Passado</th></tr><tr><td>hear</td><td>heard</td><td>be</td><td>was / were</td></tr><tr><td>leave</td><td>left</td><td>put</td><td>put</td></tr><tr><td>ring</td><td>rang</td><td>think</td><td>thought</td></tr><tr><td>drink</td><td>drank</td><td>drive</td><td>drove</td></tr><tr><td>go</td><td>went</td><td>break</td><td>broke</td></tr><tr><td>get</td><td>got</td><td>oversleep</td><td>overslept</td></tr><tr><td>take</td><td>took</td><td>sit</td><td>sat</td></tr><tr><td>come</td><td>came</td><td>wake</td><td>woke</td></tr><tr><td>see</td><td>saw</td><td>run</td><td>ran</td></tr><tr><td>shut</td><td>shut</td><td>write</td><td>wrote</td></tr><tr><td>lend</td><td>lent</td><td>dig</td><td>dug</td></tr><tr><td>steal</td><td>stole</td><td>bring</td><td>brought</td></tr><tr><td>swim</td><td>swam</td><td>fly</td><td>flew</td></tr></table>",ex:[["I heard a noise.","Ouvi um barulho."],["I overslept this morning.","Adormeci esta manhã (acordei tarde)."],["Someone stole my bike.","Alguém roubou a minha bicicleta."]],t:"put e shut não mudam: put → put, shut → shut."},
{h:"As 3 formas (tabela D)",p:"<b>Base – Simple Past – Past Participle</b>. O particípio usa-se com have/has (I have taken).<table><tr><th>Base</th><th>Past</th><th>Participle</th></tr><tr><td>teach</td><td>taught</td><td>taught</td></tr><tr><td>shoot</td><td>shot</td><td>shot</td></tr><tr><td>run</td><td>ran</td><td>run</td></tr><tr><td>fight</td><td>fought</td><td>fought</td></tr><tr><td>have</td><td>had</td><td>had</td></tr><tr><td>win</td><td>won</td><td>won</td></tr><tr><td>shake</td><td>shook</td><td>shaken</td></tr><tr><td>take</td><td>took</td><td>taken</td></tr><tr><td>drive</td><td>drove</td><td>driven</td></tr><tr><td>bring</td><td>brought</td><td>brought</td></tr></table>",ex:[["teach, taught, taught","ensinar"],["shake, shook, shaken","abanar / apertar a mão"],["drive, drove, driven","conduzir"]],t:"Grupo -ought / -aught: think → thought, bring → brought, fight → fought, buy → bought, teach → taught, catch → caught."}
],
Q:[
...X("B13 · Present → Past","Complete the tables below: escreve o passado.",
  [["hear","heard"],["be",["was","were","was/were"]],["put","put"],["ring","rang"],["think","thought"],["go","went"],["break","broke"],["take","took"],["sit","sat"],["see","saw"],["run","ran"],["shut","shut"],["lend","lent"],["dig","dug"],["swim","swam"],["fly","flew"]]
  .map(([p, a]) => type(`Past of "${p}":`,Array.isArray(a) ? a : [a],`${p} → ${Array.isArray(a) ? a[2] : a}.`))),
...X("B14 · Past → Present","Complete the tables below: escreve o presente.",
  [["left","leave"],["drank","drink"],["drove","drive"],["got","get"],["overslept","oversleep"],["came","come"],["woke","wake"],["wrote","write"],["stole","steal"],["brought","bring"]]
  .map(([p, a]) => type(`Present of "${p}":`,[a],`${a} → ${p}.`))),
...X("B15 · Three forms","Conjugate the verbs: Base – Simple Past – Past Participle.",[
gap("Teach – ___ – taught",["taught"],"teach, taught, taught."),
gap("Shoot – ___ – shot",["shot"],"shoot, shot, shot."),
gap("___ – ran – ___",["run","run"],"run, ran, run."),
gap("Fight – ___ – ___",["fought","fought"],"fight, fought, fought."),
gap("___ – ___ – had",["have","had"],"have, had, had."),
gap("Win – ___ – won",["won"],"win, won, won."),
gap("___ – shook – shaken",["shake"],"shake, shook, shaken."),
gap("Take – took – ___",["taken"],"take, took, taken."),
gap("Drive – drove – ___",["driven"],"drive, drove, driven."),
gap("Bring – ___ – brought",["brought"],"bring, brought, brought."),
]),
{t:"listen",say:"bring, brought, brought",q:"Ouve e escolhe:",o:["bring, brought, brought","buy, bought, bought","break, broke, broken"],a:0,e:"bring."},
mc("O passado de \"lend\" (emprestar):",["lended","lent","lend"],1,"lend → lent."),
]},

/* ============================ SECÇÃO C ============================ */
{id:"u14dirs",unit:14,g:GC,audio:true,name:"Directions: how to ask directions",sub:"Listening com o mapa A–X: encontra os correios",
P:DIRS_P,
L:[
{h:"O mapa da ficha",p:"Estás no <b>ponto vermelho</b>, virado para cima. A tua <b>direita</b> é o lado direito do mapa e a tua <b>esquerda</b> o lado esquerdo. Quando viras, a esquerda e a direita mudam! Toca nos botões para ver os dois caminhos do diálogo.",map:"grid",ex:[["You go straight up this street.","Segue em frente por esta rua (para cima)."],["Take the second turn on the right.","Vira na segunda à direita."],["Keep going along there, across one junction.","Continua por aí, atravessa um cruzamento."],["It's right there on your left.","É mesmo ali, à tua esquerda."]],t:"Caminho 1: sobe, passa o 1.º cruzamento, vira à direita no 2.º, atravessa mais um cruzamento → à esquerda está o F."},
{h:"Expressões do diálogo",p:"<table><tr><th>Inglês</th><th>Português</th></tr><tr><td>Can you tell me how to get to…?</td><td>Pode dizer-me como chegar a…?</td></tr><tr><td>the nearest Post Office</td><td>os correios mais próximos</td></tr><tr><td>go straight up</td><td>segue em frente (rua acima)</td></tr><tr><td>take the second turn on the right</td><td>vira na segunda à direita</td></tr><tr><td>keep going along there</td><td>continua por aí</td></tr><tr><td>across one junction</td><td>atravessa um cruzamento</td></tr><tr><td>hang on / wait a minute</td><td>espera / um momento</td></tr><tr><td>there's a closer one</td><td>há uns mais perto</td></tr><tr><td>at the next junction</td><td>no próximo cruzamento</td></tr><tr><td>I forgot about that one</td><td>esqueci-me desses</td></tr></table>",ex:[["Excuse me, can you tell me how to get to the nearest Post Office?","Desculpe, pode dizer-me como chegar aos correios mais próximos?"],["Hang on, wait a minute, there's a closer one.","Espere, um momento, há uns mais perto."],["Walk up this street, take the first left.","Suba esta rua e vire na primeira à esquerda."]],t:"Caminho 2 (o mais perto): sobe, vira na 1.ª à esquerda, e no próximo cruzamento está à tua direita, na esquina → N. Há dois correios no diálogo: aprende os dois (F e N). Como a Jane pede o mais próximo (nearest), o N é o que interessa."}
],
Q:[
...X("C1 · Directions","Read the transcript and find which building on the map is the Post Office.",[
{t:"listen",say:"Hello, excuse me, can you tell me how to get to the nearest Post Office?",q:"What is Jane looking for?",o:["the nearest post office","the train station","a bank"],a:0,e:"\"the nearest Post Office\"."},
{t:"listen",map:"grid",say:"You go straight up this street. Take the second turn on the right. Keep going along there, across one junction, and it's right there on your left.",q:"First directions: which building is the Post Office?",o:["F","L","E","D"],a:0,e:"Sobe, 2.ª à direita, atravessa um cruzamento, à esquerda → F."},
mc("Why does the stranger say \"hang on, wait a minute\"?",["He remembers a closer post office.","He doesn't know the way.","He wants Jane to wait for the bus."],0,"\"there's a closer one\".",{ev:"Oh, no, hang on, wait a minute, there's a closer one."}),
{t:"listen",map:"grid",say:"Walk up this street, take the first left and there's a Post Office on your right at the next junction.",q:"The closer Post Office: which building is it?",o:["N","O","T","H"],a:0,e:"Sobe, 1.ª à esquerda, no próximo cruzamento à direita (na esquina) → N."},
mc("Which post office is nearer to you?",["N","F"],0,"O segundo caminho é o mais curto → N."),
]),
mc("\"junction\" significa…",["cruzamento","ponte","semáforo"],0,"junction = cruzamento."),
mc("\"Take the second turn on the right\" =",["Vira na segunda à direita","Vira duas vezes à direita","Vira à direita no segundo semáforo"],0,"second turn = segunda rua."),
mc("\"Keep going along there\" =",["Continua por aí","Volta para trás","Para aí"],0,"keep going = continua."),
mc("Andas para cima e viras à esquerda. Agora a tua direita é…",["o lado de cima do mapa (norte)","o lado de baixo (sul)"],0,"A andar para a esquerda (oeste), a direita fica para cima."),
mc("Go straight up and take the first turn on the right. At the next junction, it's on the corner on your left. Which building?",["Q","W","P","R"],0,"1.ª à direita (para leste); à esquerda = lado de cima: P, depois Q na esquina do cruzamento.",{map:"grid"}),
mc("Go straight up, across one junction. Take the next turn on the left. It's right there on your left, on the corner. Which building?",["I","C","H","J"],0,"No 2.º cruzamento vira à esquerda (oeste); à esquerda = lado de baixo, na esquina → I.",{map:"grid"}),
mc("Take the first turn on the right. At the next junction, it's on the corner on your right. Which building?",["W","Q","V","X"],0,"Para leste, à direita = lado de baixo: V, depois W no cruzamento seguinte.",{map:"grid"}),
order("Pode dizer-me como chegar aos correios mais próximos?",["Can","you","tell","me","how","to","get","to","the nearest","Post Office?"],"Can you tell me how to get to…?"),
order("Vire na segunda à direita.",["Take","the","second","turn","on","the","right."],"Take the second turn on the right."),
order("É mesmo ali, à sua esquerda.",["It's","right","there","on","your","left."],"It's right there on your left."),
{t:"write",map:"grid",q:"Explica a alguém como ir do ponto vermelho até ao edifício K.",min:20,need:[{l:"go straight up / walk up",r:"go straight|walk up|go up"},{l:"take the … turn on the left/right",r:"turn (on|to) the (left|right)|turn (left|right)"},{l:"on your left / right",r:"on your (left|right)"}],starters:["Go straight up this street.","Take the second turn on the right.","It's on your left,","at the next junction."],model:"Go straight up this street, across one junction. Take the second turn on the right. Keep going along there and it's right there on your right, before the next junction.",e:"K fica no lado de baixo da rua de cima, à direita, antes do cruzamento seguinte."},
]},

{id:"u14read",unit:14,g:GC,name:"Reading: choosing a conference venue",sub:"Preparation task, Events/Facilities/Room types, True/False e discussão",
P:VENUE_P,
L:[
{h:"Vocabulário (preparation task)",p:"<table><tr><th>Vocabulary</th><th>Definition</th><th>Português</th></tr><tr><td>up to 1,000 people</td><td>1,000 people or fewer</td><td>até 1000 pessoas</td></tr><tr><td>located</td><td>where something is</td><td>situado</td></tr><tr><td>close to</td><td>near to</td><td>perto de</td></tr><tr><td>secure</td><td>safe</td><td>seguro</td></tr><tr><td>a place</td><td>a venue</td><td>um local</td></tr><tr><td>a conference</td><td>a meeting of a large group of people coming together to share information</td><td>uma conferência</td></tr><tr><td>refreshments</td><td>food and drinks</td><td>comes e bebes</td></tr><tr><td>convenient</td><td>something that makes life easier and fits with your needs</td><td>prático, conveniente</td></tr></table>",ex:[["The International Centre has a theatre for up to 1,000 people.","O centro tem um auditório para até 1000 pessoas."],["It is conveniently located in the city centre.","Fica convenientemente situado no centro."],["We offer secure parking and refreshments all day.","Oferecemos estacionamento seguro e comes e bebes todo o dia."]]},
{h:"Events, Facilities, Room types",p:"<table><tr><th>Events (eventos)</th><th>Facilities (instalações / serviços)</th><th>Room types (tipos de sala)</th></tr><tr><td>meeting</td><td>free Wi-Fi</td><td>conference rooms</td></tr><tr><td>conference</td><td>secure parking</td><td>hotel room</td></tr><tr><td>training day</td><td>golf course</td><td>theatre</td></tr><tr><td>team-building event</td><td>gym</td><td>meeting room</td></tr></table>Truque: <b>Events</b> = coisas que acontecem. <b>Facilities</b> = coisas que podes usar. <b>Room types</b> = palavras com room ou um espaço para pessoas sentadas (theatre).",ex:[["A training day is an event.","Um dia de formação é um evento."],["A gym is a facility.","Um ginásio é uma instalação."],["A meeting room is a room type.","Uma sala de reuniões é um tipo de sala."]],t:"No True/False, procura os números: 1,000 vs 200 pessoas; ten-minute walk vs 30-minute drive."}
],
Q:[
...X("C2 · Preparation task","Match the definitions with the vocabulary.",[
mc("up to 1,000 people",["1,000 people or fewer","near to","food and drinks"],0,"up to = até, no máximo."),
mc("located",["where something is","safe","a venue"],0,"located = situado."),
mc("close to",["near to","safe","where something is"],0,"close to = near to."),
mc("secure",["safe","convenient","a venue"],0,"secure = safe."),
mc("a place",["a venue","a conference","refreshments"],0,"place = venue."),
mc("a conference",["a meeting of a large group of people coming together to share information","food and drinks","where something is"],0,"conference."),
mc("refreshments",["food and drinks","1,000 people or fewer","safe"],0,"refreshments = comes e bebes."),
mc("convenient",["something that makes life easier and fits with your needs","near to","a venue"],0,"convenient = prático."),
]),
...X("C3 · Task 1","Write the words in the correct group: Events, Facilities or Room types.",
  [["free Wi-Fi",1],["conference rooms",2],["meeting",0],["conference",0],["secure parking",1],["training day",0],["hotel room",2],["team-building event",0],["theatre",2],["golf course",1],["gym",1],["meeting room",2]]
  .map(([w, a]) => mc(`"${w}" is…`,["an Event","a Facility","a Room type"],a,["Acontece → event.","Algo que usas → facility.","Um espaço/sala → room type."][a]))),
...X("C4 · Task 2","Are the sentences true or false?",[
mc("If you need a large conference venue for about 600 people, you should book the International Centre.",["True","False"],0,"O teatro leva até 1,000; o Grand West só 200.",{ev:"There are 120 meeting rooms and a theatre for up to 1,000 people."}),
mc("If you want to go shopping after your meetings, you should book the Grand West.",["True","False"],1,"As lojas ficam perto do International Centre.",{ev:"It is close to the shops and only a ten-minute walk from the train station."}),
mc("Only the International Centre offers free Wi-Fi.",["True","False"],1,"Os dois têm Wi-Fi grátis.",{ev:"There is free Wi-Fi and a whiteboard in every room."}),
mc("If you go to a conference at the International Centre, you can have food and drink any time during the day.",["True","False"],0,"all-day refreshments.",{ev:"We offer free Wi-Fi, secure parking and refreshments all day."}),
mc("You can have fun playing golf if you go to an event at the Grand West.",["True","False"],0,"Tem um campo de golfe de 18 buracos.",{ev:"Our indoor swimming pool, gym and 18-hole golf course make your event relaxing and enjoyable for everyone."}),
mc("You walk for 30 minutes if you want to go from the Grand West to the airport.",["True","False"],1,"São 30 minutos de carro (drive), não a pé (walk).",{ev:"It is only a 30-minute drive from the airport."}),
]),
...X("C5 · Discussion","What facilities are most important for you when you go to a conference or meeting? Why?",[
{t:"write",q:"What facilities are most important for you when you go to a conference or meeting? Why?",min:35,need:[{l:"Diz a tua opinião (For me / I think)",r:"for me|i think|in my opinion"},{l:"Usa vocabulário: Wi-Fi, parking, refreshments, convenient…",r:"wi-?fi|parking|refreshments|convenient|located|close to|secure"},{l:"Dá uma razão com because",r:"\\bbecause\\b"}],starters:["For me, the most important facilities are","because","I also need","It is important that the venue is","In conclusion,"],model:"For me, the most important facilities are free Wi-Fi and secure parking. I need Wi-Fi because I use my laptop and send emails during the meeting. I also go by car, so secure parking is important. It is convenient when the venue is close to the city centre and offers refreshments all day, because long meetings make people tired and hungry.",e:"Opinião + facilities + razão (because)."},
]),
mc("How many meeting rooms does the International Centre have?",["120","12","76"],0,"120 meeting rooms. O Grand West tem 12."),
mc("How many people can the Grand West conference room take?",["up to 200","up to 1,000","76"],0,"up to 200."),
]},
];
