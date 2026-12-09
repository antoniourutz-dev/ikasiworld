import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Sparkles, Volume2 } from 'lucide-react';
import { AudioManager } from '../../systems/AudioManager';

interface MythWord {
  eu: string;
  es: string;
}

interface MythSlide {
  sceneKey: string;
  headline: string;
  caption: string;
  words: MythWord[];
}

interface MythStory {
  id: 'mari' | 'basajaun' | 'lamiak';
  title: string;
  subtitle: string;
  slides: MythSlide[];
  quizPrompt: string;
  quizOptions: { label: string; correct: boolean }[];
}

const MYTH_STORIES: MythStory[] = [
  {
    id: 'mari',
    title: 'Mari, Dama de Anboto',
    subtitle: 'Reina de la naturaleza y las cumbres vascas',
    slides: [
      {
        sceneKey: 'mari_cave',
        headline: '1. La cueva en la montaña',
        caption: 'Mari vive en una cueva alta del monte Anboto y cuida de los bosques y las nubes.',
        words: [
          { eu: 'Mendia', es: 'Montaña' },
          { eu: 'Haitzuloa', es: 'Cueva' },
        ],
      },
      {
        sceneKey: 'mari_fire',
        headline: '2. Viaja como un rayo de luz',
        caption: 'Cuando cambia de monte, cruza el cielo envuelta en una estrella brillante de fuego.',
        words: [
          { eu: 'Sua', es: 'Fuego' },
          { eu: 'Zerua', es: 'Cielo' },
        ],
      },
      {
        sceneKey: 'mari_truth',
        headline: '3. El valor de la verdad',
        caption: 'Las leyendas cuentan que Mari siempre ayuda a quien dice la verdad y cuida la tierra.',
        words: [
          { eu: 'Egia', es: 'Verdad' },
          { eu: 'Lurra', es: 'Tierra' },
        ],
      },
    ],
    quizPrompt: '¿Cómo se dice «Montaña» en euskera?',
    quizOptions: [
      { label: 'Mendia', correct: true },
      { label: 'Ibaia', correct: false },
      { label: 'Sua', correct: false },
    ],
  },
  {
    id: 'basajaun',
    title: 'Basajaun, Señor del Bosque',
    subtitle: 'El gigante amable que protege a los pastores',
    slides: [
      {
        sceneKey: 'basa_forest',
        headline: '1. Guardián de los robles',
        caption: 'En los bosques profundos del País Vasco camina Basajaun, alto, peludo y muy sabio.',
        words: [
          { eu: 'Basoa', es: 'Bosque' },
          { eu: 'Jauna', es: 'Señor' },
        ],
      },
      {
        sceneKey: 'basa_storm',
        headline: '2. El silbido de aviso',
        caption: 'Cuando se acerca una tormenta, lanza un fuerte silbido desde el monte para proteger los rebaños.',
        words: [
          { eu: 'Ekaitza', es: 'Tormenta' },
          { eu: 'Oihua', es: 'Grito / Aviso' },
        ],
      },
      {
        sceneKey: 'basa_craft',
        headline: '3. Maestro del molino',
        caption: 'Según la tradición, enseñó a los humanos a plantar trigo, usar la sierra y cuidar el bosque.',
        words: [
          { eu: 'Garia', es: 'Trigo' },
          { eu: 'Laguna', es: 'Amigo' },
        ],
      },
    ],
    quizPrompt: '¿Qué significa «Basoa» en el nombre de Basajaun?',
    quizOptions: [
      { label: 'Bosque', correct: true },
      { label: 'Puente', correct: false },
      { label: 'Nube', correct: false },
    ],
  },
  {
    id: 'lamiak',
    title: 'Las Lamiak del Río',
    subtitle: 'Seres mágicos de las aguas y puentes de piedra',
    slides: [
      {
        sceneKey: 'lamia_river',
        headline: '1. Junto a las aguas claras',
        caption: 'Las Lamiak viven cerca de los ríos y fuentes cristalinas, y tienen pies de pato.',
        words: [
          { eu: 'Ibaia', es: 'Río' },
          { eu: 'Ura', es: 'Agua' },
        ],
      },
      {
        sceneKey: 'lamia_comb',
        headline: '2. El peine de oro',
        caption: 'Bajo la luz de la luna, peinan su larga melena con un peine de oro brillante.',
        words: [
          { eu: 'Ilargia', es: 'Luna' },
          { eu: 'Urrea', es: 'Oro' },
        ],
      },
      {
        sceneKey: 'lamia_bridge',
        headline: '3. Constructoras de puentes',
        caption: 'Se dice que construían puentes de piedra en una sola noche antes de que cantara el gallo.',
        words: [
          { eu: 'Zubia', es: 'Puente' },
          { eu: 'Gaua', es: 'Noche' },
        ],
      },
    ],
    quizPrompt: '¿Qué construían las Lamiak en una sola noche?',
    quizOptions: [
      { label: 'Zubia (Puente)', correct: true },
      { label: 'Sua (Fuego)', correct: false },
      { label: 'Garia (Trigo)', correct: false },
    ],
  },
];

