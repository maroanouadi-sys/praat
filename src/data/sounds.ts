export type Sound = {
  id: string;
  letters: string;
  name: string;
  how: string;
  words: { nl: string; es: string; pron: string }[];
};

const w = (nl: string, es: string, pron: string) => ({ nl, es, pron });

export const SOUNDS: Sound[] = [
  { id: 'g', letters: 'g · ch', name: 'La jota que ya tienes', how: 'Es como la j de «jamón». En el norte raspa más; en el sur y en Flandes es más suave. Con esto ya vas por delante de casi cualquier angloparlante.', words: [w('goed', 'bien', 'jut'), w('acht', 'ocho', 'ajt'), w('graag', 'con gusto', 'jráaj')] },
  { id: 'ui', letters: 'ui', name: 'El sonido estrella', how: 'Abre la boca como para una «a» y ciérrala hacia la «i», pero con los labios redondeados todo el rato.', words: [w('huis', 'casa', 'höis'), w('uit', 'fuera, de', 'öit'), w('buiten', 'fuera, al aire libre', 'böite')] },
  { id: 'uu', letters: 'uu', name: 'La i disfrazada de u', how: 'Di una «i» larga y, sin mover la lengua, pon labios de «u». En sílaba abierta se escribe con una sola u: «buren».', words: [w('duur', 'caro', 'düür'), w('muur', 'pared', 'müür'), w('nu', 'ahora', 'nü')] },
  { id: 'eu', letters: 'eu', name: 'La e redonda', how: 'Di una «e» larga y, sin mover la lengua, pon labios de «o». Nunca se lee «e-u».', words: [w('leuk', 'majo, divertido', 'löök'), w('deur', 'puerta', 'döör'), w('neus', 'nariz', 'nöös')] },
  { id: 'ij', letters: 'ij · ei', name: 'Dos letras, un sonido', how: 'Parecido a «ei» en «reina», con la e más abierta, tirando a «a». Las dos grafías suenan igual.', words: [w('tijd', 'tiempo', 'teit'), w('klein', 'pequeño', 'klein'), w('vrij', 'libre', 'frei')] },
  { id: 'aa', letters: 'a · aa', name: 'Corta o larga: cambia la palabra', how: 'La vocal doble dura casi el doble y suena más abierta. «Man» es hombre; «maan», luna.', words: [w('man', 'hombre', 'man'), w('maan', 'luna', 'máan'), w('bom', 'bomba', 'bom'), w('boom', 'árbol', 'bóom')] },
  { id: 'sch', letters: 'sch', name: 'Una s y una jota', how: 'Pronuncia la s y enseguida la j: «s-j». Y no pongas una e delante.', words: [w('school', 'colegio', 'sjóol'), w('schoen', 'zapato', 'sjun'), w('schip', 'barco', 'sjip')] },
  { id: 'z', letters: 'z · v', name: 'Las que zumban', how: 'La z es una s con vibración en la garganta, como una abeja. La v está entre la f y la v inglesa; muchos la dicen casi f.', words: [w('zon', 'sol', 'zon'), w('zee', 'mar', 'zée'), w('vis', 'pescado', 'fis')] },
  { id: 'e', letters: 'e', name: 'La e que casi no está', how: 'En sílabas sin acento la e es muy floja, como un «eh» cansado. Al final de palabra, -en suele sonar solo como esa e.', words: [w('de', 'el, la', 'de'), w('lopen', 'caminar', 'lóope'), w('water', 'agua', 'váater')] },
];
