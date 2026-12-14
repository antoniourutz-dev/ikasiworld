import React, { useState } from 'react';
import { Award, CheckCircle2, Droplets, Flame, Leaf, RotateCcw, Sparkles, Trees, X } from 'lucide-react';
import { AppLanguage, DifficultyLevel } from '../../types/world';
import { AudioManager } from '../../systems/AudioManager';

interface NaturaGameProps {
  language: AppLanguage;
  onClose: () => void;
  onComplete: (score: number, difficulty: DifficultyLevel) => void;
  onOpenExplainer: () => void;
}

function pick(lang: AppLanguage, es: string, eu: string, en: string): string {
  return lang === 'eu' ? eu : lang === 'en' ? en : es;
}

interface BiosphereChallenge {
  id: string;
  topic: { es: string; eu: string; en: string };
  prompt: { es: string; eu: string; en: string };
  options: { id: string; es: string; eu: string; en: string }[];
  correctId: string;
  takeaway: { es: string; eu: string; en: string };
}

const BIOSPHERE_CHALLENGES: BiosphereChallenge[] = [
  {
    id: 'photo_inputs',
    topic: { es: 'Fotosíntesis', eu: 'Fotosintesia', en: 'Photosynthesis' },
    prompt: {
      es: 'Un joven roble necesita crecer fuerte. ¿Qué combinación exacta usa para hacer la fotosíntesis?',
      eu: 'Haritz gazte batek indartsu hazi behar du. Zein konbinazio zehatz erabiltzen du fotosintesia egiteko?',
      en: 'A young oak needs to grow strong. Which exact ingredients does it use for photosynthesis?',
    },
    options: [
      {
        id: 'a',
        es: 'Luz solar + Agua (raíces) + CO₂ del aire',
        eu: 'Eguzki-argia + Ura (sustraiak) + aireko CO₂',
        en: 'Sunlight + Water (roots) + CO₂ from the air',
      },
      {
        id: 'b',
        es: 'Solo oscuridad y piedras secas',
        eu: 'Iluntasuna eta harri lehorrak bakarrik',
        en: 'Only darkness and dry stones',
      },
      {
        id: 'c',
        es: 'Nieve helada y viento fuerte',
        eu: 'Elur izoztua eta haize zakarra',
        en: 'Frozen snow and heavy wind',
      },
    ],
    correctId: 'a',
    takeaway: {
      es: 'Las hojas transforman luz solar, agua y CO₂ en alimento vegetal y liberan el oxígeno que respiramos.',
      eu: 'Hostoek eguzki-argia, ura eta CO₂ landare-elikagai bihurtzen dituzte eta arnasten dugun oxigenoa askatzen dute.',
      en: 'Leaves turn sunlight, water, and CO₂ into plant food while releasing the oxygen we breathe.',
    },
  },
  {
    id: 'water_clouds',
    topic: { es: 'Ciclo del Agua', eu: 'Uraren Zikloa', en: 'Water Cycle' },
    prompt: {
      es: 'El Sol calienta el mar Cantábrico y el vapor sube al cielo frío. ¿Qué paso forma las nubes?',
      eu: 'Eguzkiak Kantauri itsasoa berotzen du eta lurruna zeru hotzera igotzen da. Zein urratsek sortzen ditu hodeiak?',
      en: 'The Sun warms the sea and water vapor rises into cool air. Which step creates clouds?',
    },
    options: [
      { id: 'a', es: 'Erosión', eu: 'Higadura', en: 'Erosion' },
      { id: 'b', es: 'Condensación', eu: 'Kondentsazioa', en: 'Condensation' },
      { id: 'c', es: 'Polinización', eu: 'Polinizazioa', en: 'Pollination' },
    ],
    correctId: 'b',
    takeaway: {
      es: 'En la condensación el vapor invisible se enfría y forma millones de gotitas diminutas que vemos como nubes.',
      eu: 'Kondentsazioan lurrun ikusezina hoztu eta hodei gisa ikusten ditugun milioika tantatxo sortzen ditu.',
      en: 'During condensation, invisible vapor cools into millions of tiny droplets forming clouds.',
    },
  },
  {
    id: 'food_chain_order',
    topic: { es: 'Cadena Trófica', eu: 'Elikadura-katea', en: 'Food Chain' },
    prompt: {
      es: '¿Qué orden muestra el flujo correcto de energía en un bosque vasco?',
      eu: 'Zein ordenak erakusten du energiaren fluxu zuzena euskal baso batean?',
      en: 'Which sequence shows the correct energy flow in a Basque forest?',
    },
    options: [
      {
        id: 'a',
        es: 'Hierba (Productor) → Conejo (Herbívoro) → Zorro (Carnívoro) → Hongos (Descomponedor)',
        eu: 'Belarra (Ekoizlea) → Untxia (Belarjalea) → Azeria (Haragijalea) → Onddoak (Deskonposatzailea)',
        en: 'Grass (Producer) → Rabbit (Herbivore) → Fox (Carnivore) → Fungi (Decomposer)',
      },
      {
        id: 'b',
        es: 'Zorro → Hierba → Hongos → Conejo',
        eu: 'Azeria → Belarra → Onddoak → Untxia',
        en: 'Fox → Grass → Fungi → Rabbit',
      },
      {
        id: 'c',
        es: 'Hongos → Zorro → Conejo → Sol',
        eu: 'Onddoak → Azeria → Untxia → Eguzkia',
        en: 'Fungi → Fox → Rabbit → Sun',
      },
    ],
    correctId: 'a',
    takeaway: {
      es: 'La energía fluye siempre desde los productores hacia los consumidores y los descomponedores cierran el ciclo.',
      eu: 'Energia beti doa ekoizleetatik kontsumitzaileetara, eta deskonposatzaileek zikloa ixten dute.',
      en: 'Energy always flows from producers to consumers, and decomposers return nutrients to the soil.',
    },
  },
  {
    id: 'pollinators',
    topic: { es: 'Polinización', eu: 'Polinizazioa', en: 'Pollination' },
    prompt: {
      es: '¿Por qué las abejas, mariposas y abejorros son vitales para bosques y huertas?',
      eu: 'Zergatik dira erleak eta tximeletak ezinbestekoak baso eta baratzetarako?',
      en: 'Why are bees, butterflies, and bumblebees vital for forests and orchards?',
    },
    options: [
      {
        id: 'a',
        es: 'Porque llevan polen de flor en flor para que nazcan frutos y semillas',
        eu: 'Lorez lore polena eramaten dutelako fruituak eta haziak sor daitezen',
        en: 'They carry pollen from flower to flower so fruits and seeds can grow',
      },
      {
        id: 'b',
        es: 'Porque fabrican piedras para las montañas',
        eu: 'Mendietarako harriak egiten dituztelako',
        en: 'Because they carve rocks for mountains',
      },
      {
        id: 'c',
        es: 'Porque detienen la lluvia',
        eu: 'Euria gelditzen dutelako',
        en: 'Because they stop rainfall',
      },
    ],
    correctId: 'a',
    takeaway: {
      es: 'Más del 75% de las plantas con flor y gran parte de las frutas que comemos dependen de los polinizadores.',
      eu: 'Loredun landareen %75 baino gehiago eta jaten ditugun fruitu asko polinizatzaileen mende daude.',
      en: 'Over 75% of flowering plants and many of the fruits we eat depend on pollinators.',
    },
  },
  {
    id: 'habitat_rescue',
    topic: { es: 'Hábitats y Biodiversidad', eu: 'Habitatak eta Biodibertsitatea', en: 'Habitats & Biodiversity' },
    prompt: {
      es: 'El salmón atlántico (izokina) regresa desde el mar para desovar. ¿Qué hábitat limpio necesita?',
      eu: 'Izokin atlantikoa itsasotik itzultzen da arrautzak jartzera. Zein habitat garbi behar du?',
      en: 'Atlantic salmon swim back from the ocean to spawn. Which clean habitat do they need?',
    },
    options: [
      { id: 'a', es: 'Un desierto de dunas secas', eu: 'Duna lehorreko basamortu bat', en: 'A dry sandy desert' },
      {
        id: 'b',
        es: 'Un río de montaña limpio, oxigenado y sin obstáculos',
        eu: 'Mendiko ibai garbi, oxigenatu eta oztoporik gabea',
        en: 'A clean, oxygen-rich mountain river free of barriers',
      },
      { id: 'c', es: 'Un volcán activo', eu: 'Sumendi aktibo bat', en: 'An active volcano' },
    ],
    correctId: 'b',
    takeaway: {
      es: 'Proteger ríos limpios y bosques de ribera permite que peces, nutrias y aves prosperen juntos.',
      eu: 'Ibai garbiak eta ibaiertzeko basoak zaintzeak arrain, igaraba eta hegaztien bizitza babesten du.',
      en: 'Protecting clean rivers and riverbank forests keeps fish, otters, and birds thriving together.',
    },
  },
];

