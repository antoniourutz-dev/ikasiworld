import React, { useMemo, useState } from 'react';
import { Award, CheckCircle2, Flame, RotateCcw, Sparkles, X, Zap } from 'lucide-react';
import { AppLanguage } from '../types/world';
import { DailyBlitzQuestion, EducationEngine } from '../systems/EducationEngine';
import { AudioManager } from '../systems/AudioManager';
import { getUiCopy } from '../systems/i18n';

interface DailyBlitzModalProps {
  language: AppLanguage;
  onClose: () => void;
  onComplete: (correctCount: number, totalQuestions: number, xpEarned: number) => void;
}

/**
 * DailyBlitzModal: Fast-paced 5-question cross-subject study challenge
 * combining Math, Music, Basque, Science, and Nature with combo streak bonuses.
 */
export const DailyBlitzModal: React.FC<DailyBlitzModalProps> = ({
  language,
  onClose,
  onComplete,
}) => {
  const ui = getUiCopy(language);
  const [sessionSeed, setSessionSeed] = useState(0);
  const questions: DailyBlitzQuestion[] = useMemo(
    () => EducationEngine.sampleDailyBlitz(5),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [sessionSeed]
  );

  const [index, setIndex] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = questions[index];

  const handleSelect = (optIdx: number) => {
    if (selectedIdx !== null) return;
    setSelectedIdx(optIdx);
    const isCorrect = optIdx === current.correctIndex;
    if (isCorrect) {
      AudioManager.playSuccess();
      setCorrectCount((c) => c + 1);
      setStreak((s) => {
        const next = s + 1;
        setBestStreak((b) => Math.max(b, next));
        return next;
      });
    } else {
      AudioManager.playError();
      setStreak(0);
    }
  };

  const handleNext = () => {
    AudioManager.playUiClick();
    if (index + 1 < questions.length) {
      setIndex((i) => i + 1);
      setSelectedIdx(null);
    } else {
      const xp = correctCount * 25 + bestStreak * 10;
      setFinished(true);
      onComplete(correctCount, questions.length, xp);
    }
  };

  const handleRestart = () => {
    AudioManager.playUiClick();
    setSessionSeed((s) => s + 1);
    setIndex(0);
    setSelectedIdx(null);
    setCorrectCount(0);
    setStreak(0);
    setBestStreak(0);
    setFinished(false);
  };

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(9, 15, 22, 0.78)' }}
    >
      <div
        className="w-full max-w-2xl max-h-[88vh] flex flex-col rounded-2xl border border-white/15 shadow-2xl overflow-hidden text-slate-100"
        style={{ backgroundColor: '#131f2a' }}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#0e1821]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-400/20 text-amber-300 flex items-center justify-center">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white leading-tight">{ui.blitzTitle}</h2>
              <p className="text-xs text-slate-400">{ui.blitzSubtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
            aria-label={ui.closeLabel}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto ikasi-scroll space-y-5">
          {!finished ? (
            <>
              <div className="flex items-center justify-between gap-3 text-xs">
                <span
                  className="font-semibold px-2.5 py-1 rounded-md"
                  style={{
                    backgroundColor: `${current.accentColor}28`,
                    color: current.accentColor,
                  }}
                >
                  {current.subject}
                </span>
                <div className="flex items-center gap-4 font-mono-num text-slate-300">
                  {streak > 0 && (
                    <span className="inline-flex items-center gap-1 text-amber-300 font-semibold">
                      <Flame className="w-3.5 h-3.5" /> {ui.streakLabel} ×{streak}
                    </span>
                  )}
                  <span>
                    {ui.blitzQuestion} {index + 1} / {questions.length}
                  </span>
                </div>
              </div>

              <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-amber-400 transition-all duration-300"
                  style={{ width: `${((index + 1) / questions.length) * 100}%` }}
                />
              </div>

              <h3 className="text-lg font-bold text-white leading-snug">{current.question}</h3>

              <div className="grid grid-cols-1 gap-2.5">
                {current.options.map((opt, idx) => {
                  const answered = selectedIdx !== null;
                  const isCorrectOpt = idx === current.correctIndex;
                  const isChosen = idx === selectedIdx;
                  let styleCls =
                    'bg-[#0e1821] border-white/12 text-slate-100 hover:border-amber-300/60';
                  if (answered) {
                    if (isCorrectOpt) {
                      styleCls = 'bg-emerald-500/20 border-emerald-400 text-emerald-100';
                    } else if (isChosen) {
                      styleCls = 'bg-rose-500/20 border-rose-400 text-rose-100';
                    } else {
                      styleCls = 'bg-[#0e1821] border-white/5 text-slate-500';
                    }
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={answered}
                      onClick={() => handleSelect(idx)}
                      className={`w-full text-left px-4 py-3.5 rounded-xl border text-sm font-medium transition-colors flex items-center justify-between gap-3 ${styleCls}`}
                    >
                      <span>{opt}</span>
                      {answered && isCorrectOpt && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {selectedIdx !== null && (
                <div className="p-4 rounded-xl border border-white/10 bg-[#0e1821] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="text-xs text-slate-200 leading-relaxed">
                    <span className="font-semibold text-amber-300 mr-1.5">
                      {selectedIdx === current.correctIndex ? ui.blitzExact : ui.blitzReview}
                    </span>
                    {current.explanation}
                  </div>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="px-4 py-2 rounded-lg bg-[#2ea873] hover:bg-[#38bd83] text-slate-950 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors"
                  >
                    {index + 1 < questions.length ? ui.blitzNextQuestion : ui.blitzSeeResult}
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-4 space-y-4">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-amber-400/20 text-amber-300">
                <Award className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">{ui.blitzCompletedTitle}</h3>
                <p className="text-sm text-slate-300 mt-1">
                  <span className="font-bold text-emerald-300 font-mono-num">
                    {correctCount} / {questions.length}
                  </span>{' '}
                  · {ui.streakLabel}: <span className="font-mono-num text-amber-300">×{bestStreak}</span>
                </p>
              </div>

              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0e1821] border border-amber-400/30 text-sm font-semibold text-amber-300 font-mono-num">
                <Sparkles className="w-4 h-4" />+{correctCount * 25 + bestStreak * 10} {ui.blitzXpEarned}
              </div>

              <div className="flex items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleRestart}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/15 text-xs font-semibold text-white transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  {ui.blitzPlayAnother}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-lg bg-[#2ea873] hover:bg-[#38bd83] text-slate-950 text-xs font-semibold transition-colors"
                >
                  {ui.backToValley}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
