import { parseExams } from '../../data/dsl.ts';
import type { Exam } from '../../data/types.ts';
import type { Level } from '../../lib/levels.ts';

/** Los simulacros son propios. Los exámenes reales tienen derechos de autor: solo se enlazan. */
export const EXAMS: Exam[] = parseExams(`
== A0 | No existe un examen oficial de A0 para adultos. Este simulacro comprueba que tienes la base.
LEER Un mensaje | Hi! My name's Tom. I'm from Leeds, but I live in London. I speak English and a little Spanish. What's your name?
? ¿Dónde vive Tom? | En Londres | En Leeds | En España | «I live in London». De Leeds es: «I'm from Leeds».
? ¿Cuánto español habla? | Un poco | Nada | Muy bien | «A little» es «un poco».
? ¿Qué te pregunta? | Cómo te llamas | Dónde vives | Qué tal estás | «What's your name?».
LEER En la carta | Coffee £2\\nTea £1\\nJuice £3\\nCheese sandwich £4
? ¿Qué es lo más barato? | El té | El café | El zumo | Té, una libra.
? ¿Qué lleva el sándwich? | Queso | Jamón | Huevo | «Cheese» es queso.
LEER En la puerta | Closed today. We open tomorrow, Tuesday, at nine. Thank you!
? ¿Qué día es hoy? | Lunes | Martes | Miércoles | Mañana es martes, «Tuesday».
? ¿A qué hora abren mañana? | A las nueve | A las cinco | A las diez | «Nine» es nueve; «five», cinco.
? ¿Está abierto hoy? | No | Sí | Solo por la tarde | «Closed» es cerrado.
OIR Good evening! What would you like to drink?
? ¿Qué te preguntan? | Qué quieres beber | Qué quieres comer | Cómo te llamas | «Drink» es beber.
OIR I'd like a glass of water and a coffee, please.
? ¿Qué pide? | Agua y café | Agua y té | Leche y café | «Water» y «coffee».
OIR My number is three, five, eight.
? ¿Qué número dice? | 3 5 8 | 3 9 8 | 6 5 8 | Three, five, eight.
OIR The toilet is over there, on the left.
? ¿Dónde está el baño? | A la izquierda | A la derecha | Al fondo | «Left» es izquierda.
OIR I'm twenty years old.
? ¿Cuántos años tiene? | 20 | 12 | 22 | «Twenty» es veinte; «twelve», doce.
HABLAR What's your name? | ¿Cómo te llamas? | My name's Ana.
HABLAR Where are you from? | ¿De dónde eres? | I'm from Spain.
HABLAR Where do you live? | ¿Dónde vives? | I live in Madrid.
HABLAR How are you? | ¿Cómo estás? | I'm fine, thanks. And you?
HABLAR What would you like to drink? | ¿Qué quieres beber? | A tea, please.
ESCRIBIR Preséntate en dos frases: di tu nombre y de dónde vienes. | Nombre y procedencia. | Hello, my name's Ana. I'm from Spain.
ESCRIBIR Escribe una lista de la compra con cuatro cosas. | Cuatro alimentos. | Bread, milk, apples and cheese.

== A1 | Para adultos, el más conocido es «IELTS Life Skills A1», que solo evalúa escuchar y hablar y se usa para algunos visados británicos. Comprueba siempre qué examen te piden.
@ IELTS Life Skills: ejemplos | https://ielts.org/take-a-test/preparation-resources/sample-test-questions/life-skills-sample-questions
@ British Council: practicar Life Skills | https://takeielts.britishcouncil.org/prepare/ielts-free-practice-mock-tests/ukvi/life-skills
LEER Message from Kate | Hi Marta!\\nIt's my birthday on Saturday. I'm having a party at my house. Do you want to come? It starts at half past seven. You don't have to bring anything.\\nLove, Kate
? Why is Kate having a party? | It's her birthday | She has a new house | She's getting married | «It's my birthday».
? What time does the party start? | 7.30 | 6.30 | 8.30 | «Half past seven» son las siete y media.
? What should Marta bring? | Nothing | A cake | Drinks | «You don't have to bring anything»: no hace falta llevar nada.
LEER Room to rent | Room in a quiet flat, second floor. £450 a month, bills included. No pets. Please call after 6 p.m.
? What can't you have in the room? | A dog | Visitors | Music | «No pets»: no se admiten mascotas.
? When can you call? | In the evening | In the morning | At lunchtime | «After 6 p.m.»: a partir de las seis de la tarde.
LEER On the surgery door | The surgery is closed today because Dr Lewis is ill. To change your appointment, call 01632 960 012. Is it urgent? See Dr Reed, 8 Park Street.
? Why is the surgery closed? | The doctor is ill | It's Sunday | The doctor is on holiday | «Ill» es enfermo.
? How do you change your appointment? | By phone | By email | At 8 Park Street | «Call» es llamar por teléfono.
? It's urgent. What do you do? | Go to Park Street | Wait until tomorrow | Write a letter | Para urgencias, el doctor Reed, en Park Street, 8.
OIR Attention, please. The train to Oxford does not leave from platform four. It leaves from platform seven.
? Which platform is it? | Platform 7 | Platform 4 | Platform 11 | No es el cuatro, sino el siete.
OIR Go straight on and take the second street on the left. The supermarket is next to the bank.
? Where's the supermarket? | Next to the bank | Behind the bank | Opposite the school | «Next to» es «al lado de».
OIR Hi, it's Peter. I'll be ten minutes late because the bus is delayed.
? Why is Peter late? | The bus is late | He's ill | He's working | «Delayed» es con retraso.
OIR Special offer today: two kilos of apples for three pounds.
? How much are two kilos of apples? | £3 | £2 | £6 | «Three pounds».
OIR I work on Mondays, Tuesdays and Thursdays. Wednesday is my day off.
? When doesn't she work? | On Wednesday | On Tuesday | On Thursday | «Day off» es el día libre.
HABLAR Tell me about your family. | Hábleme de su familia. | I'm married and I have two children.
HABLAR What do you have for breakfast? | ¿Qué desayuna? | I have toast with butter and a coffee.
HABLAR How do you go to work? | ¿Cómo va al trabajo? | I go to work by bike.
HABLAR What do you like doing at the weekend? | ¿Qué le gusta hacer el fin de semana? | I like cooking and seeing my friends.
HABLAR You are in a café. Ask for something. | Está en una cafetería. Pida algo. | I'd like a tea and a piece of cake, please.
ESCRIBIR Kate has invited you to her party. Say yes and ask for the address. | Acepta la invitación y pregunta la dirección. | Hi Kate! Thanks for the invitation. I'd love to come! What's your address? Love, Ana
ESCRIBIR You are ill. Write a short message to your class. | Avisa a tu clase de que estás enfermo. | Hi everyone! I'm ill today, so I can't come to class. See you on Monday! Ana

== A2 | El examen oficial más conocido es el «A2 Key» de Cambridge. Tiene tres partes: leer y escribir, escuchar, y hablar.
@ A2 Key: preparación y pruebas de ejemplo | https://www.cambridgeenglish.org/exams-and-tests/qualifications/key/preparation/
@ A2 Key: información | https://www.cambridgeenglish.org/exams-and-tests/qualifications/key/
LEER Email from the landlord | Dear Ms García,\\nA plumber is coming next Wednesday to repair the boiler. He will arrive between 8 and 10 in the morning. Will you be at home? If not, please leave the key with your neighbour. There will be no hot water until the afternoon.\\nRegards, J. Hill
? Why is the plumber coming? | To repair the boiler | To check the taps | To clean the kitchen | «Repair the boiler»: arreglar la caldera.
? What should she do if she isn't at home? | Leave the key next door | Change the day | Pay more | «Leave the key with your neighbour».
? What won't there be in the morning? | Hot water | Electricity | Heating oil | «No hot water until the afternoon».
LEER Library news | From May, the library will also open on Sundays, from 11 to 4. You can borrow ten books for three weeks. If you return them late, you pay 20p a day. Children don't pay.
? What's new? | It opens on Sundays | It closes in May | Books are free | «Will also open on Sundays».
? How long can you keep the books? | Three weeks | Ten days | A month | «For three weeks».
LEER A review | We stayed here for two nights. The room was small but very clean, and the staff were friendly. Breakfast was excellent. The only problem was the noise from the street, so ask for a room at the back.
? What did they like best? | The breakfast | The size of the room | The street | «Breakfast was excellent».
? What was the problem? | The noise | The staff | The dirt | «Noise from the street».
? What do they recommend? | A room at the back | Another hotel | A bigger room | «At the back»: en la parte de atrás.
OIR I'm sorry, Doctor Lewis can't see you on Tuesday. Is Thursday at quarter past three all right?
? When is the new appointment? | Thursday, 3.15 | Tuesday, 3.15 | Thursday, 3.45 | «Quarter past three»: las tres y cuarto.
OIR I used to go to work by car, but now I cycle. It's cheaper, and I feel much better.
? How does he go to work now? | By bike | By car | On foot | «I cycle»: voy en bici.
OIR The washing machine has stopped working. I called the shop, and they'll send someone on Friday.
? What will happen on Friday? | Someone will come | She'll buy a new one | She'll call the shop | «They'll send someone».
OIR Take one tablet twice a day, after meals. Don't drive if you feel sleepy.
? How often should you take the tablets? | Twice a day | Once a day | Three times a day | «Twice» es dos veces.
OIR We were going to have a picnic, but it rained, so we went to the museum instead.
? What did they do? | They visited a museum | They had a picnic | They stayed at home | «Instead»: en su lugar.
HABLAR What did you do last weekend? | ¿Qué hizo el fin de semana pasado? | On Saturday I went shopping, and on Sunday I had lunch with my parents.
HABLAR Describe your house or flat. | Describa su casa. | I live in a small flat with two bedrooms. It's on the third floor and it's very quiet.
HABLAR What are you going to do next summer? | ¿Qué va a hacer el próximo verano? | I'm going to visit Scotland with a friend, because I've never been there.
HABLAR You want to change an appointment. What do you say? | Quiere cambiar una cita. ¿Qué dice? | Hello, I have an appointment on Tuesday, but I can't come. Could I come on Thursday instead?
HABLAR Which do you prefer, the city or the country? Why? | ¿Prefiere la ciudad o el campo? ¿Por qué? | I prefer the city because there are more things to do, but the country is quieter.
ESCRIBIR Your washing machine is broken. Write to your landlord. | Escribe a tu casero: la lavadora está rota. | Dear Mr Hill, The washing machine in my flat is broken. It stopped working yesterday. Could you send someone to repair it, please? I'm at home every day after five. Regards, Ana García
ESCRIBIR Write to a friend about a trip you went on. | Cuenta a un amigo un viaje que hiciste. | Hi Tom! Last month I went to Dublin with my sister. The people were very friendly and we ate really well. It rained every day, but we had a great time! Love, Ana

== B1 | El examen oficial es el «B1 Preliminary» de Cambridge, antes llamado PET. Tiene cuatro partes: leer, escribir, escuchar y hablar.
@ B1 Preliminary: preparación y pruebas de ejemplo | https://www.cambridgeenglish.org/exams-and-tests/qualifications/preliminary/preparation/
LEER Working from home | More and more people work from home at least one day a week. Many say they get more done because nobody interrupts them. However, some miss their colleagues and find it hard to stop working in the evening. Experts suggest having a fixed timetable and a separate place to work.
? Why do many people get more done at home? | They aren't interrupted | They work longer hours | They earn more | «Nobody interrupts them».
? What do some people find difficult? | Finishing work on time | Using the computer | Getting up early | «Hard to stop working in the evening».
? What do experts advise? | Having regular hours | Working in the evening | Calling colleagues | «A fixed timetable»: un horario fijo.
LEER Letter from the council | Your parking permit expires on 30 June. If you wish to renew it, please apply online before 15 June. If you apply later, you may have to wait up to three weeks. During that time you will not be allowed to park in your street.
? What should you do before 15 June? | Apply for a new permit | Move your car | Pay a fine | «Renew it… apply online before 15 June».
? What happens if you apply late? | You may be without a permit for a while | You pay double | You lose your car | «Wait up to three weeks» sin poder aparcar.
LEER A letter to the newspaper | I was disappointed to read that the swimming pool may close. It's true that it costs money, but it's the only place where young people can go after school. If it closes, where will they go? I hope the council thinks again.
? What does the writer want? | The pool to stay open | A cheaper pool | A new school | «I hope the council thinks again»: que lo reconsidere.
? What does the writer admit? | The pool is expensive | The pool is dirty | Nobody goes there | «It's true that it costs money».
? Who would suffer most? | Young people | The council | Teachers | «The only place where young people can go».
OIR I'd love to help you move on Saturday, but I've already promised to look after my nephew. I could come on Sunday, though.
? When can she help? | On Sunday | On Saturday | Not at all | «I could come on Sunday, though».
OIR If I were you, I'd talk to your boss before looking for another job. Maybe she doesn't realise you're unhappy.
? What does he recommend? | Speaking to the boss | Leaving the job | Waiting a year | «I'd talk to your boss».
OIR The meeting has been moved from ten to half past eleven because the manager's flight was delayed.
? Why has the time changed? | The manager's plane was late | The room was busy | The manager is ill | «Flight was delayed»: vuelo con retraso.
OIR I'd been learning to drive for a year when I finally passed the test. I had failed it twice before.
? How many times did she take the test? | Three | Two | One | Suspendió dos veces y aprobó a la tercera.
OIR The film wasn't as good as the book. The actors were brilliant, but they changed the ending.
? What didn't he like? | The ending | The actors | The book | «They changed the ending»: cambiaron el final.
HABLAR Do you think children should have a mobile phone? Why? | ¿Deberían tener móvil los niños? | I don't think young children need one. On the other hand, it can be useful when they start going out alone.
HABLAR Tell me about a time when something went wrong. | Cuente una vez que algo salió mal. | Last year I missed my flight because I'd forgotten my passport. In the end I had to buy another ticket.
HABLAR What would you do if you won a lot of money? | ¿Qué haría si ganara mucho dinero? | If I won a lot of money, I'd buy a house for my parents and travel for a year.
HABLAR You bought something that doesn't work. Complain politely. | Compró algo que no funciona. Reclame con educación. | I bought this kettle here last week, and it's already stopped working. I'd like my money back, please.
HABLAR How has your life changed in the last five years? | ¿Cómo ha cambiado su vida en cinco años? | It's changed a lot. I used to live with my parents, but now I have my own flat and a better job.
ESCRIBIR A friend is thinking of moving abroad. Write and give advice. | Aconseja a un amigo que piensa irse al extranjero. | Hi Sam! That's exciting news. If I were you, I'd visit the city first and find out about rents. You should also learn some of the language before you go. It's not easy at first, but it's worth it. Love, Ana
ESCRIBIR The council wants to close the library. Write your opinion. | El ayuntamiento quiere cerrar la biblioteca. Opina. | I think closing the library is a bad idea. Many students go there because they don't have a quiet place at home. It also offers free activities for older people. That's why I hope the council finds another way to save money.

== B2 | El examen oficial es el «B2 First» de Cambridge, antes llamado First Certificate. Muchas universidades y empresas lo piden.
@ B2 First: preparación y pruebas de ejemplo | https://www.cambridgeenglish.org/exams-and-tests/qualifications/first/preparation/
LEER The four-day week | Several companies have tested a four-day week without reducing salaries. According to the organisers, productivity stayed the same or even improved, while stress levels fell. Critics point out, however, that the companies involved had volunteered and were therefore more likely to succeed. In sectors such as health care, where someone must always be present, the model would be far harder to introduce.
? What happened to salaries in the trials? | They stayed the same | They fell | They rose | «Without reducing salaries».
? Why do critics doubt the results? | The companies weren't a typical sample | Stress increased | The trial was too short | Eran voluntarias y tenían más posibilidades de éxito.
? Why would it be difficult in health care? | Staff are needed at all times | Salaries are too low | Nobody wants it | «Someone must always be present».
LEER An internal memo | Although we appreciate the efforts made by all departments, travel costs have once again exceeded the budget. With immediate effect, trips must be approved in advance, and online meetings should be considered first. Exceptions will only be made where a client explicitly requests a visit.
? What's the reason for the memo? | Too much was spent on travel | Clients have complained | Departments work too little | «Travel costs have exceeded the budget».
? When is a trip still possible? | When a client asks for it | When it's cheap | When it's urgent | «Where a client explicitly requests a visit».
LEER A column | We are constantly told to follow our passion. Yet for most people, passion is not something you find under a stone; it grows slowly, as you get better at something. Perhaps we should stop asking young people what they love and start asking what they are willing to work at.
? What does the writer criticise? | A common piece of advice | Lazy young people | Low salaries | El consejo de «sigue tu pasión».
? Where does passion come from, according to the text? | From improving at something | From luck | From childhood | «It grows slowly, as you get better at something».
? What should we ask young people? | What effort they'd accept | What they love | How much they want to earn | «What they are willing to work at».
OIR I wouldn't say the project was a failure, but we certainly underestimated how long it would take.
? What was the problem? | It took longer than expected | It cost too much | It failed completely | «Underestimated how long»: calculamos mal el tiempo.
OIR Had I known the museum was closed on Mondays, I'd have suggested meeting somewhere else.
? What does she mean? | She didn't know it was closed | She likes Mondays | She suggested another place | «Had I known» = si lo hubiera sabido.
OIR He's hardly ever on time, but whenever there's a crisis, he's the first person I'd call.
? What does she think of him? | He's reliable in a crisis | He's always punctual | She doesn't trust him | Llega tarde, pero es a quien llamaría.
OIR The council claims the new road will reduce traffic, but similar projects have tended to do the opposite.
? What does the speaker think about the road? | It may increase traffic | It will solve the problem | It's too expensive | «Tended to do the opposite»: lo contrario.
OIR I was about to turn the offer down when they agreed to let me work from home.
? What probably happened? | He accepted the job | He refused the job | He lost the job | Iba a rechazarla, pero cambiaron las condiciones.
HABLAR Should public transport be free? Give arguments for and against. | ¿Debería ser gratis el transporte público? Argumente. | It would certainly encourage people to leave their cars at home. Even so, someone has to pay for it, so I'd rather see lower prices and better services.
HABLAR Describe a decision you regret. | Describa una decisión de la que se arrepiente. | I regret not studying abroad when I had the chance. If I'd gone, I would have learnt the language much earlier.
HABLAR You disagree with a colleague in a meeting. Respond politely. | Discrepa de un colega. Responda con educación. | I see where you're coming from, but I'm not entirely convinced. Have we considered how much it would cost in the long run?
HABLAR How has technology affected the way we communicate? | ¿Cómo ha afectado la tecnología a la comunicación? | It's made it much easier to keep in touch, but I'd argue that our conversations have become shorter and more superficial.
HABLAR Negotiate: you want to work from home two days a week. | Negocie teletrabajar dos días a la semana. | I was wondering whether I could work from home two days a week. I'd be happy to try it for a month and then review it together.
ESCRIBIR Is social media doing more harm than good? Write a short opinion text. | ¿Hacen más daño que bien las redes? | Although social media helps us stay in touch, I believe its drawbacks are often underestimated. Many young people compare themselves with others, which can damage their confidence. Nevertheless, banning it would not solve the problem. What we need is better education about how to use it.
ESCRIBIR Write a formal email of complaint about a cancelled course. | Reclama por escrito por un curso cancelado. | Dear Sir or Madam, I am writing to complain about the course I booked for 12 May, which was cancelled at short notice. As I had already paid for my train ticket, I would be grateful if you could refund both the fee and my travel costs. I look forward to hearing from you. Yours faithfully, Ana García
`);

export const examOf = (level: Level): Exam => EXAMS.find((e) => e.level === level)!;
