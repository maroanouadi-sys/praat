import type { Info } from '../../data/types.ts';
import { latin, read } from './read.ts';

export const info: Info = {
  app: "Govori", name: "ruso", Name: "Ruso", lang: "ru-RU", base: "ru", voice: "voz rusa", hello: "Как дела?",
  key: "govori.progreso.v1", mark: "GOVORI1:",
  hints: { verb: "ir, делать, сделал…", word: "manzana, яблоко…", idiom: "elefante, кот…" },
  things: ["стоить", "казаться", "случаться", "зависеть", "нравиться"],
  numbers: { "0": "ноль", "1": "один", "2": "два", "3": "три", "4": "четыре", "5": "пять", "6": "шесть", "7": "семь", "8": "восемь", "9": "девять", "10": "десять", "11": "одиннадцать", "12": "двенадцать", "20": "двадцать", "30": "тридцать", "40": "сорок", "100": "сто" },
  tidy: (t) => t,
  read,
  latin: (t) => [latin(t), read(t)],
  can: {
    A0: ["Saludar, despedirte y presentarte", "Decir números, la hora y tu edad", "Pedir en un café y leer carteles", "Pedir que te repitan algo"],
    A1: ["Comprar y preguntar el camino", "Quedar con gente y decir la hora", "Hablar de tu trabajo, tu familia y tu rutina", "Moverte en tren, tranvía y autobús"],
    A2: ["Resolver médico, papeleo y llamadas", "Contar lo que hiciste, distinguiendo proceso y resultado", "Hablar de tus planes", "Explicar una avería o un problema"],
    B1: ["Dar tu opinión y justificarla", "Hablar de hipótesis y dar consejos", "Buscar piso, hacer una entrevista y reclamar", "Transmitir lo que dicen otros"],
    B2: ["Debatir, conceder y rebatir con matices", "Negociar, presentar y resolver conflictos", "Usar pasivas, gerundios y participios", "Escribir formal y hablar de temas de fondo"],
  },
  tutor: { variety: "ruso estándar", city: "Moscú", a2: "pasado con género, pareja de verbos", b2: "participios, gerundios, condicionales" },
  exam: "Son archivos PDF en ruso: se ven mejor en pantalla grande.",
};
