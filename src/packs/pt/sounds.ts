import { parseSounds } from '../../data/dsl.ts';

export const SOUNDS = parseSounds(`
nasal-ao|ão|El sonido más portugués|Di una «a» por la nariz y ciérrala en «u», sin llegar a pronunciar una n. No es «ao» ni «on».|não = no = nãu ; pão = pan = pãu ; estação = estación = shtasãu ; coração = corazón = curasãu
nasales|ã, em, im, om, um|Vocales por la nariz|La m y la n al final de sílaba no se dicen: solo hacen nasal la vocal. No juntes los labios.|bom = bueno = bõ ; bem = bien = bẽi ; sim = sí = sĩ ; manhã = mañana = mañã
s-final|s y z finales|Como pedir silencio|Al final de palabra o delante de consonante sorda, la s suena «sh» suave. Ese es el acento de Portugal.|três = tres = trésh ; costas = espalda = cóshtash ; dez = diez = désh ; português = portugués = purtuguésh
s-entre|s entre vocales y z|Una s que zumba|Entre vocales la s vibra como una abeja. «ss» y «ç» son la s española.|casa = casa = cáza ; mesa = mesa = méza ; caça = caza = cása ; passo = paso = pásu
cerradas|vocales sin acento|Se cierran o desaparecen|La o sin acento suena «u», la a se oscurece y la e casi no se oye. Por eso el portugués de Portugal parece tan rápido.|telefone = teléfono = telefón ; pessoa = persona = pesóa ; morar = vivir = murár ; tarde = tarde = tard
abiertas|é y ê, ó y ô|Abierta o cerrada|El acento agudo abre la vocal; el circunflejo la cierra. A veces cambia el significado: avó es abuela y avô, abuelo.|avó = abuela = avó ; avô = abuelo = avô ; é = es = é ; você = usted = vusé
ch-x|ch y x|Siempre «sh»|«Ch» nunca es nuestra ch. La x suele sonar igual, aunque entre vocales a veces es «ks», «s» o «z».|chave = llave = sháv ; peixe = pescado = péish ; chuva = lluvia = shúva ; exame = examen = izám
j-g|j y g suave|Como la «ll» porteña|Ante e o i, la g suena igual que la j: una «sh» con voz, como en el «yo» de Buenos Aires. Nunca es nuestra jota.|hoje = hoy = óyi ; gente = gente = yẽt ; janela = ventana = yanéla ; já = ya = yá
lh-nh|lh y nh|Ll y ñ|«Nh» es exactamente nuestra ñ. «Lh» es la ll clásica, la que no suena como y.|filho = hijo = fílyu ; trabalho = trabajo = trabályu ; vinho = vino = víñu ; amanhã = mañana = amañã
v-b|v y b|No son iguales|En portugués estándar la v se dice con los dientes sobre el labio inferior. En el norte de Portugal se confunden, como en español.|vaca = vaca = váca ; barco = barco = bárcu ; vinho = vino = víñu ; livro = libro = lívru
r|r y rr|Fuerte en la garganta|La r inicial y la rr suelen hacerse en la garganta, parecida a nuestra jota suave. Entre vocales, la r es la nuestra. La rr española también se entiende.|rua = calle = rúa ; carro = coche = cárru ; caro = caro = cáru ; rio = río = ríu
`);