const MythArtwork: React.FC<{ sceneKey: string }> = ({ sceneKey }) => {
  return (
    <svg viewBox="0 0 640 230" className="w-full h-auto block select-none">
      {/* Mari 1: Anboto mountain & glowing cave */}
      {sceneKey === 'mari_cave' && (
        <g>
          <rect width="640" height="230" fill="#12263a" />
          <circle cx="520" cy="52" r="24" fill="#fde68a" opacity="0.85" />
          <polygon points="80,230 280,45 480,230" fill="#2c5e4f" />
          <polygon points="240,230 430,72 620,230" fill="#1f493d" />
          {/* Glowing Anboto cave arch */}
          <path d="M 248 200 Q 280 128 312 200 Z" fill="#0f172a" stroke="#fbbf24" strokeWidth="3" />
          <circle cx="280" cy="176" r="14" fill="#fde047" opacity="0.7" />
        </g>
      )}
      {/* Mari 2: Star of fire flying across peaks */}
      {sceneKey === 'mari_fire' && (
        <g>
          <rect width="640" height="230" fill="#0f172a" />
          <polygon points="0,230 160,115 320,230" fill="#1e3a5f" />
          <polygon points="280,230 470,95 640,230" fill="#172e4d" />
          <path d="M 110 92 Q 320 26 515 74" fill="none" stroke="#f59e0b" strokeWidth="5" strokeDasharray="10 6" />
          <circle cx="515" cy="74" r="22" fill="#f97316" opacity="0.45" />
          <circle cx="515" cy="74" r="12" fill="#fef08a" />
        </g>
      )}
      {/* Mari 3: Shining nature valley */}
      {sceneKey === 'mari_truth' && (
        <g>
          <rect width="640" height="230" fill="#153243" />
          <path d="M 0 185 Q 320 135 640 185 L 640 230 L 0 230 Z" fill="#2ea873" />
          <circle cx="320" cy="96" r="46" fill="#4ae095" opacity="0.2" />
          <polygon points="320,52 334,88 372,88 342,110 352,146 320,124 288,146 298,110 268,88 306,88" fill="#fde047" />
        </g>
      )}
      {/* Basajaun 1: Ancient Basque oak forest */}
      {sceneKey === 'basa_forest' && (
        <g>
          <rect width="640" height="230" fill="#102924" />
          {[90, 200, 440, 550].map((tx) => (
            <g key={tx}>
              <rect x={tx - 10} y="125" width="20" height="105" fill="#5c3d28" />
              <circle cx={tx} cy="102" r="44" fill="#1e6344" />
              <circle cx={tx + 18} cy="84" r="30" fill="#2ea873" />
            </g>
          ))}
          {/* Gentle giant silhouette */}
          <ellipse cx="320" cy="155" rx="34" ry="52" fill="#3b2f2f" />
          <circle cx="320" cy="94" r="24" fill="#4a3b3b" />
          <circle cx="312" cy="90" r="3.5" fill="#fde047" />
          <circle cx="328" cy="90" r="3.5" fill="#fde047" />
        </g>
      )}
      {/* Basajaun 2: Warning whistle against storm */}
      {sceneKey === 'basa_storm' && (
        <g>
          <rect width="640" height="230" fill="#141e30" />
          <ellipse cx="180" cy="56" rx="75" ry="26" fill="#475569" />
          <polygon points="172,78 156,120 176,120 162,162 200,108 178,108" fill="#fde047" />
          {/* Sound rings radiating from mountain */}
          {[32, 62, 92].map((r) => (
            <circle key={r} cx="430" cy="128" r={r} fill="none" stroke="#4ae095" strokeWidth="3" opacity={1 - r / 115} />
          ))}
          <circle cx="430" cy="128" r="14" fill="#4ae095" />
        </g>
      )}
      {/* Basajaun 3: Golden wheat & harmony */}
      {sceneKey === 'basa_craft' && (
        <g>
          <rect width="640" height="230" fill="#1a312c" />
          <rect x="0" y="175" width="640" height="55" fill="#2b5944" />
          {[140, 210, 280, 350, 420, 490].map((wx) => (
            <g key={wx}>
              <line x1={wx} y1="185" x2={wx} y2="85" stroke="#eab308" strokeWidth="4" />
              <ellipse cx={wx - 9} cy="108" rx="9" ry="5" transform={`rotate(-30 ${wx - 9} 108)`} fill="#fde047" />
              <ellipse cx={wx + 9} cy="122" rx="9" ry="5" transform={`rotate(30 ${wx + 9} 122)`} fill="#fde047" />
              <ellipse cx={wx - 9} cy="136" rx="9" ry="5" transform={`rotate(-30 ${wx - 9} 136)`} fill="#fde047" />
            </g>
          ))}
        </g>
      )}
      {/* Lamiak 1: Crystal Basque river */}
      {sceneKey === 'lamia_river' && (
        <g>
          <rect width="640" height="230" fill="#0f2836" />
          <path d="M 0 148 Q 160 120 320 148 T 640 148 L 640 230 L 0 230 Z" fill="#0284c7" />
          <path d="M 80 180 Q 240 162 400 182" fill="none" stroke="#bae6fd" strokeWidth="4" strokeLinecap="round" />
          <circle cx="320" cy="108" r="24" fill="#38bdf8" opacity="0.28" />
          <circle cx="320" cy="108" r="13" fill="#e0f2fe" />
        </g>
      )}
      {/* Lamiak 2: Golden comb under full moon */}
      {sceneKey === 'lamia_comb' && (
        <g>
          <rect width="640" height="230" fill="#0d1b2a" />
          <circle cx="145" cy="70" r="34" fill="#fef08a" />
          {/* Golden comb */}
          <g transform="translate(260, 78)">
            <rect x="0" y="0" width="150" height="24" rx="12" fill="#facc15" />
            {[16, 36, 56, 76, 96, 116, 134].map((tx) => (
              <rect key={tx} x={tx} y="22" width="7" height="54" rx="3" fill="#eab308" />
            ))}
          </g>
        </g>
      )}
      {/* Lamiak 3: Stone arched bridge under starry night */}
      {sceneKey === 'lamia_bridge' && (
        <g>
          <rect width="640" height="230" fill="#0c192c" />
          {[90, 180, 290, 420, 530].map((sx, idx) => (
            <circle key={sx} cx={sx} cy={36 + (idx % 3) * 18} r="2.5" fill="#fef08a" />
          ))}
          <rect x="0" y="185" width="640" height="45" fill="#0369a1" />
          <path
            d="M 110 188 L 110 120 L 530 120 L 530 188 L 430 188 Q 320 90 210 188 Z"
            fill="#cbd5e1"
            stroke="#94a3b8"
            strokeWidth="3"
          />
        </g>
      )}
    </svg>
  );
};

