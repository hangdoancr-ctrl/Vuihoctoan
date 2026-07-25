import React, { useState } from 'react';
import { Mountain, ArrowLeft, Trophy, Flag, CheckCircle2, XCircle, ArrowRight, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { LearningMaterial, LearningItem, GameSessionResult } from '../../types';
import { soundFx } from '../../utils/sound';

interface ClimbingGameProps {
  material: LearningMaterial;
  onBack: () => void;
  onFinish: (result: GameSessionResult) => void;
}

export const ClimbingGame: React.FC<ClimbingGameProps> = ({ material, onBack, onFinish }) => {
  const [items] = useState<LearningItem[]>(material.items.slice(0, 7)); // max 7 mountain steps
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [shuffledOptions, setShuffledOptions] = useState<string[]>([]);

  const currentItem = items[currentStep];

  React.useEffect(() => {
    if (!currentItem) return;
    let opts = currentItem.options && currentItem.options.length > 0 ? [...currentItem.options] : [currentItem.answer, 'Đáp án A', 'Đáp án B', 'Đáp án C'];
    if (!opts.includes(currentItem.answer)) opts[0] = currentItem.answer;
    setShuffledOptions(opts.sort(() => Math.random() - 0.5));
    setSelectedOption(null);
    setIsAnswered(false);
  }, [currentStep, currentItem]);

  const handleSelectOption = (opt: string) => {
    if (isAnswered) return;

    setSelectedOption(opt);
    setIsAnswered(true);

    const isCorrect = opt.trim().toLowerCase() === currentItem.answer.trim().toLowerCase();

    if (isCorrect) {
      soundFx.playCorrect();
      setScore((prev) => prev + 20);

      try {
        confetti({ particleCount: 30, spread: 60 });
      } catch (e) {}
    } else {
      soundFx.playWrong();
    }
  };

  const handleNextStep = () => {
    if (currentStep + 1 < items.length) {
      setCurrentStep((prev) => prev + 1);
    } else {
      // Reached the peak!
      soundFx.playVictory();
      try {
        confetti({ particleCount: 100, spread: 100, origin: { y: 0.5 } });
      } catch (e) {}

      onFinish({
        materialId: material.id,
        materialTitle: material.title,
        score: score + 50, // bonus for reaching top
        correctCount: Math.round(score / 20),
        wrongCount: items.length - Math.round(score / 20),
        maxCombo: items.length,
        totalQuestions: items.length,
        timeSpentSeconds: 60,
        stars: 3,
        completedAt: new Date().toISOString(),
      });
    }
  };

  if (!currentItem) return null;

  const isCorrectAnswer = selectedOption?.trim().toLowerCase() === currentItem.answer.trim().toLowerCase();

  return (
    <div id="climbing-game-container" className="max-w-3xl mx-auto p-4 sm:p-6">
      {/* Top Header */}
      <div className="flex items-center justify-between gap-4 mb-6">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-semibold text-slate-700 bg-white hover:bg-slate-100 rounded-xl border border-slate-200 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Thoát</span>
        </button>

        <div className="flex items-center gap-2">
          <span className="text-sm font-extrabold text-rose-900 bg-rose-100 px-3 py-1 rounded-full border border-rose-200">
            🏔️ Trạm leo: {currentStep + 1} / {items.length}
          </span>
          <span className="text-sm font-black text-amber-900 bg-amber-100 px-3 py-1 rounded-full border border-amber-200">
            ⭐ {score} điểm
          </span>
        </div>
      </div>

      {/* Mountain Trail Visual Progress */}
      <div className="bg-gradient-to-b from-sky-100 to-emerald-100 rounded-3xl border-2 border-emerald-200 p-6 mb-6 shadow-xs">
        <div className="flex items-center justify-between relative px-4">
          <div className="absolute top-1/2 left-8 right-8 h-2 bg-emerald-200 -translate-y-1/2 rounded-full z-0" />

          {items.map((_, idx) => {
            const isReached = idx <= currentStep;
            const isCurrent = idx === currentStep;

            return (
              <div
                key={idx}
                className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center font-extrabold text-sm border-2 transition-all duration-300 ${
                  isCurrent
                    ? 'bg-rose-500 text-white border-rose-600 ring-4 ring-rose-200 scale-125'
                    : isReached
                    ? 'bg-emerald-500 text-white border-emerald-600'
                    : 'bg-white text-slate-400 border-slate-300'
                }`}
              >
                {isCurrent ? '🧗' : idx + 1}
              </div>
            );
          })}

          <Flag className="w-6 h-6 text-rose-600 relative z-10 animate-bounce" />
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-white rounded-3xl border-2 border-indigo-100 shadow-md p-6 sm:p-8">
        <div className="mb-4">
          <span className="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-xs font-bold">
            Thử thách leo núi #{currentStep + 1}
          </span>
        </div>

        <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-6">
          {currentItem.question}
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
          {shuffledOptions.map((opt, idx) => {
            const isSelected = selectedOption === opt;
            const isCorrect = opt.trim().toLowerCase() === currentItem.answer.trim().toLowerCase();

            let optionStyle = 'bg-slate-50 hover:bg-indigo-50 text-slate-800 border-slate-200';

            if (isAnswered) {
              if (isCorrect) optionStyle = 'bg-emerald-500 text-white border-emerald-600 font-bold';
              else if (isSelected) optionStyle = 'bg-rose-500 text-white border-rose-600 font-bold';
              else optionStyle = 'bg-slate-100 text-slate-400 border-slate-200 opacity-60';
            }

            return (
              <button
                key={idx}
                disabled={isAnswered}
                onClick={() => handleSelectOption(opt)}
                className={`p-4 rounded-2xl border-2 text-left text-sm font-semibold transition-all ${optionStyle}`}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {isAnswered && (
          <div className="flex justify-end">
            <button
              onClick={handleNextStep}
              className="flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl shadow-md transition-all"
            >
              <span>{currentStep + 1 < items.length ? 'Leo tiếp trạm sau' : 'Chinh phục đỉnh núi!'}</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
