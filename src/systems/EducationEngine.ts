import { AcademyId, DifficultyLevel } from '../types/world';

export interface KuBridgeStage {
  id: number;
  difficulty: DifficultyLevel;
  title: string;
  prompt: string;
  conceptTag: string;
  targetSpanMeters: number;
  operationHint: string;
  requiredPieces: number;
  availablePieces: { id: string; length: number; label: string; material: string }[];
  explanationSuccess: string;
  studyTakeaway: string;
}

export interface DoinuNoteDef {
  id: string;
  label: string;
  euskeraLabel: string;
  freq: number;
  isSharp?: boolean;
  keyHint?: string;
}

export interface DoinuSequenceStage {
  id: number;
  difficulty: DifficultyLevel;
  title: string;
  conceptTag: string;
  hint: string;
  sequence: string[];
  studyTakeaway: string;
}

export interface BiraSentenceStage {
  id: number;
  difficulty: DifficultyLevel;
  spanishMeaning: string;
  conceptTag: string;
  grammarTip: string;
  correctOrder: string[];
  scrambled: string[];
  glossary: Record<string, string>;
}

export interface ZientziaEnergyStage {
  id: number;
  difficulty: DifficultyLevel;
  title: string;
  weatherLabel: string;
  weatherDescription: string;
  targetKw: number;
  maxBudgetUnits: number;
  windOutputPerUnit: number;
  solarOutputPerUnit: number;
  hydroOutputPerUnit: number;
  hint: string;
  scientificExplanation: string;
  gridBalanceLesson: string;
  realWorldFact: string;
  explanationSuccess: string;
  studyTakeaway: string;
}

export interface RenewableEnergyGuide {
  id: 'wind' | 'solar' | 'hydro';
  title: string;
  subtitle: string;
  howItWorks: string;
  whenBest: string;
  analogy: string;
}

export const RENEWABLE_ENERGY_GUIDES: RenewableEnergyGuide[] = [
  {
    id: 'wind',
    title: 'Energía Eólica (Viento)',
    subtitle: 'Aire en movimiento → Electricidad',
    howItWorks:
      'El viento empuja las palas gigantes del aerogenerador y las hace girar. Ese giro mueve una dinamo interior con imanes y bobinas que genera electricidad limpia.',
    whenBest: 'Rinde al máximo en días ventosos y en montes altos; si el aire está en calma produce menos.',
    analogy: 'Funciona como la dinamo de una bicicleta que enciende la luz cuando pedaleas, pero impulsada por el viento.',
  },
  {
    id: 'solar',
    title: 'Energía Solar (Luz del Sol)',
    subtitle: 'Rayos de luz → Electricidad',
    howItWorks:
      'Los paneles solares tienen células fotovoltaicas de silicio. Cuando la luz del sol choca contra ellas, libera electrones que forman una corriente eléctrica al instante.',
    whenBest: 'Alcanza su máximo en mañanas y mediodías despejados; con nubes baja mucho y de noche es 0 kW.',
    analogy: 'Es como las hojas de un árbol haciendo la fotosíntesis: capturan la luz del sol para transformarla en energía útil.',
  },
  {
    id: 'hydro',
    title: 'Energía Hidráulica (Agua del Río)',
    subtitle: 'Corriente del río → Electricidad',
    howItWorks:
      'La fuerza del agua que baja por el río empuja las paletas de una turbina o noria (errota). Al girar de forma continua, acciona un generador eléctrico sin gastar el agua.',
    whenBest: 'Funciona tanto de día como de noche, y produce todavía más potencia cuando llueve y el río lleva más caudal.',
    analogy: 'Es la evolución moderna de los antiguos molinos de agua vascos (errotak), ahora produciendo luz en lugar de moler grano.',
  },
];