/**
 * BiraMythologyMachine: Animated slide-by-slide Basque mythology storybook
 * with clickable Euskera magic words and a 1-tap mini word check.
 */
export const BiraMythologyMachine: React.FC = () => {
  const [storyIdx, setStoryIdx] = useState(0);
  const [slideIdx, setSlideIdx] = useState(0);
  const [revealedWords, setRevealedWords] = useState<string[]>([]);
  const [quizFeedback, setQuizFeedback] = useState<'correct' | 'wrong' | null>(null);

  const story = MYTH_STORIES[storyIdx];
  const slide = story.slides[slideIdx];

  const selectStory = (idx: number) => {
    AudioManager.playUiClick();
    setStoryIdx(idx);
    setSlideIdx(0);
    setRevealedWords([]);
    setQuizFeedback(null);
  };

  const toggleWord = (eu: string) => {
    AudioManager.playPianoNote(587.33, 0.35, 0.22, 'crystal');
    setRevealedWords((prev) => (prev.includes(eu) ? prev : [...prev, eu]));
  };

  return (
    <div className="space-y-4">
      {/* Story selector */}
      <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#0b151e] border border-white/10">
        {MYTH_STORIES.map((st, idx) => (
          <button
            key={st.id}
            type="button"
            onClick={() => selectStory(idx)}
            className={`flex-1 min-w-[140px] px-3 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
              storyIdx === idx
                ? 'bg-emerald-400 text-slate-950'
                : 'text-slate-300 hover:bg-white/10'
            }`}
          >
            {st.title}
          </button>
        ))}
      </div>

      {/* Illustrated Scene Canvas */}
      <div className="rounded-xl border border-white/10 bg-[#0b151e] overflow-hidden">
        <MythArtwork sceneKey={slide.sceneKey} />
        <div className="p-4 space-y-3 border-t border-white/10">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-xs text-emerald-400 font-semibold">
                {story.title} · Escena {slideIdx + 1}/{story.slides.length}
              </div>
              <h3 className="text-lg font-bold text-white mt-0.5">{slide.headline}</h3>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={slideIdx === 0}
                onClick={() => {
                  AudioManager.playUiClick();
                  setSlideIdx((i) => Math.max(0, i - 1));
                }}
                className="p-2 rounded-lg border border-white/15 text-slate-200 hover:bg-white/10 disabled:opacity-35"
                aria-label="Escena anterior"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                disabled={slideIdx === story.slides.length - 1}
                onClick={() => {
                  AudioManager.playUiClick();
                  setSlideIdx((i) => Math.min(story.slides.length - 1, i + 1));
                }}
                className="p-2 rounded-lg border border-white/15 text-slate-200 hover:bg-white/10 disabled:opacity-35"
                aria-label="Siguiente escena"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <p className="text-sm text-slate-200 leading-relaxed">{slide.caption}</p>

          {/* Clickable Euskera Magic Words */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-xs text-slate-400">Pulsa las palabras en euskera:</span>
            {slide.words.map((w) => {
              const isOpen = revealedWords.includes(w.eu);
              return (
                <button
                  key={w.eu}
                  type="button"
                  onClick={() => toggleWord(w.eu)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors ${
                    isOpen
                      ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                      : 'bg-[#142534] border-white/15 text-white hover:border-emerald-400/60'
                  }`}
                >
                  <Volume2 className="w-3.5 h-3.5 text-emerald-300" />
                  <span>{w.eu}</span>
                  {isOpen && <span className="text-amber-300">= {w.es}</span>}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Quick 1-Tap Mythology Check on Last Slide */}
      {slideIdx === story.slides.length - 1 && (
        <div className="rounded-xl border border-emerald-400/30 bg-[#0d1c24] p-4 space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-300">
            <Sparkles className="w-4 h-4" />
            <span>Mini-reto de la leyenda: {story.quizPrompt}</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {story.quizOptions.map((opt) => (
              <button
                key={opt.label}
                type="button"
                onClick={() => {
                  if (opt.correct) {
                    AudioManager.playSuccess();
                    setQuizFeedback('correct');
                  } else {
                    AudioManager.playError();
                    setQuizFeedback('wrong');
                  }
                }}
                className="px-3.5 py-2 rounded-lg border border-white/15 bg-[#132533] hover:border-emerald-400 text-xs font-semibold text-white transition-colors"
              >
                {opt.label}
              </button>
            ))}
          </div>
          {quizFeedback && (
            <div
              className={`text-xs font-semibold ${
                quizFeedback === 'correct' ? 'text-emerald-300' : 'text-amber-300'
              }`}
            >
              {quizFeedback === 'correct'
                ? '¡Bikain! Has recordado perfectamente la palabra de esta leyenda.'
                : 'Casi… prueba otra opción o toca las palabras mágicas de la historia.'}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
