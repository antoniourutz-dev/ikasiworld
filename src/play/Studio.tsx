import { useState, type CSSProperties, type ComponentProps } from 'react';
import { ArrowRight, BookOpen, Box, Check, RotateCcw, Trophy } from 'lucide-react';
import { Adventure } from '../valley/Adventure';
import { Sheet, landmarks } from '../valley/Map';
import { translator, names } from '../valley/puzzles';
import { AudioManager } from '../systems/AudioManager';
import type { UserPreferences } from '../types/world';
import { completeStudio, studioInfo, type Score } from './model';
import { Music } from './Music';
import { Circuit } from './Circuit';
import { Bridge } from './Bridge';
import { Legends, History } from './Picture';
import { Greenhouse } from './Greenhouse';
import { Art } from './Art';
import './studio.css';

export interface GameProps {
  t: ReturnType<typeof translator>;
  level: number;
  finish: (message: string) => void;
  won: boolean;
}
const games = {
  ku: Bridge,
  doinu: Music,
  bira: Legends,
  historia: History,
  zientzia: Circuit,
  arte: Art,
  natura: Greenhouse,
};

export function WorldPlay({
  startStory = false,
  preferences,
  onPrefs,
  ...props
}: ComponentProps<typeof Adventure> & {
  startStory?: boolean;
  preferences: UserPreferences;
  onPrefs: (changes: Partial<UserPreferences>) => void;
}) {
  const { id, lang, progress, onUpdate, onClose, onVisit } = props;
  const { studio } = progress;
  const mask = studio.badges[id] ?? 0;
  const [story, setStory] = useState(startStory);
  const [level, setLevel] = useState(() => [0, 1, 2].find((i) => !(mask & (1 << i))) ?? 0);
  const [message, setMessage] = useState('');
  const [run, setRun] = useState(0);
  const t = translator(lang);
  const [title, ...labels] = studioInfo(lang)[id];
  const { color, Icon } = landmarks[id];
  const Game = games[id];
  function change(next: number) {
    setLevel(next);
    setMessage('');
    setRun((n) => n + 1);
  }
  function finish(text: string) {
    if (message) return;
    const next = completeStudio(progress, id, level);
    setMessage(next === progress ? text : text + '  +15 XP');
    if (id !== 'doinu') AudioManager.playSuccess();
    if (next !== progress) onUpdate(next);
  }
  if (story)
    return (
      <Adventure
        {...props}
        onStudio={() => {
          change(level);
          setStory(false);
        }}
      />
    );
  return (
    <Sheet title={title} lang={lang} onClose={onClose} className={'studio studio-' + id}>
      <div style={{ '--tone': color } as CSSProperties}>
        <div className="st-head">
          <i>
            <Icon />
          </i>
          <div>
            <small>{names(lang)[id]}</small>
            <h1>{title}</h1>
          </div>
          <div className="st-actions">
            <button onClick={() => setStory(true)}>
              <BookOpen size={18} />
              {t('Aventura', 'Abentura', 'Adventure')}
            </button>
            {onVisit && (
              <button onClick={onVisit}>
                <Box size={18} />
                3D
              </button>
            )}
          </div>
        </div>
        <div className="st-body">
          <div className="st-levels">
            {labels.map((label, i) => (
              <button key={i} aria-pressed={i === level} onClick={() => i !== level && change(i)}>
                <b>
                  {mask & (1 << i) ? (
                    <Check size={17} aria-label={t('Superado', 'Gaindituta', 'Complete')} />
                  ) : (
                    i + 1
                  )}
                </b>
                {label}
              </button>
            ))}
            {id !== 'doinu' && (
              <button
                className="st-reset"
                title={t('Reiniciar reto', 'Berrabiarazi erronka', 'Restart challenge')}
                aria-label={t('Reiniciar reto', 'Berrabiarazi erronka', 'Restart challenge')}
                onClick={() => change(level)}
              >
                <RotateCcw size={19} />
              </button>
            )}
          </div>
          <Game
            key={run}
            t={t}
            level={level}
            won={!!message}
            finish={finish}
            preferences={preferences}
            onPrefs={onPrefs}
            song={studio.song}
            save={(song: Score) => onUpdate({ ...progress, studio: { ...studio, song } })}
          />
          {message && (
            <div className="st-win" role="status">
              <Trophy size={23} />
              <span>{message}</span>
              {mask !== 7 ? (
                <button
                  onClick={() => change([level + 1, 0, 1, 2].find((n) => n < 3 && !(mask & (1 << n)))!)}
                >
                  {t('Siguiente', 'Hurrengoa', 'Next')}
                  <ArrowRight size={18} />
                </button>
              ) : (
                <button onClick={() => setStory(true)}>
                  {t('Aventura', 'Abentura', 'Adventure')}
                  <ArrowRight size={18} />
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </Sheet>
  );
}
