import React, { useState } from 'react';
import { ArrowLeft, Disc, Sparkles, Trophy, HelpCircle, CheckCircle2, XCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { LearningMaterial, LearningItem, GameSessionResult } from '../../types';
import { soundFx } from '../../utils/sound';

interface WheelGameProps {
  material: LearningMaterial;
  onBack: () => void;
  onFinish: (result: GameSessionResult) => void;
}

export const WheelGame: React.FC<WheelGameProps> = ({ material, onBack, onFinish }) => {
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [selectedItem, setSelectedItem] = useState<LearningItem | null>(null);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [spinsLeft, setSpinsLeft] = useState(5);
  const [shuffledOptions, setShuffledOptions] = useState<string[]>([]);

  const colors = [
    '#6366f1', '#ec4899', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6', '#ef4444', '#14b8a6'
  ];

  const handleSpin = () => {
    if (isSpinning || spinsLeft <= 0) return;

    soundFx.playWheelSpin();
    setIsSpinning(true);
    setSelectedItem(null);
    setSelectedOption(null);
    setIsAnswered(false);

    // Pick random question item
    const randomIndex = Math.floor(Math.random() * material.items.length);
    const item = material.items[randomIndex];

    // Calculate rotation angle
    const extraSpins = 5 + Math.floor(Math.random() * 5);
    const sectorAngle = 360 / material.items.length;
    const targetAngle = rotation + extraSpins * 360 + randomIndex * sectorAngle + sectorAngle / 2;

    setRotation(targetAngle);

    setTimeout(() => {
      setIsSpinning(false);
      setSpinsLeft((prev) => prev - 1);
      setSelectedItem(item);

      let opts = item.options && item.options.length > 0 ? [...item.options] : [item.answer, 'Lựa chọn A', 'Lựa chọn B', 'Lựa chọn C'];
      if (!opts.includes(item.answer)) opts[0] = item.answer;
      setShuffledOptions(opts.sort(() => Math.random() - 0.5));

      soundFx.playCorrect();
    }, 3500);
  };

  const handleSelectOption = (opt: string) => {
    if (isAnswered || !selectedItem) return;

    setSelectedOption(opt);
    setIsAnswered(true);

    const isCorrect = opt.trim().toLowerCase() === selectedItem.answer.trim().toLowerCase();

    if (isCorrect) {
      soundFx.playCorrect();
      const points = 25;
      setScore((prev) => prev + points);

      try {
        confetti({ particleCount: 30, spread: 60 });
      } catch (e) {}
    } else {
      soundFx.playWrong();
    }
  };

  const handleFinish = () => {
    soundFx.playVictory();
    onFinish({
      materialId: material.id,
      materialTitle: material.title,
      score,
      correctCount: Math.round(score / 25),
      wrongCount: 5 - Math.round(score / 25),
      maxCombo: 1,
      totalQuestions: 5,
      timeSpentSeconds: 60,
      stars: score >= 75 ? 3 : score >= 50 ? 2 : 1,
      completedAt: new Date().toISOString(),
    });
  };

  return (
    <div id="wheel-game-container" className="max-w-3xl mx-auto p-4 sm:p-6">
      {/* Top Header */}
      <div className="flex items-center justify-between gap-4 mb-6">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-semibold text-slate-700 bg-white hover:bg-slate-100 rounded-xl border border-slate-200 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Thoát</span>
        </button>

        <div className="flex items-center gap-3">
          <span className="text-sm font-extrabold text-slate-800 bg-amber-100 px-3 py-1 rounded-full border border-amber-200">
            🎲 Lượt quay còn: {spinsLeft}
          </span>
          <span className="text-sm font-black text-indigo-900 bg-indigo-100 px-3 py-1 rounded-full border border-indigo-200">
            🏆 Điểm: {score}
          </span>
        </div>
      </div>

      {/* Wheel Area */}
      <div className="flex flex-col items-center justify-center mb-8 relative">
        {/* Pointer Indicator */}
        <div className="w-0 h-0 border-l-[16px] border-l-transparent border-r-[16px] border-r-transparent border-t-[28px] border-t-rose-600 z-20 mb-[-12px] filter drop-shadow-md" />

        {/* Wheel Disk */}
        <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full border-4 border-amber-400 shadow-xl overflow-hidden bg-white">
          <div
            className="w-full h-full rounded-full transition-transform duration-[3500ms] cubic-bezier(0.15, 0.9, 0.2, 1)"
            style={{ transform: `rotate(${rotation}deg)` }}
          >
            {material.items.map((item, idx) => {
              const angle = 360 / material.items.length;
              const color = colors[idx % colors.length];

              return (
                <div
                  key={item.id}
                  className="absolute top-0 right-0 w-1/2 h-1/2 origin-bottom-left flex items-center justify-center"
                  style={{
                    transform: `rotate(${idx * angle}deg) skewY(-${90 - angle}deg)`,
                    backgroundColor: color,
                  }}
                >
                  <span
                    className="text-white font-extrabold text-xs sm:text-sm truncate px-2"
                    style={{
                      transform: `skewY(${90 - angle}deg) rotate(${angle / 2}deg)`,
                    }}
                  >
                    {item.question.slice(0, 12)}...
                  </span>
                </div>
              );
            })}
          </div>

          {/* Center Hub */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white border-4 border-amber-400 shadow-md flex items-center justify-center z-10">
            <Disc className="w-6 h-6 text-amber-500 animate-spin-slow" />
          </div>
        </div>

        {/* Spin Button */}
        <button
          disabled={isSpinning || spinsLeft <= 0}
          onClick={handleSpin}
          className="mt-6 px-8 py-3.5 text-lg font-black text-white bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-600 hover:to-rose-600 disabled:opacity-50 rounded-2xl shadow-lg shadow-amber-200 transition-all hover:scale-105 active:scale-95"
        >
          {isSpinning ? 'Đang quay...' : spinsLeft > 0 ? '🎡 QUAY NGAY!' : 'HẾT LƯỢT QUAY'}
        </button>
      </div>

      {/* Selected Question Modal Card */}
      {selectedItem && (
        <div className="bg-white rounded-3xl border-2 border-indigo-200 shadow-lg p-6 animate-fade-in mb-6">
          <div className="flex items-center justify-between mb-3">
            <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-xs font-bold">
              Thử thách vòng quay (+25 điểm)
            </span>
          </div>

          <h3 className="text-xl font-bold text-slate-900 mb-4">
            {selectedItem.question}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
            {shuffledOptions.map((opt, idx) => {
              const isSelected = selectedOption === opt;
              const isCorrect = opt.trim().toLowerCase() === selectedItem.answer.trim().toLowerCase();

              let btnStyle = 'bg-slate-50 hover:bg-indigo-50 text-slate-800 border-slate-200';
              if (isAnswered) {
                if (isCorrect) btnStyle = 'bg-emerald-500 text-white border-emerald-600 font-bold';
                else if (isSelected) btnStyle = 'bg-rose-500 text-white border-rose-600 font-bold';
                else btnStyle = 'bg-slate-100 text-slate-400 border-slate-200 opacity-60';
              }

              return (
                <button
                  key={idx}
                  disabled={isAnswered}
                  onClick={() => handleSelectOption(opt)}
                  className={`p-3.5 rounded-xl border-2 text-left text-sm font-semibold transition-all ${btnStyle}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {isAnswered && (
            <p className="text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border">
              💡 <strong>Đáp án:</strong> {selectedItem.answer}. {selectedItem.explanation}
            </p>
          )}
        </div>
      )}

      {spinsLeft === 0 && (
        <div className="text-center pt-4">
          <button
            onClick={handleFinish}
            className="px-8 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-2xl shadow-md"
          >
            Hoàn thành lượt chơi
          </button>
        </div>
      )}
    </div>
  );
};