export const KU_BRIDGE_STAGES: KuBridgeStage[] = [
  // BÁSICO (8–10 años)
  {
    id: 1,
    difficulty: 'basico',
    title: 'Tramo 1 · Suma de vigas',
    conceptTag: 'Suma mental exacta',
    prompt: 'Cubre un vano de exactamente 14 metros combinando 2 vigas de madera laminada.',
    targetSpanMeters: 14,
    operationHint: 'Prueba: 6 + 8 = 14. Descompón 14 en dos longitudes disponibles.',
    requiredPieces: 2,
    availablePieces: [
      { id: 'p5', length: 5, label: '5 m', material: 'Roble' },
      { id: 'p6', length: 6, label: '6 m', material: 'Haya' },
      { id: 'p8', length: 8, label: '8 m', material: 'Roble' },
      { id: 'p10', length: 10, label: '10 m', material: 'Acero' },
    ],
    explanationSuccess: '¡Exacto! 6 m + 8 m = 14 m. El primer tramo queda firmemente apoyado.',
    studyTakeaway: 'Descomponer un número en parejas que sumen el objetivo acelera el cálculo mental.',
  },
  {
    id: 2,
    difficulty: 'basico',
    title: 'Tramo 2 · Multiplicación estructural',
    conceptTag: 'Multiplicación y simetría',
    prompt: 'El arco central mide 24 metros. Coloca 3 paneles estructurales cuya suma alcance 24 m.',
    targetSpanMeters: 24,
    operationHint: '¿Qué número multiplicado por 3 da 24? (24 ÷ 3 = 8).',
    requiredPieces: 3,
    availablePieces: [
      { id: 'q4', length: 4, label: '4 m', material: 'Cristal' },
      { id: 'q8a', length: 8, label: '8 m', material: 'Viga Azul' },
      { id: 'q8b', length: 8, label: '8 m', material: 'Viga Azul' },
      { id: 'q8c', length: 8, label: '8 m', material: 'Viga Azul' },
      { id: 'q10', length: 10, label: '10 m', material: 'Acero' },
    ],
    explanationSuccess: '¡Magnífico! 3 × 8 m = 24 m. Los tramos iguales reparten el peso por igual.',
    studyTakeaway: 'Multiplicar es sumar el mismo valor varias veces: 8 + 8 + 8 = 3 × 8 = 24.',
  },
  {
    id: 3,
    difficulty: 'basico',
    title: 'Tramo 3 · Precisión final',
    conceptTag: 'Suma y resta combinada',
    prompt: 'Faltan 18 metros exactos para cerrar el puente. Selecciona 3 piezas que sumen 18 m.',
    targetSpanMeters: 18,
    operationHint: 'Si colocas 8 m, te quedan 18 − 8 = 10 m por repartir en 2 piezas (por ejemplo 3 + 7).',
    requiredPieces: 3,
    availablePieces: [
      { id: 'r3', length: 3, label: '3 m', material: 'Tirante' },
      { id: 'r5', length: 5, label: '5 m', material: 'Roble' },
      { id: 'r7', length: 7, label: '7 m', material: 'Viga Azul' },
      { id: 'r8', length: 8, label: '8 m', material: 'Acero' },
      { id: 'r9', length: 9, label: '9 m', material: 'Roble' },
    ],
    explanationSuccess: '¡Puente completado! Has logrado 18 metros exactos con cálculo limpio.',
    studyTakeaway: 'Restar una pieza elegida al total te dice al instante cuánto te falta.',
  },
  // AVANZADO (11–13 años)
  {
    id: 4,
    difficulty: 'avanzado',
    title: 'Reto 1 · Medias longitudes (Decimales)',
    conceptTag: 'Números decimales',
    prompt: 'Este viaducto exige 12.5 metros exactos usando 3 vigas de precisión decimal.',
    targetSpanMeters: 12.5,
    operationHint: 'Recuerda que 0.5 + 0.5 = 1 entero. Si necesitas acabar en .5, usa una cantidad impar de piezas con .5.',
    requiredPieces: 3,
    availablePieces: [
      { id: 'd25', length: 2.5, label: '2.5 m', material: 'Titanio' },
      { id: 'd35', length: 3.5, label: '3.5 m', material: 'Viga Azul' },
      { id: 'd40', length: 4.0, label: '4.0 m', material: 'Roble' },
      { id: 'd50', length: 5.0, label: '5.0 m', material: 'Acero' },
      { id: 'd65', length: 6.5, label: '6.5 m', material: 'Cristal' },
    ],
    explanationSuccess: '¡Precisión milimétrica! Has sumado decimales exactos para llegar a 12.5 m.',
    studyTakeaway: 'Al sumar decimales, alinea la parte entera y los décimos: 2.5 + 3.5 + 6.5 = 12.5.',
  },
  {
    id: 5,
    difficulty: 'avanzado',
    title: 'Reto 2 · Perímetro de la plataforma',
    conceptTag: 'Cálculo de perímetro',
    prompt: 'Debes formar el borde de un tramo de 36 metros usando exactamente 4 vigas.',
    targetSpanMeters: 36,
    operationHint: 'Piensa en parejas de vigas iguales (como un rectángulo: 2 lados largos + 2 cortos, o 4 × 9).',
    requiredPieces: 4,
    availablePieces: [
      { id: 'a6', length: 6, label: '6 m', material: 'Roble' },
      { id: 'a7', length: 7, label: '7 m', material: 'Haya' },
      { id: 'a9a', length: 9, label: '9 m', material: 'Viga Azul' },
      { id: 'a9b', length: 9, label: '9 m', material: 'Viga Azul' },
      { id: 'a11', length: 11, label: '11 m', material: 'Acero' },
      { id: 'a12', length: 12, label: '12 m', material: 'Titanio' },
    ],
    explanationSuccess: '¡Excelente! Has completado exactamente los 36 metros del perímetro estructural.',
    studyTakeaway: 'El perímetro es la suma de todos los lados que rodean una figura o estructura.',
  },
  {
    id: 6,
    difficulty: 'avanzado',
    title: 'Reto 3 · Ecuación del arco maestro',
    conceptTag: 'Incógnita y suma avanzada',
    prompt: 'El arco soporta 27.5 metros con 3 módulos. Encuentra la combinación exacta.',
    targetSpanMeters: 27.5,
    operationHint: 'Si eliges 12.5 m, solo te faltan 15 m repartidos en 2 vigas enteras.',
    requiredPieces: 3,
    availablePieces: [
      { id: 'm6', length: 6, label: '6 m', material: 'Roble' },
      { id: 'm75', length: 7.5, label: '7.5 m', material: 'Cristal' },
      { id: 'm9', length: 9, label: '9 m', material: 'Viga Azul' },
      { id: 'm11', length: 11, label: '11 m', material: 'Acero' },
      { id: 'm125', length: 12.5, label: '12.5 m', material: 'Titanio' },
    ],
    explanationSuccess: '¡Ingeniería de maestro! 12.5 + 9 + 6 = 27.5 m exactos.',
    studyTakeaway: 'Resolver una incógnita (27.5 − 12.5 = 15) convierte un problema complejo en dos pasos sencillos.',
  },
];

