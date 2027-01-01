import type { LevelQuestion } from '../../data/types.ts';
import { placement as q } from '../../data/topic.ts';

export const PLACEMENT: LevelQuestion[] = [
  q('A0', "¿Qué significa «Do widzenia»?", "Adiós", ["Buenos días", "Por favor"], "Es la despedida formal."),
  q('A0', "«No entiendo»", "Nie rozumiem", ["Nie wiem", "Nie mam"], "«Rozumieć» es entender."),
  q('A0', "«Estoy en casa»", "Jestem w domu", ["Mam w domu", "Jestem dom"], "«Być» es ser y estar."),
  q('A0', "«Casa nueva»", "nowy dom", ["nowa dom", "nowe dom"], "«Dom» es masculino."),
  q('A1', "«Bebo agua»", "Piję wodę", ["Piję woda", "Piję wodą"], "Lo que bebes va en acusativo: -ę."),
  q('A1', "«No tengo tiempo»", "Nie mam czasu", ["Nie mam czas", "Nie jestem czas"], "Al negar, genitivo."),
  q('A1', "«Vivo en Varsovia»", "Mieszkam w Warszawie", ["Mieszkam w Warszawa", "Mieszkam do Warszawy"], "Lugar quieto: «w» + locativo."),
  q('A1', "Habla Ana: «Estuve en casa»", "Byłam w domu", ["Byłem w domu", "Było w domu"], "El pasado tiene género."),
  q('A2', "«Ayer compré pan» (ya está en casa)", "Wczoraj kupiłem chleb", ["Wczoraj kupowałem chleb", "Wczoraj kupię chleb"], "Hay resultado: «kupić»."),
  q('A2', "«Cinco años»", "pięć lat", ["pięć lata", "pięć rok"], "De cinco en adelante, genitivo plural."),
  q('A2', "«Nadie lo sabe»", "Nikt tego nie wie", ["Nikt to wie", "Nikt tego wie"], "La doble negación es obligatoria."),
  q('A2', "«Voy en tren»", "Jadę pociągiem", ["Jadę z pociągiem", "Idę pociąg"], "El medio va en instrumental, sin preposición."),
  q('B1', "«Quiero que vengas»", "Chcę, żebyś przyszedł", ["Chcę, że przyjdziesz", "Chcę ciebie przyjść"], "«Żeby» + persona + pasado."),
  q('B1', "«Si tuviera tiempo, iría»", "Gdybym miał czas, poszedłbym", ["Jeśli mam czas, poszedłbym", "Gdyby mam czas, pójdę"], "«Gdybym» y «-bym», con pasado."),
  q('B1', "«Más caro que»", "droższy niż", ["więcej drogi niż", "najdroższy że"], "El comparativo acaba en -szy."),
  q('B1', "«Ana quiere a su madre» (la suya)", "Anna kocha swoją mamę", ["Anna kocha jej mamę", "Anna kocha ją mamę"], "«Swój» es del propio sujeto."),
  q('B2', "«Se construyó un puente»", "Zbudowano most", ["Most zbudował się", "Budował most"], "La forma en -no no dice quién lo hizo."),
  q('B2', "«Saliendo de casa, vi a Ana»", "Wychodząc z domu, zobaczyłem Anę", ["Wychodzący z domu, zobaczyłem Anę", "Wychodził z domu, zobaczyłem Anę"], "Gerundio en -ąc."),
  q('B2', "«Dijo que vendría»", "Powiedział, że przyjdzie", ["Powiedział, że przyszedłby", "Powiedział, żeby przyjdzie"], "Se conserva el futuro."),
  q('B2', "«A pesar de la lluvia»", "mimo deszczu", ["chociaż deszcz", "mimo deszczem"], "«Mimo» + genitivo."),
];
