import React, { useState, useEffect, useRef } from 'react';
import { Heart, Clock, Volume2, HelpCircle, ArrowRight, CheckCircle2, XCircle, Flame, RotateCcw, ArrowLeft, Trophy } from 'lucide-react';
import confetti from 'canvas-confetti';
import { LearningMaterial, LearningItem, GameSessionResult } from '../../types';
import { soundFx } from '../../utils/sound';

interface QuizGameProps {
  material: LearningMaterial;
  onBack: () => void;
  onFinish: (result: GameSessionResult) => void;
}

export const QuizGame: React.FC<QuizGameProps> = ({ material, onBack, onFinish }) => {
  const [items, setItems] = useState<LearningItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [hearts, setHearts] = useState(material.rules.totalHearts || 3);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [timeLeft, setTimeLeft] = useState(material.rules.timeLimitSeconds || 0);
  const [showHint, setShowHint] = useState(false);
  const [shuffledOptions, setShuffledOptions] = useState<string[]>([]);
  const startTimeRef = useRef<number>(Date.now());

  // Initialize and shuffle questions if enabled
  useEffect(() => {
    let list = [...material.items];
    if (material.rules.shuffleQuestions) {
      list = list.sort(() => Math.random() - 0.5);
    }
    setItems(list);
    startTimeRef.current = Date.now();
  }, [material]);

  // Load current question options
  const currentItem = items[currentIndex];

  useEffect(() => {
    if (!currentItem) return;
    let opts = currentItem.options && currentItem.options.length > 0 
      ? [...currentItem.options]
      : [currentItem.answer, 'Lựa chọn A', 'Lựa chọn B', 'Lựa chọn C'];
    
    // Ensure answer is in options
    if (!opts.includes(currentItem.answer)) {
      opts[0] = currentItem.answer;
    }
    // Shuffle options
    setShuffledOptions(opts.sort(() => Math.random() - 0.5));
    setSelectedOption(null);
    setIsAnswered(false);
    setShowHint(false);
    setTimeLeft(material.rules.timeLimitSeconds || 0);
  }, [currentIndex, currentItem, material]);

  // Timer Countdown Logic
  useEffect(() => {
    if (material.rules.timeLimitSeconds <= 0 || isAnswered || !currentItem) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleTimeOut();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [currentIndex, isAnswered, material]);

  const handleTimeOut = () => {
    if (isAnswered) return;
    soundFx.playWrong();
    setIsAnswered(true);
    setSelectedOption('__TIMEOUT__');
    setWrongCount((prev) => prev + 1);
    setCombo(0);

    if (material.rules.mistakeAction === 'lose_heart') {
      const remainingHearts = hearts - 1;
      setHearts(remainingHearts);
      if (remainingHearts <= 0) {
        setTimeout(finishGame, 1200);
      }
    }
  };

  const handleSelectOption = (option: string) => {
    if (isAnswered) return;

    setSelectedOption(option);
    setIsAnswered(true);

    const isCorrect = option.trim().toLowerCase() === currentItem.answer.trim().toLowerCase();

    if (isCorrect) {
      soundFx.playCorrect();
      const newCombo = combo + 1;
      setCombo(newCombo);
      if (newCombo > maxCombo) setMaxCombo(newCombo);

      const bonus = Math.min(newCombo * 2, 20);
      const points = material.rules.pointsPerCorrect + bonus;
      setScore((prev) => prev + points);
      setCorrectCount((prev) => prev + 1);

      // Trigger Confetti
      try {
        confetti({
          particleCount: 35,
          spread: 60,
          origin: { y: 0.7 }
        });
      } catch (e) {}

    } else {
      soundFx.playWrong();
      setCombo(0);
      setWrongCount((prev) => prev + 1);

      if (material.rules.mistakeAction === 'lose_heart') {
        const remainingHearts = hearts - 1;
        setHearts(remainingHearts);
        if (remainingHearts <= 0) {
          setTimeout(finishGame, 1500);
        }
      } else if (material.rules.mistakeAction === 'subtract_score') {
        setScore((prev) => Math.max(0, prev - 5));
      }
    }
  };

  const handleNext = () => {
    if (hearts <= 0) {
      finishGame();
      return;
    }

    if (currentIndex + 1 < items.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      finishGame();
    }
  };

  const finishGame = () => {
    soundFx.playVictory();
    const timeSpent = Math.round((Date.now() - startTimeRef.current) / 1000);
    const totalQ = items.length;
    const accuracy = totalQ > 0 ? (correctCount / totalQ) * 100 : 0;
    
    let stars = 1;
    if (accuracy >= 80) stars = 3;
    else if (accuracy >= 50) stars = 2;

    onFinish({
      materialId: material.id,
      materialTitle: material.title,
      score,
      correctCount,
      wrongCount,
      maxCombo,
      totalQuestions: totalQ,
      timeSpentSeconds: timeSpent,
      stars,
      completedAt: new Date().toISOString(),
    });
  };

  const speakQuestion = () => {
    if (currentItem) {
      soundFx.speak(currentItem.question, material.subject === 'english' ? 'en-US' : 'vi-VN');
    }
  };

  if (!currentItem) return null;

  const isCorrectAnswer = selectedOption?.trim().toLowerCase() === currentItem.answer.trim().toLowerCase();

  return (
    <div id="quiz-game-container" className="max-w-3xl mx-auto p-4 sm:p-6">
      {/* Top Header Controls */}
      <div className="flex items-center justify-between gap-4 mb-6">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-semibold text-slate-700 bg-white hover:bg-slate-100 rounded-xl border border-slate-200 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Thoát</span>
        </button>

        {/* Progress bar info */}
        <div className="flex items-center gap-3">
          <span className="text-sm font-bold text-slate-700">
            Câu {currentIndex + 1} / {items.length}
          </span>
          {combo > 1 && (
            <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500 text-white text-xs font-black shadow-xs animate-bounce">
              <Flame className="w-3.5 h-3.5 fill-white" />
              <span>x{combo} Combo!</span>
            </div>
          )}
        </div>

        {/* Hearts & Score */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            {Array.from({ length: material.rules.totalHearts || 3 }).map((_, idx) => (
              <Heart
                key={idx}
                className={`w-5 h-5 transition-all ${
                  idx < hearts
                    ? 'text-rose-500 fill-rose-500 scale-100'
                    : 'text-slate-300 fill-slate-200 scale-90'
                }`}
              />
            ))}
          </div>
          <div className="px-3 py-1 bg-amber-100 text-amber-900 border border-amber-300 rounded-xl text-sm font-extrabold">
            {score} điểm
          </div>
        </div>
      </div>

      {/* Timer Bar */}
      {material.rules.timeLimitSeconds > 0 && (
        <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden mb-6">
          <div
            className={`h-full transition-all duration-1000 ${
              timeLeft <= 5 ? 'bg-rose-500 animate-pulse' : 'bg-indigo-600'
            }`}
            style={{
              width: `${(timeLeft / material.rules.timeLimitSeconds) * 100}%`,
            }}
          />
        </div>
      )}

      {/* Main Question Card */}
      <div className="bg-white rounded-3xl border-2 border-indigo-100 shadow-md p-6 sm:p-8 mb-6 relative overflow-hidden">
        {/* Category tag */}
        <div className="flex items-center justify-between gap-2 mb-4">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-100 text-indigo-800">
            {currentItem.categoryTag || 'Câu hỏi'}
          </span>
          <div className="flex items-center gap-2">
            {material.rules.enableTTS && (
              <button
                onClick={speakQuestion}
                className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-xl border border-indigo-100 transition-colors"
                title="Đọc câu hỏi"
              >
                <Volume2 className="w-5 h-5" />
              </button>
            )}
            {currentItem.hint && (
              <button
                onClick={() => setShowHint(!showHint)}
                className="flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-amber-800 bg-amber-100 hover:bg-amber-200 rounded-xl transition-colors"
              >
                <HelpCircle className="w-4 h-4" />
                <span>Gợi ý</span>
              </button>
            )}
          </div>
        </div>

        {/* Hint Box */}
        {showHint && currentItem.hint && (
          <div className="mb-4 p-3.5 bg-amber-50 border border-amber-200 rounded-2xl text-xs font-medium text-amber-900 animate-fade-in">
            💡 <strong>Gợi ý:</strong> {currentItem.hint}
          </div>
        )}

        {/* Question Text */}
        <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug mb-6">
          {currentItem.question}
        </h2>

        {/* Option Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
          {shuffledOptions.map((opt, idx) => {
            const isSelected = selectedOption === opt;
            const isCorrect = opt.trim().toLowerCase() === currentItem.answer.trim().toLowerCase();

            let optionStyle = 'bg-slate-50 hover:bg-indigo-50 text-slate-800 border-slate-200 hover:border-indigo-300';

            if (isAnswered) {
              if (isCorrect) {
                optionStyle = 'bg-emerald-500 text-white border-emerald-600 font-bold shadow-md';
              } else if (isSelected && !isCorrect) {
                optionStyle = 'bg-rose-500 text-white border-rose-600 font-bold';
              } else {
                optionStyle = 'bg-slate-100 text-slate-400 border-slate-200 opacity-60';
              }
            }

            return (
              <button
                key={idx}
                disabled={isAnswered}
                onClick={() => handleSelectOption(opt)}
                className={`p-4 rounded-2xl border-2 text-left text-base font-semibold transition-all duration-200 flex items-center justify-between gap-3 ${optionStyle}`}
              >
                <div className="flex items-center gap-3">
                  <span className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs font-bold ${
                    isAnswered && isCorrect ? 'bg-white text-emerald-700' :
                    isAnswered && isSelected ? 'bg-white text-rose-700' : 'bg-white/80 text-slate-700 border'
                  }`}>
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span>{opt}</span>
                </div>

                {isAnswered && isCorrect && <CheckCircle2 className="w-5 h-5 text-white shrink-0" />}
                {isAnswered && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-white shrink-0" />}
              </button>
            );
          })}
        </div>

        {/* Answer Feedback / Explanation Banner */}
        {isAnswered && (
          <div className={`p-4 rounded-2xl border-2 mb-4 animate-fade-in ${
            isCorrectAnswer 
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900' 
              : 'bg-rose-50 border-rose-200 text-rose-900'
          }`}>
            <div className="flex items-start gap-2.5">
              {isCorrectAnswer ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
              )}
              <div>
                <h4 className="font-bold text-sm mb-1">
                  {isCorrectAnswer ? 'Chính xác! Xuất sắc lắm!' : `Chưa đúng rồi! Đáp án đúng là: ${currentItem.answer}`}
                </h4>
                {currentItem.explanation && (
                  <p className="text-xs opacity-90 leading-relaxed">
                    📝 <strong>Giải thích:</strong> {currentItem.explanation}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Action Button: Next Question */}
        {isAnswered && (
          <div className="flex justify-end pt-2">
            <button
              onClick={handleNext}
              className="flex items-center gap-2 px-6 py-3 text-base font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-2xl shadow-md transition-all hover:scale-102 active:scale-98"
            >
              <span>{currentIndex + 1 < items.length ? 'Câu tiếp theo' : 'Xem kết quả'}</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