export const DOINU_PIANO_NOTES: DoinuNoteDef[] = [
  { id: 'C4', label: 'Do', euskeraLabel: 'Do', freq: 261.63, keyHint: 'A' },
  { id: 'C#4', label: 'Do#', euskeraLabel: 'Do#', freq: 277.18, isSharp: true, keyHint: 'W' },
  { id: 'D4', label: 'Re', euskeraLabel: 'Re', freq: 293.66, keyHint: 'S' },
  { id: 'D#4', label: 'Re#', euskeraLabel: 'Re#', freq: 311.13, isSharp: true, keyHint: 'E' },
  { id: 'E4', label: 'Mi', euskeraLabel: 'Mi', freq: 329.63, keyHint: 'D' },
  { id: 'F4', label: 'Fa', euskeraLabel: 'Fa', freq: 349.23, keyHint: 'F' },
  { id: 'F#4', label: 'Fa#', euskeraLabel: 'Fa#', freq: 369.99, isSharp: true, keyHint: 'T' },
  { id: 'G4', label: 'Sol', euskeraLabel: 'Sol', freq: 392.0, keyHint: 'G' },
  { id: 'G#4', label: 'Sol#', euskeraLabel: 'Sol#', freq: 415.3, isSharp: true, keyHint: 'Y' },
  { id: 'A4', label: 'La', euskeraLabel: 'La', freq: 440.0, keyHint: 'H' },
  { id: 'A#4', label: 'La#', euskeraLabel: 'La#', freq: 466.16, isSharp: true, keyHint: 'U' },
  { id: 'B4', label: 'Si', euskeraLabel: 'Si', freq: 493.88, keyHint: 'J' },
  { id: 'C5', label: 'Do5', euskeraLabel: 'Do5', freq: 523.25, keyHint: 'K' },
];

export const DOINU_SEQUENCE_STAGES: DoinuSequenceStage[] = [
  {
    id: 1,
    difficulty: 'basico',
    title: 'Motivo 1 · Tríada de Do Mayor',
    conceptTag: 'Acorde mayor',
    hint: 'Salta una tecla blanca cada vez: Do · Mi · Sol.',
    sequence: ['C4', 'E4', 'G4'],
    studyTakeaway: 'Un acorde mayor suena alegre porque combina la 1.ª, 3.ª y 5.ª nota de la escala.',
  },
  {
    id: 2,
    difficulty: 'basico',
    title: 'Motivo 2 · Brisa del Valle',
    conceptTag: 'Movimiento ascendente y regreso',
    hint: 'Empieza en Re, sube con Fa y La, y descansa en Sol.',
    sequence: ['D4', 'F4', 'A4', 'G4'],
    studyTakeaway: 'Las melodías suelen subir para crear tensión y bajar un grado para dar sensación de calma.',
  },
  {
    id: 3,
    difficulty: 'basico',
    title: 'Motivo 3 · Eco de Doinu',
    conceptTag: 'Escala pentatónica',
    hint: 'Cinco notas luminosas que culminan en el Do agudo (Do5).',
    sequence: ['C4', 'E4', 'G4', 'A4', 'C5'],
    studyTakeaway: 'La escala pentatónica (5 notas) se usa en músicas tradicionales de todo el mundo porque siempre suena armónica.',
  },
  {
    id: 4,
    difficulty: 'avanzado',
    title: 'Reto 1 · Danza de Zortziko',
    conceptTag: 'Intervalos con salto',
    hint: 'Observa el salto entre Sol y Do5, y la bajada escalonada.',
    sequence: ['G4', 'A4', 'C5', 'B4', 'G4'],
    studyTakeaway: 'Combinar saltos amplios con pasos vecinos (Do5 → Si) da carácter expresivo a las melodías vascas.',
  },
  {
    id: 5,
    difficulty: 'avanzado',
    title: 'Reto 2 · Armonía con Sostenido',
    conceptTag: 'Alteraciones (Fa#)',
    hint: 'Incluye la tecla negra Fa# para darle brillo de Sol Mayor.',
    sequence: ['D4', 'F#4', 'A4', 'G4', 'B4', 'C5'],
    studyTakeaway: 'El sostenido (#) sube una nota medio tono, permitiendo construir escalas como Sol Mayor o Re Mayor.',
  },
];

