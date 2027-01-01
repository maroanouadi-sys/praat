import type { Info } from '../../data/types.ts';
import { read } from './read.ts';

export const info: Info = {
  app: "Mów", name: "polaco", Name: "Polaco", lang: "pl-PL", base: "pl", voice: "voz polaca", hello: "Jak się masz?",
  key: "mow.progreso.v1", mark: "MOW1:",
  hints: { verb: "ir, robić, zrobił…", word: "manzana, jabłko…", idiom: "circo, kot…" },
  things: ["kosztować", "wydawać się", "zdarzać się", "zależeć", "podobać się"],
  numbers: { "0": "zero", "1": "jeden", "2": "dwa", "3": "trzy", "4": "cztery", "5": "pięć", "6": "sześć", "7": "siedem", "8": "osiem", "9": "dziewięć", "10": "dziesięć", "11": "jedenaście", "12": "dwanaście", "20": "dwadzieścia", "30": "trzydzieści", "40": "czterdzieści", "100": "sto" },
  tidy: (t) => t,
  read,
  can: {
    A0: ["Saludar, despedirte y presentarte", "Decir números, la hora y tu edad", "Pedir en un café y leer carteles", "Pedir que te repitan algo"],
    A1: ["Comprar y preguntar el camino", "Quedar con gente y decir la hora", "Hablar de tu trabajo, tu familia y tu rutina", "Moverte en tren, tranvía y autobús"],
    A2: ["Resolver médico, papeleo y llamadas", "Contar lo que hiciste, distinguiendo proceso y resultado", "Hablar de tus planes", "Explicar una avería o un problema"],
    B1: ["Dar tu opinión y justificarla", "Hablar de hipótesis y dar consejos", "Buscar piso, hacer una entrevista y reclamar", "Transmitir lo que dicen otros"],
    B2: ["Debatir, conceder y rebatir con matices", "Negociar, presentar y resolver conflictos", "Usar pasivas, gerundios y participios", "Escribir formal y hablar de temas de fondo"],
  },
  tutor: { variety: "polaco estándar", city: "Varsovia", a2: "pasado con género, pareja de verbos", b2: "pasiva en -no y -to, gerundios, condicionales" },
  exam: "Son archivos PDF en polaco: se ven mejor en pantalla grande.",
};
