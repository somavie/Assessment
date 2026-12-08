/* Conteúdo das lições e perguntas */
import { picQuestions, CONTAINERS, SCHOOL } from "@/components/Pictures";
export const MODULES=[
{id:'base',g:'Bases para falar e escrever',name:'Construir frases',sub:'Ordem da frase, verbo to be, artigos, perguntas',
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
{id:'nouns',g:'Bases para falar e escrever',name:'Substantivos',sub:'Plurais, contáveis e incontáveis, possessivo \'s',
L:[
{h:'Plural regular',p:'<table><tr><th>Regra</th><th>Exemplo</th></tr><tr><td>Normal: + s</td><td>car → cars, book → books</td></tr><tr><td>-s, -sh, -ch, -x, -o: + es</td><td>bus → buses, box → boxes, watch → watches, potato → potatoes</td></tr><tr><td>consoante + y: -y → ies</td><td>city → cities, baby → babies</td></tr><tr><td>vogal + y: + s</td><td>day → days, boy → boys</td></tr><tr><td>-f / -fe: → ves</td><td>knife → knives, wife → wives</td></tr></table>',ex:[['two boxes','duas caixas'],['three cities','três cidades']]},
{h:'Plural irregular (decorar)',p:'<table><tr><td>man → men</td><td>woman → women</td></tr><tr><td>child → children</td><td>person → people</td></tr><tr><td>foot → feet</td><td>tooth → teeth</td></tr><tr><td>mouse → mice</td><td>fish → fish</td></tr></table>',ex:[['There are many people here.','Há muitas pessoas aqui.'],['I have two children.','Tenho dois filhos.']]},
{h:'Contáveis e incontáveis',p:'Incontáveis não têm plural nem "a/an": <b>water, milk, money, bread, rice, information, advice, homework, music</b>. Para contar, usa um recipiente ou medida: <b>a bottle of water, a carton of milk, a piece of advice</b>. Com contáveis: <b>many / a few</b>. Com incontáveis: <b>much / a little</b>. <b>some / a lot of</b> servem para os dois.',ex:[['How much money do you have?','Quanto dinheiro tens?'],['How many bottles do we need?','Quantas garrafas precisamos?'],['Can I have a glass of water?','Pode dar-me um copo de água?']]},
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
{t:'mc',q:'There are three ___ in the office.',o:['womans','women','woman'],a:1,e:'woman → women.'}
]},
{id:'adj',g:'Bases para falar e escrever',name:'Adjetivos',sub:'Posição, comparativos, superlativos, opostos',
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
{id:'present',g:'Bases para falar e escrever',name:'Verbos no presente',sub:'Present simple e present continuous',
L:[
{h:'Present simple (rotinas, factos)',p:'Igual ao infinitivo, mas com <b>he / she / it</b> junta-se <b>-s</b> (ou -es: goes, watches; -ies: studies). Negativa e pergunta com <b>do / does</b>, e o verbo volta à forma base.',ex:[['I work every day.','Trabalho todos os dias.'],['She works in a hospital.','Ela trabalha num hospital.'],['He doesn\'t like his job.','Ele não gosta do trabalho.'],['Do you speak English?','Falas inglês?']],t:'Depois de does / doesn\'t, o verbo NÃO leva -s: "Does she work?" (não "Does she works?").'},
{h:'Present continuous (agora)',p:'<b>am / is / are + verbo-ing</b> para o que está a acontecer neste momento.',ex:[['I am studying English now.','Estou a estudar inglês agora.'],['They are playing in the playground.','Estão a brincar no recreio.']]},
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
{t:'order',q:'Eu estou a estudar inglês agora.',w:'I am studying English now',e:'am + -ing.'}
]},
{id:'past',g:'Bases para falar e escrever',name:'Verbos no passado',sub:'Regulares, irregulares, didn\'t e did',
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
{id:'cont',g:'Conteúdo do Exame 13',name:'Containers',sub:'Secção A: bottle, jar, can, tin, tube…',
L:[
{h:'Os 11 recipientes',p:'Liga cada palavra ao material e ao produto.<table><tr><th>Palavra</th><th>Português</th><th>Exemplo</th></tr><tr><td>bottle</td><td>garrafa</td><td>water, wine</td></tr><tr><td>jar</td><td>frasco de vidro</td><td>jam, honey</td></tr><tr><td>can</td><td>lata (metal)</td><td>cold drinks, beans</td></tr><tr><td>tin</td><td>lata (UK)</td><td>beans, tuna</td></tr><tr><td>packet</td><td>pacote / saqueta</td><td>sugar, crisps</td></tr><tr><td>jug</td><td>jarro</td><td>servir água ou sumo</td></tr><tr><td>carton</td><td>pacote de cartão</td><td>milk, juice</td></tr><tr><td>box</td><td>caixa</td><td>mudanças, cereal</td></tr><tr><td>tube</td><td>tubo, bisnaga</td><td>toothpaste</td></tr><tr><td>tub</td><td>pote de plástico</td><td>butter, ice cream</td></tr><tr><td>bowl</td><td>tigela</td><td>soup, salad</td></tr></table>',ex:[['a bottle of water','uma garrafa de água'],['a jar of jam','um frasco de doce'],['a can of Coke','uma lata de Coca-Cola'],['a carton of milk','um pacote de leite'],['a tube of toothpaste','um tubo de pasta de dentes'],['a tub of ice cream','um pote de gelado']],t:'Armadilhas: tube (toothpaste) ≠ tub (butter). carton = cartão, para líquidos; box = caixa.'}
],
Q:[
{t:'mc',q:'We keep liquids, such as water or wine, in a ___.',o:['bottle','tub','packet'],a:0,e:'bottle.'},
{t:'mc',q:'We keep jam in a ___.',o:['jug','jar','can'],a:1,e:'jar: frasco de vidro.'},
{t:'mc',q:'We keep beans or tuna in a ___ and it is made of metal.',o:['tin','carton','bowl'],a:0,e:'tin / can: metal.'},
{t:'mc',q:'We can find sugar or sweetener in a small ___.',o:['packet','jug','tube'],a:0,e:'packet.'},
{t:'mc',q:'We use a ___ to pour drinks for other people.',o:['jar','jug','tub'],a:1,e:'jug: jarro.'},
{t:'mc',q:'We keep milk or juice in a ___. It is made of cardboard.',o:['carton','can','bottle'],a:0,e:'carton: cartão.'},
{t:'mc',q:'A ___ can come in different sizes. You need many of these when you move house.',o:['box','tube','jar'],a:0,e:'box.'},
{t:'mc',q:'You can find cold drinks in a ___. It is made of metal.',o:['can','carton','packet'],a:0,e:'can.'},
{t:'mc',q:'You squeeze a ___ to get your toothpaste out.',o:['tub','tube','jug'],a:1,e:'tube.'},
{t:'mc',q:'You can find butter or ice cream in a ___.',o:['tube','tub','tin'],a:1,e:'tub.'},
{t:'type',q:'Escreve em inglês: tigela (para sopa)',a:['bowl','a bowl'],e:'bowl.'},
{t:'type',q:'Escreve em inglês: garrafa',a:['bottle','a bottle'],e:'bottle.'},
{t:'listen',say:'a jar of honey',q:'Ouve e escolhe o que ouviste:',o:['a jar of honey','a jug of water','a tub of butter'],a:0,e:'jar /dʒɑː/.'},
{t:'listen',say:'a tube of toothpaste',q:'Ouve e escolhe:',o:['a tub of toothpaste','a tube of toothpaste','a can of toothpaste'],a:1,e:'tube soa "tiúb".'}
]},
{id:'modal',g:'Conteúdo do Exame 13',name:'Must e have to',sub:'Secção B: obrigação e proibição',
L:[
{h:'Os quatro verbos',p:'<table><tr><th>Verbo</th><th>Significado</th><th>Exemplo</th></tr><tr><td>must</td><td>tem de (vontade de quem fala, conselho forte)</td><td>I must study harder.</td></tr><tr><td>have to / has to</td><td>tem de (regra, lei, trabalho)</td><td>In Britain you have to drive on the left.</td></tr><tr><td>mustn\'t</td><td>é proibido</td><td>You mustn\'t smoke here.</td></tr><tr><td>don\'t / doesn\'t have to</td><td>não é preciso</td><td>You don\'t have to come.</td></tr></table>',ex:[['You mustn\'t cross the road when the light is red.','Não podes atravessar com o sinal vermelho.'],['You don\'t have to go shopping. We don\'t need anything.','Não precisas de ir às compras.']],t:'mustn\'t ≠ don\'t have to. Proibido vs. não necessário.'},
{h:'Regras rápidas',p:'Depois de must / have to vem o verbo sem "to": must go. Com he / she / it: <b>has to</b>, <b>doesn\'t have to</b>. Passado: <b>had to</b>. Pistas: "It\'s dangerous / forbidden" → mustn\'t; "It\'s automatic / we don\'t need" → don\'t have to.',ex:[['My wife doesn\'t have to go to work today. It\'s a holiday.','A minha esposa não precisa de ir trabalhar hoje.'],['I had to wait a long time for the bus.','Tive de esperar muito pelo autocarro.']]}
],
Q:[
{t:'mc',q:'You ___ cross the roads without looking. It\'s dangerous.',o:['mustn\'t','don\'t have to'],a:0,e:'Perigo: proibido.'},
{t:'mc',q:'You ___ turn on the central heating. It\'s automatic.',o:['mustn\'t','don\'t have to'],a:1,e:'Não é necessário.'},
{t:'mc',q:'You ___ go shopping today. We don\'t need anything.',o:['don\'t have to','mustn\'t'],a:0,e:'Não é necessário.'},
{t:'mc',q:'We ___ feed the animals. It\'s forbidden.',o:['mustn\'t','don\'t have to'],a:0,e:'Proibido.'},
{t:'mc',q:'In Britain you ___ drive on the left.',o:['have to','don\'t have to','mustn\'t'],a:0,e:'Lei: have to.'},
{t:'mc',q:'Every player in a football team ___ have a number.',o:['have to','has to','must to'],a:1,e:'3.ª pessoa: has to.'},
{t:'mc',q:'My wife ___ go to work today. It\'s a holiday.',o:['don\'t have to','doesn\'t have to','mustn\'t'],a:1,e:'she → doesn\'t have to.'},
{t:'mc',q:'I was late because I ___ wait a long time for the bus.',o:['must','had to','have to'],a:1,e:'Passado: had to.'},
{t:'mc',q:'You ___ shout. I can hear you.',o:['don\'t have to','mustn\'t','have to'],a:0,e:'Não é necessário gritar.'},
{t:'mc',q:'You ___ read this book. It\'s really good.',o:['must','mustn\'t','don\'t have to'],a:0,e:'Recomendação forte: must.'},
{t:'mc',q:'You ___ use the elevators in case of fire.',o:['mustn\'t','don\'t have to'],a:0,e:'Proibido em caso de incêndio.'},
{t:'mc',q:'You ___ come with us if you don\'t want to.',o:['don\'t have to','mustn\'t'],a:0,e:'Não é obrigatório.'},
{t:'mc',q:'Soldiers ___ obey orders.',o:['have to','don\'t have to'],a:0,e:'Regra: obrigação.'},
{t:'mc',q:'At a restaurant you ___ pay the bill but you ___ eat everything.',o:['have to / don\'t have to','mustn\'t / have to','don\'t have to / must'],a:0,e:'Obrigatório pagar; não é preciso comer tudo.'},
{t:'mc',q:'Qual está correta?',o:['You must to go.','You must go.','You musts go.'],a:1,e:'must + verbo sem to.'},
{t:'mc',q:'You ___ smoke in public places.',o:['mustn\'t','don\'t have to'],a:0,e:'Proibido.'}
]},
{id:'pron',g:'Conteúdo do Exame 13',name:'Pronomes',sub:'Secção B: I / me / my / mine',
L:[
{h:'A tabela das 4 colunas',p:'<table><tr><th>Sujeito</th><th>Objeto</th><th>+ nome</th><th>Sozinho</th></tr><tr><td>I</td><td>me</td><td>my</td><td>mine</td></tr><tr><td>you</td><td>you</td><td>your</td><td>yours</td></tr><tr><td>he</td><td>him</td><td>his</td><td>his</td></tr><tr><td>she</td><td>her</td><td>her</td><td>hers</td></tr><tr><td>it</td><td>it</td><td>its</td><td>—</td></tr><tr><td>we</td><td>us</td><td>our</td><td>ours</td></tr><tr><td>they</td><td>them</td><td>their</td><td>theirs</td></tr></table>',ex:[['Sam and I went to the concert.','O Sam e eu fomos ao concerto.'],['Let me help you.','Deixa-me ajudar-te.'],['That pen is mine. My pen is green.','Essa caneta é minha. A minha caneta é verde.']]},
{h:'Como decidir',p:'Antes do verbo → <b>I, he, she, we, they</b>. Depois do verbo ou preposição → <b>me, him, her, us, them</b>. Com nome a seguir → <b>my, your, his, her, its, our, their</b>. Sem nome → <b>mine, yours, hers, ours, theirs</b>.',ex:[['It\'s your father\'s idea, not mine.','É ideia do teu pai, não minha.']],t:'its (dele, de coisa/animal) ≠ it\'s (it is). Possessivos nunca têm apóstrofo.'}
],
Q:[
{t:'mc',q:'My sister bought that car. That car is ___.',o:['his','hers','her'],a:1,e:'Sem nome a seguir: hers.'},
{t:'mc',q:'The green one is ___ car.',o:['her','she','hers'],a:0,e:'Com nome: her.'},
{t:'mc',q:'Have you seen ___ cell phone?',o:['my','mine','me'],a:0,e:'Com nome: my.'},
{t:'mc',q:'That dog belongs to my neighbour. It\'s ___ dog.',o:['our','their','his'],a:2,e:'neighbour (ele): his.'},
{t:'mc',q:'No, that\'s not ___. My pen is green.',o:['my','mine','me'],a:1,e:'Sozinho: mine.'},
{t:'mc',q:'The cat ate all ___ food.',o:['its','it\'s','it'],a:0,e:'Possessivo: its.'},
{t:'mc',q:'It\'s not theirs, it\'s ___. We bought it yesterday.',o:['our','them','ours'],a:2,e:'Sozinho: ours.'},
{t:'mc',q:'Her friend says it\'s ___, but I think it belongs to them.',o:['her','his','our'],a:1,e:'Precisa de pronome sozinho: his.'},
{t:'mc',q:'Is it his, hers, yours, ours, or ___?',o:['they','theirs','them'],a:1,e:'theirs.'},
{t:'mc',q:'Sandy and ___ are going to the café.',o:['I','me','her'],a:0,e:'Sujeito: I.'},
{t:'mc',q:'Do you want ___ to turn this off?',o:['I','me','my'],a:1,e:'Objeto: me.'},
{t:'mc',q:'I saw your sister\'s paintings. ___ were very good.',o:['She','They','It\'s'],a:1,e:'paintings (plural): They.'},
{t:'mc',q:'They\'ve got two babies and they take ___ everywhere.',o:['they','their','them'],a:2,e:'Objeto: them.'},
{t:'mc',q:'These seats are ___.',o:['my','their','ours'],a:2,e:'Sozinho: ours.'},
{t:'type',q:'Corrige: "Sam and me went to the concert." Escreve a frase certa.',a:['sam and i went to the concert.','sam and i went to the concert'],e:'Sujeito: I.'},
{t:'type',q:'Corrige: "It\'s your father\'s idea, not my." Escreve a frase certa.',a:['it\'s your father\'s idea, not mine.','it\'s your father\'s idea, not mine','its your father\'s idea, not mine'],e:'Sozinho: mine.'},
{t:'type',q:'Corrige: "They don\'t look like they brothers." Escreve a frase certa.',a:['they don\'t look like brothers.','they don\'t look like brothers'],e:'Retira o "they".'}
]},
{id:'read',g:'Conteúdo do Exame 13',name:'Reading',sub:'Secção C: A day at school',
P:'My name is Rose. Today is my first day of school. I am a new student. My father drives me to school in the car. I have a blue school bag. There is a book, a pencil, a ruler and some crayons in my school bag. My lunch box is yellow. I have an apple and a banana in my lunch box. I like fruit. I am in classroom number two. It is big and has a white board. The teacher has a desk and a chair. I have a chair also. My teacher is very nice. I have to listen to the teacher and I have to be quiet when she speaks. My teacher tells me to sit next to the boy. His name is John. There are 20 students in my class. My school has different rooms. There are 15 classrooms, a library, a computer room and a music room. There is also a small playground with swings and a slide. I play with all the girls and boys. I only play in the playground, not in the classroom. I like my new school.',
L:[
{h:'Técnica para Verdadeiro / Falso',p:'Lê primeiro as perguntas. Depois procura no texto os <b>números, cores e pessoas</b>: são quase sempre o detalhe que a pergunta muda. Ouve o texto completo abaixo e repete em voz alta.',ex:[['My father drives me to school in the car.','O meu pai leva-me à escola de carro.'],['There are 15 classrooms, a library, a computer room and a music room.','Há 15 salas, uma biblioteca, uma sala de informática e uma sala de música.']]}
],
Q:[
{t:'mc',q:'True or False: "I am in classroom number 1 and it is small."',o:['True','False'],a:1,e:'É a sala two e é big.'},
{t:'mc',q:'True or False: "My mother drives me to school in the car."',o:['True','False'],a:1,e:'É o pai (father).'},
{t:'mc',q:'True or False: "My school has seventeen classrooms."',o:['True','False'],a:1,e:'São 15 (fifteen).'},
{t:'mc',q:'True or False: "There are twenty students in my class."',o:['True','False'],a:0,e:'20 students.'},
{t:'mc',q:'True or False: "When my teacher speaks, I have to be quiet."',o:['True','False'],a:0,e:'Está no texto.'},
{t:'mc',q:'I have a ___ and an ___ in my lunch box.',o:['banana / apple','apple / banana','pencil / apple'],a:0,e:'a banana and an apple (an antes de vogal).'},
{t:'type',q:'My school bag is ___ (cor).',a:['blue'],e:'blue.'},
{t:'type',q:'My lunch box is ___ (cor).',a:['yellow'],e:'yellow.'},
{t:'type',q:'I play in the ___.',a:['playground'],e:'playground.'},
{t:'type',q:'I sit next to a ___.',a:['boy'],e:'John is a boy.'},
{t:'type',q:'I color with my ___.',a:['crayons'],e:'crayons.'},
{t:'mc',q:'The teacher has a ___ and a ___.',o:['desk / chair','table / ball','computer / keyboard'],a:0,e:'desk and chair.'},
{t:'mc',q:'A computer has a ___.',o:['keyboard','slide','marker'],a:0,e:'keyboard: teclado.'},
{t:'mc',q:'The teacher writes on the ___ with a blue ___.',o:['white board / marker','desk / crayon','book / pencil'],a:0,e:'white board + marker.'}
]},
{id:'listen',g:'Conteúdo do Exame 13',name:'Listening',sub:'Secção C: Missing a class',
P:'Student: Excuse me, Ms Henderson? Teacher: Yes, Diana. How can I help you? Student: I\'m sorry, but I can\'t come to class next Wednesday. I have a doctor\'s appointment. Teacher: OK. Thanks for letting me know. Student: Is there anything to do at home? Teacher: Let me just check my notebook. OK, first of all, you need to read chapters 17, 19 and 20 in the book. There are also some articles and a video to watch. Those are online. I\'ll post the links online in the usual place. Student: Chapters 17 to 20. Teacher: Yes, except chapter 18. Chapters 17, 19 and 20. Student: Ah, OK. Is there a deadline? Teacher: Yes, this Friday. But there\'s something else. I was going to give you all a practice test. Student: A practice test? Teacher: Yes, to help people prepare for the mid-term exam. Student: Ah. All right. Teacher: Don\'t worry, I can send you the practice test by email on Wednesday. Can you send it to me before Friday? Student: Sure, no problem. Teacher: And don\'t forget to bring a certificate from the doctor to the office. Student: Thanks, Ms Henderson! I\'ll do that. Teacher: You\'re welcome, Diana. Take care.',
L:[
{h:'Vocabulário do áudio',p:'Ouve o diálogo completo (botão abaixo) duas vezes: a primeira só para perceber a ideia, a segunda para apanhar números e dias.',ex:[['a doctor\'s appointment','uma consulta médica'],['a homework assignment','um trabalho de casa'],['to let someone know','avisar alguém'],['to post links online','publicar links na internet'],['a practice test','um teste de treino'],['a mid-term exam','exame a meio do período'],['a deadline','um prazo'],['except chapter 18','exceto o capítulo 18']]}
],
Q:[
{t:'mc',q:'a doctor\'s ___',o:['appointment','term','links'],a:0,e:'consulta.'},
{t:'mc',q:'a homework ___',o:['test','assignment','know'],a:1,e:'assignment.'},
{t:'mc',q:'to let someone ___',o:['know','term','test'],a:0,e:'avisar.'},
{t:'mc',q:'a mid-___ exam',o:['term','test','links'],a:0,e:'mid-term.'},
{t:'listen',say:'I\'m sorry, but I can\'t come to class next Wednesday. I have a doctor\'s appointment.',q:'Porque é que a Diana não pode ir à aula?',o:['She has a different class.','She has a mid-term exam.','She has a doctor\'s appointment.'],a:2,e:'doctor\'s appointment.'},
{t:'listen',say:'You need to read chapters 17, 19 and 20 in the book. Yes, except chapter 18.',q:'Que capítulos tem de ler?',o:['17, 18, 19 and 20','17, 19 and 20','17 and 20'],a:1,e:'Exceto o 18.'},
{t:'listen',say:'There are also some articles and a video to watch. Those are online.',q:'Onde estão os artigos e o vídeo?',o:['online','via email','in the library'],a:0,e:'online.'},
{t:'listen',say:'Is there a deadline? Yes, this Friday.',q:'Qual é o prazo?',o:['Wednesday','Friday','Sunday'],a:1,e:'Friday.'},
{t:'listen',say:'Don\'t worry, I can send you the practice test by email on Wednesday.',q:'Como recebe o teste de treino?',o:['on Friday','by email','after the mid-term exam'],a:1,e:'by email.'},
{t:'listen',say:'And don\'t forget to bring a certificate from the doctor to the office.',q:'O que é que a secretaria precisa?',o:['a note from the doctor','an email from Diana','the mid-term exam'],a:0,e:'certificate = note from the doctor.'},
{t:'order',q:'Desculpe, mas não posso vir à aula.',w:'I\'m sorry but I can\'t come to class',e:'I\'m sorry, but…'},
{t:'order',q:'Pode dar-me o trabalho de casa?',w:'Can you give me the homework assignment',e:'Can you + verbo…?'},
{t:'order',q:'Tens de ler os capítulos 17 a 20.',w:'You need to read chapters 17 to 20',e:'need to + verbo.'},
{t:'order',q:'O que devo fazer?',w:'What should I do',e:'Wh- + should + sujeito + verbo.'},
{t:'order',q:'Vou publicar os links online.',w:'I\'ll post the links online',e:'I\'ll = I will.'},
{t:'order',q:'Posso dar-te o teste de treino.',w:'I can give you the practice test',e:'can + verbo.'}
]}
];

export const EXAM=['cont','modal','pron','read','listen'];

/* ---- Imagens: galerias nas lições e perguntas de identificar figuras ---- */
// gerador fixo (as opções ficam iguais no servidor e no browser)
const seeded = (s) => () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
const byId = (id) => MODULES.find((m) => m.id === id);

byId('cont').L[0].gal = CONTAINERS;
byId('read').L[0].gal = SCHOOL;
byId('cont').Q.push(...picQuestions(CONTAINERS, seeded(13)));
byId('read').Q.push(...picQuestions(SCHOOL, seeded(7)).filter((q) => q.t !== 'type'));

// imagem de apoio em perguntas que já existiam
const IMG = {
  'Escreve em inglês: tigela (para sopa)': 'bowl',
  'Escreve em inglês: garrafa': 'bottle',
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
MODULES.forEach((m) => m.Q.forEach((q) => { if (IMG[q.q]) q.img = IMG[q.q]; }));