export const BIRA_SENTENCE_STAGES: BiraSentenceStage[] = [
  // BÁSICO
  {
    id: 1,
    difficulty: 'basico',
    spanishMeaning: 'Hola, yo estoy en IkasiGune.',
    conceptTag: 'Orden del verbo al final',
    grammarTip: 'En euskera el verbo ("nago") suele colocarse al final de la oración.',
    correctOrder: ['Kaixo,', 'ni', 'IkasiGunen', 'nago.'],
    scrambled: ['nago.', 'IkasiGunen', 'Kaixo,', 'ni'],
    glossary: {
      'Kaixo,': 'Hola',
      ni: 'yo',
      IkasiGunen: 'en IkasiGune (-n = en)',
      'nago.': 'estoy (verbo egon)',
    },
  },
  {
    id: 2,
    difficulty: 'basico',
    spanishMeaning: 'Kimu es mi amigo verde.',
    conceptTag: 'Adjetivo detrás del nombre',
    grammarTip: 'El adjetivo ("berdea") va detrás de "lagun" (amigo), y "da" cierra la frase.',
    correctOrder: ['Kimu', 'nire', 'lagun', 'berdea', 'da.'],
    scrambled: ['berdea', 'Kimu', 'da.', 'lagun', 'nire'],
    glossary: {
      Kimu: 'Kimu',
      nire: 'mi / mío',
      lagun: 'amigo / amiga',
      berdea: 'el/la verde',
      'da.': 'es (verbo izan)',
    },
  },
  {
    id: 3,
    difficulty: 'basico',
    spanishMeaning: 'Nosotros aprendemos música en Doinu.',
    conceptTag: 'Estructura SOV (Sujeto + Lugar + Objeto + Verbo)',
    grammarTip: 'Empieza por "Guk" (nosotros), sigue el lugar ("Doinun"), el objeto ("musika") y al final el verbo.',
    correctOrder: ['Guk', 'Doinun', 'musika', 'ikasten dugu.'],
    scrambled: ['musika', 'ikasten dugu.', 'Guk', 'Doinun'],
    glossary: {
      Guk: 'nosotros/as (con verbo transitivo)',
      Doinun: 'en Doinu',
      musika: 'música',
      'ikasten dugu.': 'aprendemos',
    },
  },
  {
    id: 4,
    difficulty: 'basico',
    spanishMeaning: '¡Me gustan las montañas verdes!',
    conceptTag: 'Expresar gustos (gustatu)',
    grammarTip: '"Mendi berdeak" (las montañas verdes) precede a "gustatzen zaizkit".',
    correctOrder: ['Mendi', 'berdeak', 'gustatzen', 'zaizkit!'],
    scrambled: ['gustatzen', 'zaizkit!', 'berdeak', 'Mendi'],
    glossary: {
      Mendi: 'montaña / monte',
      berdeak: 'verdes (plural -ak)',
      gustatzen: 'gustando',
      'zaizkit!': 'me (en plural)',
    },
  },
  // AVANZADO
  {
    id: 5,
    difficulty: 'avanzado',
    spanishMeaning: 'Hoy construyo un puente en la academia Ku.',
    conceptTag: 'Tiempo + Lugar + Objeto + Verbo',
    grammarTip: '"Gaur" (hoy) abre la frase; "eraikitzen dut" (construyo) la cierra.',
    correctOrder: ['Gaur', 'Ku akademian', 'zubi bat', 'eraikitzen dut.'],
    scrambled: ['zubi bat', 'eraikitzen dut.', 'Gaur', 'Ku akademian'],
    glossary: {
      Gaur: 'hoy',
      'Ku akademian': 'en la academia Ku',
      'zubi bat': 'un puente',
      'eraikitzen dut.': 'construyo',
    },
  },
  {
    id: 6,
    difficulty: 'avanzado',
    spanishMeaning: 'El viento y el sol producen energía limpia.',
    conceptTag: 'Sujeto compuesto + Ergativo (-k)',
    grammarTip: '"Haizeak eta eguzkiak" (el viento y el sol) realizan la acción de producir ("sortzen dute").',
    correctOrder: ['Haizeak', 'eta eguzkiak', 'energia garbia', 'sortzen dute.'],
    scrambled: ['energia garbia', 'Haizeak', 'sortzen dute.', 'eta eguzkiak'],
    glossary: {
      Haizeak: 'el viento (sujeto agente)',
      'eta eguzkiak': 'y el sol',
      'energia garbia': 'energía limpia',
      'sortzen dute.': 'producen',
    },
  },
  {
    id: 7,
    difficulty: 'avanzado',
    spanishMeaning: 'Mañana iremos juntos al estadio Arena.',
    conceptTag: 'Futuro (-ko) y destino (-ra)',
    grammarTip: 'La terminación "-ra" indica dirección ("Arenara" = al Arena), y "joango gara" es futuro.',
    correctOrder: ['Bihar', 'elkarrekin', 'Arenara', 'joango gara.'],
    scrambled: ['joango gara.', 'Bihar', 'Arenara', 'elkarrekin'],
    glossary: {
      Bihar: 'mañana',
      elkarrekin: 'juntos / juntas',
      Arenara: 'al Arena (-ra = hacia)',
      'joango gara.': 'iremos',
    },
  },
];