export const NaturaGame: React.FC<NaturaGameProps> = ({
  language,
  onClose,
  onComplete,
  onOpenExplainer,
}) => {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [assisted, setAssisted] = useState(false);
  const [misses,setMisses]=useState<string[]>([]);
  const [correctCount, setCorrectCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [finished, setFinished] = useState(false);

  const stage = BIOSPHERE_CHALLENGES[idx];
  const isCorrect = selected === stage.correctId;

  const clue = [
    pick(language,'Piensa en lo que captan las hojas y absorben las raíces.','Pentsatu hostoek jasotzen dutenaz eta sustraiek xurgatzen dutenaz.','Think of what leaves capture and roots absorb.'),
    pick(language,'El vapor se enfría. ¿Qué aparece en un cristal frío?','Lurruna hoztu da. Zer agertzen da kristal hotzean?','Vapour cools. What forms on cold glass?'),
    pick(language,'Empieza por quien capta la energía del sol.','Hasi eguzkiaren energia hartzen duenetik.','Start with the living thing that captures sunlight.'),
    pick(language,'Al visitar flores llevan algo pegado al cuerpo.','Loreak bisitatzean zerbait daramate gorputzean itsatsita.','Something sticks to their bodies when they visit flowers.'),
    pick(language,'Debe poder nadar contra la corriente.','Korrontearen kontra igeri egin behar du.','It needs to swim upstream.'),
  ][idx];
  const handleChoose = (optId: string) => {
    if (selected) return;
    setSelected(optId);
    if (optId === stage.correctId) {
      AudioManager.playSuccess();
      if (!assisted) {
        setCorrectCount((c) => c + 1);
        setStreak((s) => s + 1);
      }
    } else {
      setMisses(prev=>[...prev,optId]);
      setAssisted(true);
      AudioManager.playError();
      setStreak(0);
    }
  };

  const handleNext = () => {
    AudioManager.playUiClick();
    if (!isCorrect) {
      setSelected(null);
      return;
    }
    setMisses([]);
    setAssisted(false);
    if (idx + 1 < BIOSPHERE_CHALLENGES.length) {
      setIdx((i) => i + 1);
      setSelected(null);
    } else {
      const score = Math.round((correctCount / BIOSPHERE_CHALLENGES.length) * 100);
      setFinished(true);
      onComplete(score, score >= 60 ? 'avanzado' : 'basico');
    }
  };

  const handleRestart = () => {
    AudioManager.playUiClick();
    setIdx(0);
    setSelected(null);
    setCorrectCount(0);
    setMisses([]);
    setAssisted(false);
    setStreak(0);
    setFinished(false);
  };

  const biosphereHealth = Math.round(((idx + (selected && isCorrect ? 1 : 0)) / BIOSPHERE_CHALLENGES.length) * 100);

  return (
    <div className="p-6 space-y-5">
      <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <p className="text-xs font-medium text-emerald-400">
            {pick(language, 'Natura · Valle de la Biosfera', 'Natura · Biosferaren Harana', 'Natura · Biosphere Valley')} ·{' '}
            {stage.topic[language]}
          </p>
          <h2 className="text-2xl font-bold text-white mt-0.5">
            {pick(language, 'Guardián de la Biosfera', 'Biosferaren Zaindaria', 'Biosphere Guardian')}
          </h2>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              AudioManager.playUiClick();
              onOpenExplainer();
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-emerald-400/45 bg-emerald-500/15 hover:bg-emerald-500/25 text-xs font-semibold text-emerald-200 transition-colors"
          >
            <Leaf className="w-3.5 h-3.5" />
            {pick(language, 'Máquina Viva', 'Makina Bizia', 'Living Machine')}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
            aria-label={pick(language, 'Cerrar', 'Itxi', 'Close')}
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Live Biosphere Health Bar */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex-1 h-2.5 rounded-full bg-slate-800 overflow-hidden">
          <div
            className="h-full bg-emerald-400 transition-all duration-300"
            style={{ width: `${Math.max(8, biosphereHealth)}%` }}
          />
        </div>
        <div className="flex items-center gap-3 text-xs font-mono-num shrink-0">
          <span className="text-emerald-300 font-semibold">
            {pick(language, 'Reto', 'Erronka', 'Stage')} {idx + 1}/{BIOSPHERE_CHALLENGES.length}
          </span>
          {streak > 0 && (
            <span className="inline-flex items-center gap-1 text-amber-300 font-bold">
              <Flame className="w-3.5 h-3.5" /> ×{streak}
            </span>
          )}
        </div>
      </div>

      {finished ? (
        <div className="rounded-2xl border border-emerald-400/35 bg-[#0c1a1c] p-6 text-center space-y-4">
          <div className="w-16 h-16 rounded-2xl mx-auto bg-emerald-500 text-slate-950 flex items-center justify-center">
            <Award className="w-9 h-9" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-white">
              {pick(language, '¡Biosfera en equilibrio!', 'Biosfera orekan!', 'Biosphere Restored!')}
            </h3>
            <p className="text-sm text-emerald-200 mt-1">
              {pick(
                language,
                `Has resuelto todos los retos. A la primera, ${correctCount} de ${BIOSPHERE_CHALLENGES.length}.`,
                `Erronka guztiak ebatzi dituzu. Lehen saiakeran, ${BIOSPHERE_CHALLENGES.length} erronkatik ${correctCount}.`,
                `You solved every challenge. First try, ${correctCount} out of ${BIOSPHERE_CHALLENGES.length}.`
              )}
            </p>
          </div>
          <div className="flex items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-sm font-semibold text-white transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              {pick(language, 'Jugar otra vez', 'Jokatu berriro', 'Play again')}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-bold text-sm transition-colors"
            >
              {pick(language, 'Volver al Valle de la Biosfera', 'Itzuli Biosferaren Haranera', 'Back to Biosphere Valley')}
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-[#0d1720] border border-emerald-400/25 flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center shrink-0">
              {idx === 1 ? <Droplets className="w-5 h-5" /> : idx === 2 ? <Trees className="w-5 h-5" /> : <Sparkles className="w-5 h-5" />}
            </div>
            <h3 className="text-lg font-bold text-white leading-snug">{stage.prompt[language]}</h3>
          </div>

          <div className="grid grid-cols-1 gap-2.5">
            {stage.options.map((opt) => {
              const chosen = selected === opt.id;
              const isAns = opt.id === stage.correctId;
              let cls = 'bg-[#0e1821] border-white/12 text-slate-100 hover:border-emerald-400/60';
              if (selected) {
                if (isAns && (isCorrect || misses.length>1)) cls = 'bg-emerald-500/20 border-emerald-400 text-emerald-100';
                else if (chosen) cls = 'bg-rose-500/20 border-rose-400 text-rose-100';
                else cls = 'bg-[#0e1821] border-white/5 text-slate-500';
              }
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={chosen}
                  style={misses.includes(opt.id) ? {textDecoration:'line-through',opacity:.65} : undefined}
                  disabled={Boolean(selected) || misses.includes(opt.id)}
                  onClick={() => handleChoose(opt.id)}
                  className={`w-full text-left px-4 py-3.5 rounded-xl border text-sm font-semibold transition-colors flex items-center justify-between gap-3 ${cls}`}
                >
                  <span>{opt[language]}</span>
                  {chosen && isAns && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
                </button>
              );
            })}
          </div>

          {selected && (
            <div
              className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                isCorrect
                  ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-200'
                  : 'bg-amber-950/60 border-amber-500/40 text-amber-200'
              }`}
            >
              <div className="text-xs leading-relaxed">
                <strong className="mr-1.5">
                  {isCorrect
                    ? pick(language, '¡Excelente!', 'Bikain!', 'Spot on!')
                    : pick(language, 'Recuerda:', 'Gogoratu:', 'Remember:')}
                </strong>
                {isCorrect || misses.length>1 ? stage.takeaway[language] : clue}
              </div>
              <button
                type="button"
                onClick={handleNext}
                className="px-4 py-2 rounded-lg bg-emerald-400 hover:bg-emerald-300 text-slate-950 text-xs font-bold whitespace-nowrap shrink-0 transition-colors"
              >
                {!isCorrect ? pick(language,'Intentarlo de nuevo','Saiatu berriro','Try again') : idx + 1 < BIOSPHERE_CHALLENGES.length
                  ? pick(language, 'Siguiente reto', 'Hurrengo erronka', 'Next challenge')
                  : pick(language, 'Ver recompensa', 'Ikusi saria', 'Claim reward')}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