export const ZIENTZIA_ENERGY_STAGES: ZientziaEnergyStage[] = [
  {
    id: 1,
    difficulty: 'basico',
    title: 'Misión 1 · Mañana Soleada',
    weatherLabel: 'Sol radiante · Brisa suave',
    weatherDescription: 'Los paneles solares rinden al máximo (20 kW cada uno) y los molinos dan 10 kW.',
    targetKw: 100,
    maxBudgetUnits: 6,
    windOutputPerUnit: 10,
    solarOutputPerUnit: 20,
    hydroOutputPerUnit: 15,
    hint: 'Con 4 paneles solares ya obtienes 80 kW; añade 2 molinos o busca otra combinación exacta de 100 kW.',
    scientificExplanation:
      'Al no haber nubes, los rayos del sol llegan directos a las placas fotovoltaicas y cada panel rinde 20 kW. Como la brisa es suave, los aerogeneradores giran despacio (10 kW), mientras el río mantiene su corriente constante (15 kW).',
    gridBalanceLesson:
      'En una red eléctrica real la energía producida debe igualar a la que consumen las escuelas y casas: si falta potencia hay apagón y si sobra demasiada la red se sobrecarga.',
    realWorldFact:
      'Un kilovatio (1 kW) equivale a 1.000 vatios: con los 100 kW de esta misión podrías mantener encendidas unas 10.000 bombillas LED de bajo consumo a la vez.',
    explanationSuccess: '¡Red equilibrada! Has generado 100 kW limpios aprovechando el sol de la mañana.',
    studyTakeaway: 'La energía solar fotovoltaica transforma la luz del sol en electricidad sin emitir humo ni CO₂.',
  },
  {
    id: 2,
    difficulty: 'basico',
    title: 'Misión 2 · Viento del Cantábrico',
    weatherLabel: 'Cielo nublado · Viento fuerte',
    weatherDescription: 'El viento mueve los aerogeneradores a 25 kW cada uno, mientras el sol solo aporta 5 kW.',
    targetKw: 115,
    maxBudgetUnits: 6,
    windOutputPerUnit: 25,
    solarOutputPerUnit: 5,
    hydroOutputPerUnit: 20,
    hint: 'Usa principalmente molinos eólicos (25 kW) y turbina del río (20 kW): por ejemplo 3×25 + 2×20 = 115.',
    scientificExplanation:
      'Las nubes grises bloquean gran parte de la radiación solar, por eso cada panel baja a 5 kW. En cambio, las rachas de viento del mar Cantábrico aceleran las palas eólicas hasta 25 kW por módulo y las lluvias recientes refuerzan el río (20 kW).',
    gridBalanceLesson:
      'Ninguna energía renovable depende siempre del mismo clima: combinar viento y agua en días nublados se llama "mix energético" y mantiene la ciudad siempre con luz.',
    realWorldFact:
      'En los parques eólicos modernos, las palas cambian su ángulo automáticamente para aprovechar el viento fuerte sin dañarse.',
    explanationSuccess: '¡Perfecto! 3 aerogeneradores y 2 turbinas hidráulicas suministran los 115 kW necesarios.',
    studyTakeaway: 'Combinar varias energías renovables garantiza electricidad incluso cuando hay nubes.',
  },
  {
    id: 3,
    difficulty: 'avanzado',
    title: 'Misión 3 · Noche de Lluvia en el Valle',
    weatherLabel: 'Lluvia intensa · Sin sol',
    weatherDescription: 'El río baja con mucha fuerza (30 kW por turbina) y el viento aporta 15 kW, pero los paneles solares producen 0 kW.',
    targetKw: 135,
    maxBudgetUnits: 6,
    windOutputPerUnit: 15,
    solarOutputPerUnit: 0,
    hydroOutputPerUnit: 30,
    hint: 'No gastes recursos en solar de noche (0 kW). Prueba 3 turbinas hidráulicas (90 kW) + 3 molinos (45 kW).',
    scientificExplanation:
      'De noche no hay luz solar que active las células fotovoltaicas, así que cada panel produce 0 kW. Sin embargo, la lluvia aumenta el caudal y la velocidad del río del valle, haciendo que cada turbina hidráulica genere 30 kW continuos.',
    gridBalanceLesson:
      'Como solo dispones de 6 módulos en total, debes invertir cada unidad en las fuentes que realmente producen energía en ese momento y no desperdiciar módulos en 0 kW.',
    realWorldFact:
      'El agua del río que mueve una central hidráulica no se consume ni se ensucia: sigue su curso natural hacia el valle y el mar.',
    explanationSuccess: '¡Brillante ingeniería sostenible! 90 kW hidráulicos + 45 kW eólicos = 135 kW limpios.',
    studyTakeaway: 'La energía hidráulica aprovecha la corriente del río durante el día y la noche de forma constante.',
  },
];

export const EDUCATION_REWARDS: Record<
  AcademyId,
  { badgeId: string; trophyId: string; title: string; points: number }
> = {
  ku: {
    badgeId: 'ku_architect',
    trophyId: 'trofeo_ku',
    title: 'Puente Matemático de Ku',
    points: 150,
  },
  doinu: {
    badgeId: 'doinu_musician',
    trophyId: 'trofeo_doinu',
    title: 'Estudio Musical de Doinu',
    points: 150,
  },
  bira: {
    badgeId: 'bira_speaker',
    trophyId: 'trofeo_bira',
    title: 'Taller de Euskera de Bira',
    points: 150,
  },
  zientzia: {
    badgeId: 'zientzia_innovator',
    trophyId: 'trofeo_zientzia',
    title: 'Laboratorio de Energía Limpia',
    points: 160,
  },
  natura: {
    badgeId: 'natura_guardian',
    trophyId: 'trofeo_natura',
    title: 'Guardián de la Biosfera',
    points: 160,
  },
};

export class EducationEngine {
  static validateKuStage(stage: KuBridgeStage, selectedIds: string[]): {
    valid: boolean;
    sum: number;
    feedback: string;
  } {
    const pieces = selectedIds
      .map((id) => stage.availablePieces.find((p) => p.id === id))
      .filter((p): p is NonNullable<typeof p> => Boolean(p));

    const sum = Number(pieces.reduce((acc, p) => acc + p.length, 0).toFixed(2));

    if (pieces.length !== stage.requiredPieces) {
      return {
        valid: false,
        sum,
        feedback: `Necesitas colocar exactamente ${stage.requiredPieces} piezas (llevas ${pieces.length}).`,
      };
    }

    if (sum < stage.targetSpanMeters) {
      const diff = Number((stage.targetSpanMeters - sum).toFixed(2));
      return {
        valid: false,
        sum,
        feedback: `Tu puente mide ${sum} m y faltan ${diff} m para llegar a ${stage.targetSpanMeters} m.`,
      };
    }

    if (sum > stage.targetSpanMeters) {
      const diff = Number((sum - stage.targetSpanMeters).toFixed(2));
      return {
        valid: false,
        sum,
        feedback: `Tu puente mide ${sum} m: sobran ${diff} m. Cambia una pieza por otra más corta.`,
      };
    }

    return {
      valid: true,
      sum,
      feedback: stage.explanationSuccess,
    };
  }

  static validateBiraStage(stage: BiraSentenceStage, builtWords: string[]): {
    valid: boolean;
    feedback: string;
  } {
    if (builtWords.length !== stage.correctOrder.length) {
      return {
        valid: false,
        feedback: 'Coloca todas las palabras antes de comprobar la frase.',
      };
    }
    const matches = stage.correctOrder.every((word, idx) => builtWords[idx] === word);
    if (matches) {
      return {
        valid: true,
        feedback: `¡Oso ondo! "${stage.correctOrder.join(' ')}" está perfectamente construida.`,
      };
    }
    return {
      valid: false,
      feedback: `Casi lo tienes. Pista: ${stage.grammarTip}`,
    };
  }

  static validateZientziaStage(
    stage: ZientziaEnergyStage,
    windUnits: number,
    solarUnits: number,
    hydroUnits: number
  ): {
    valid: boolean;
    totalKw: number;
    usedUnits: number;
    feedback: string;
  } {
    const usedUnits = windUnits + solarUnits + hydroUnits;
    const totalKw =
      windUnits * stage.windOutputPerUnit +
      solarUnits * stage.solarOutputPerUnit +
      hydroUnits * stage.hydroOutputPerUnit;

    if (usedUnits > stage.maxBudgetUnits) {
      return {
        valid: false,
        totalKw,
        usedUnits,
        feedback: `Has usado ${usedUnits} módulos y el máximo disponible es ${stage.maxBudgetUnits}.`,
      };
    }

    if (totalKw < stage.targetKw) {
      return {
        valid: false,
        totalKw,
        usedUnits,
        feedback: `Faltan ${stage.targetKw - totalKw} kW para alimentar las academias. ${stage.hint}`,
      };
    }

    if (totalKw > stage.targetKw) {
      return {
        valid: false,
        totalKw,
        usedUnits,
        feedback: `Sobran ${totalKw - stage.targetKw} kW en la red (riesgo de sobrecarga). Ajusta algún módulo.`,
      };
    }

    return {
      valid: true,
      totalKw,
      usedUnits,
      feedback: stage.explanationSuccess,
    };
  }

  static sampleDailyBlitz(count = 5): DailyBlitzQuestion[] {
    const pool = [...DAILY_BLITZ_POOL];
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    return pool.slice(0, Math.min(count, pool.length));
  }
}

export interface DailyBlitzQuestion {
  id: string;
  subject: 'Matemáticas' | 'Música' | 'Euskera' | 'Ciencias' | 'Naturaleza';
  accentColor: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const DAILY_BLITZ_POOL: DailyBlitzQuestion[] = [
  {
    id: 'q_math_1',
    subject: 'Matemáticas',
    accentColor: '#2b82d9',
    question: 'Un puente tiene 4 tramos iguales de 7 metros cada uno. ¿Cuál es su longitud total?',
    options: ['24 metros', '28 metros', '32 metros', '21 metros'],
    correctIndex: 1,
    explanation: '4 × 7 = 28 metros en total.',
  },
  {
    id: 'q_math_2',
    subject: 'Matemáticas',
    accentColor: '#2b82d9',
    question: '¿Cuánto mide el perímetro de un jardín cuadrado cuyos lados miden 6.5 metros?',
    options: ['24 metros', '26 metros', '25.5 metros', '13 metros'],
    correctIndex: 1,
    explanation: 'Un cuadrado tiene 4 lados iguales: 4 × 6.5 = 26 metros.',
  },
  {
    id: 'q_math_3',
    subject: 'Matemáticas',
    accentColor: '#2b82d9',
    question: 'Si tienes 45 estrellas y las repartes en partes iguales entre 5 cajas, ¿cuántas van en cada caja?',
    options: ['8 estrellas', '9 estrellas', '10 estrellas', '7 estrellas'],
    correctIndex: 1,
    explanation: '45 ÷ 5 = 9 estrellas por caja.',
  },
  {
    id: 'q_music_1',
    subject: 'Música',
    accentColor: '#d97b2b',
    question: '¿Qué tres notas forman el acorde alegre de Do Mayor?',
    options: ['Do · Re · Mi', 'Do · Mi · Sol', 'Re · Fa · La', 'Mi · Sol · Si'],
    correctIndex: 1,
    explanation: 'El acorde de Do Mayor combina la 1.ª (Do), 3.ª (Mi) y 5.ª (Sol) nota.',
  },
  {
    id: 'q_music_2',
    subject: 'Música',
    accentColor: '#d97b2b',
    question: '¿Qué instrumento tradicional vasco se toca golpeando tablones de madera con palos?',
    options: ['Txalaparta', 'Violonchelo', 'Clarinete', 'Arpa celta'],
    correctIndex: 0,
    explanation: 'La txalaparta es un instrumento de percusión en madera muy característico del País Vasco.',
  },
  {
    id: 'q_music_3',
    subject: 'Música',
    accentColor: '#d97b2b',
    question: '¿Qué efecto produce un sostenido (#) delante de una nota musical?',
    options: ['La hace más larga', 'Sube su altura medio tono', 'Baja el volumen', 'La silencia'],
    correctIndex: 1,
    explanation: 'El sostenido (#) eleva la nota un semitono (como de Fa a Fa#).',
  },
  {
    id: 'q_euskera_1',
    subject: 'Euskera',
    accentColor: '#369964',
    question: '¿Cómo se dice "¡Bienvenido/a!" en euskera?',
    options: ['Eskerrik asko', 'Ongi etorri', 'Agur bero bat', 'Egun on'],
    correctIndex: 1,
    explanation: '"Ongi etorri" significa bienvenido o bienvenida.',
  },
  {
    id: 'q_euskera_2',
    subject: 'Euskera',
    accentColor: '#369964',
    question: '¿Qué significa la palabra vasca "Mendi berdeak"?',
    options: ['Ríos azules', 'Montañas verdes', 'Casas blancas', 'Árboles altos'],
    correctIndex: 1,
    explanation: '"Mendi" es montaña y "berdeak" es verdes (plural).',
  },
  {
    id: 'q_euskera_3',
    subject: 'Euskera',
    accentColor: '#369964',
    question: 'En euskera, ¿dónde suele colocarse el verbo en una frase normal como "Ni IkasiGunen nago"?',
    options: ['Al principio de la frase', 'Al final de la frase', 'Siempre entre dos comas', 'No lleva verbo'],
    correctIndex: 1,
    explanation: 'El euskera sigue normalmente el orden Sujeto + Complementos + Verbo al final.',
  },
  {
    id: 'q_sci_1',
    subject: 'Ciencias',
    accentColor: '#1f9aa8',
    question: '¿Qué energía renovable sigue funcionando aunque sea de noche y no haya sol?',
    options: ['Solar fotovoltaica', 'Hidráulica y eólica', 'Solo paneles solares', 'Ninguna funciona de noche'],
    correctIndex: 1,
    explanation: 'El agua del río (hidráulica) y el viento (eólica) pueden generar electricidad de día y de noche.',
  },
  {
    id: 'q_sci_2',
    subject: 'Ciencias',
    accentColor: '#1f9aa8',
    question: 'Si 3 aerogeneradores generan 25 kW cada uno, ¿cuánta energía limpia producen en total?',
    options: ['50 kW', '65 kW', '75 kW', '85 kW'],
    correctIndex: 2,
    explanation: '3 × 25 kW = 75 kW de energía eólica limpia.',
  },
  {
    id: 'q_sci_3',
    subject: 'Ciencias',
    accentColor: '#1f9aa8',
    question: '¿Por qué llamamos "limpias" a las energías solar, eólica e hidráulica?',
    options: [
      'Porque se lavan con lluvia',
      'Porque generan electricidad sin emitir humo ni gases contaminantes',
      'Porque solo se usan en invierno',
      'Porque no necesitan cables',
    ],
    correctIndex: 1,
    explanation: 'Las fuentes renovables no queman combustibles fósiles y cuidan el aire y el clima.',
  },
  {
    id: 'q_nat_1',
    subject: 'Naturaleza',
    accentColor: '#10b981',
    question: '¿Qué necesitan las plantas para realizar la fotosíntesis y producir oxígeno?',
    options: [
      'Luz solar, agua y dióxido de carbono (CO₂)',
      'Solo rocas y arena',
      'Nieve y oscuridad total',
      'Aceite y humo',
    ],
    correctIndex: 0,
    explanation: 'Las hojas capturan la luz del sol, absorben CO₂ del aire y agua por las raíces para fabricar alimento y oxígeno.',
  },
  {
    id: 'q_nat_2',
    subject: 'Naturaleza',
    accentColor: '#10b981',
    question: 'En el ciclo del agua, ¿cómo se llama el paso en que el vapor se enfría y forma nubes?',
    options: ['Evaporación', 'Condensación', 'Erosión', 'Fotosíntesis'],
    correctIndex: 1,
    explanation: 'Al enfriarse en lo alto del cielo, el vapor de agua se condensa en millones de gotitas formando nubes.',
  },
  {
    id: 'q_nat_3',
    subject: 'Naturaleza',
    accentColor: '#10b981',
    question: 'En una cadena trófica, ¿qué papel cumplen los hongos y las lombrices del bosque?',
    options: ['Son depredadores gigantes', 'Son descomponedores que devuelven nutrientes al suelo', 'Son rocas', 'No forman parte del ecosistema'],
    correctIndex: 1,
    explanation: 'Los descomponedores reciclan hojas y restos orgánicos en tierra fértil para que nazcan nuevas plantas.',
  },
];
