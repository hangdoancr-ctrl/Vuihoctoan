import React, { useState } from 'react';
import { RotateCw, Volume2, CheckCircle, XCircle, ArrowLeft, ArrowRight, Shuffle, Sparkles, Award } from 'lucide-react';
import { LearningMaterial, LearningItem, GameSessionResult } from '../../types';
import { soundFx } from '../../utils/sound';

interface FlashcardsGameProps {
  material: LearningMaterial;
  onBack: () => void;
  onFinish: (result: GameSessionResult) => void;
}

export const FlashcardsGame: React.FC<FlashcardsGameProps> = ({ material, onBack, onFinish }) => {
  const [items, setItems] = useState<LearningItem[]>(material.items);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [masteredIds, setMasteredIds] = useState<string[]>([]);
  const [needsReviewIds, setNeedsReviewIds] = useState<string[]>([]);

  const currentItem = items[currentIndex];

  const handleFlip = () => {
    soundFx.playFlip();
    setIsFlipped(!isFlipped);
  };

  const handleMarkMastered = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!currentItem) return;
    soundFx.playCorrect();

    if (!masteredIds.includes(currentItem.id)) {
      setMasteredIds([...masteredIds, currentItem.id]);
      setNeedsReviewIds(needsReviewIds.filter((id) => id !== currentItem.id));
    }
    handleNext();
  };

  const handleMarkReview = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!currentItem) return;
    soundFx.playWrong();

    if (!needsReviewIds.includes(currentItem.id)) {
      setNeedsReviewIds([...needsReviewIds, currentItem.id]);
      setMasteredIds(masteredIds.filter((id) => id !== currentItem.id));
    }
    handleNext();
  };

  const handleNext = () => {
    setIsFlipped(false);
    if (currentIndex + 1 < items.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      finishGame();
    }
  };

  const handlePrev = () => {
    setIsFlipped(false);
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleShuffle = () => {
    soundFx.playFlip();
    setItems([...items].sort(() => Math.random() - 0.5));
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const speak = (e: React.MouseEvent, text: string) => {
    e.stopPropagation();
    soundFx.speak(text, material.subject === 'english' ? 'en-US' : 'vi-VN');
  };

  const finishGame = () => {
    soundFx.playVictory();
    onFinish({
      materialId: material.id,
      materialTitle: material.title,
      score: masteredIds.length * 10,
      correctCount: masteredIds.length,
      wrongCount: needsReviewIds.length,
      maxCombo: masteredIds.length,
      totalQuestions: items.length,
      timeSpentSeconds: 60,
      stars: masteredIds.length === items.length ? 3 : masteredIds.length >= items.length / 2 ? 2 : 1,
      completedAt: new Date().toISOString(),
    });
  };

  if (!currentItem) return null;

  return (
    <div id="flashcard-game-container" className="max-w-2xl mx-auto p-4 sm:p-6">
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-4 mb-6">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-semibold text-slate-700 bg-white hover:bg-slate-100 rounded-xl border border-slate-200 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Thoát</span>
        </button>

        <div className="text-sm font-extrabold text-slate-800">
          Thẻ {currentIndex + 1} / {items.length}
        </div>

        <button
          onClick={handleShuffle}
          className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded-xl border border-indigo-200 transition-colors"
        >
          <Shuffle className="w-4 h-4" />
          <span>Xáo trộn</span>
        </button>
      </div>

      {/* Progress Pills */}
      <div className="flex items-center justify-between text-xs font-bold mb-4 px-2">
        <span className="text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full">
          ✅ Đã thuộc: {masteredIds.length}
        </span>
        <span className="text-amber-700 bg-amber-100 px-3 py-1 rounded-full">
          ⚠️ Cần ôn lại: {needsReviewIds.length}
        </span>
      </div>

      {/* 3D Interactive Flip Card */}
      <div className="perspective-1000 mb-8">
        <div
          onClick={handleFlip}
          className={`w-full min-h-[340px] rounded-3xl cursor-pointer p-8 flex flex-col justify-between border-2 transition-transform duration-500 transform-gpu shadow-md relative ${
            isFlipped
              ? 'bg-gradient-to-br from-indigo-900 to-purple-900 text-white border-indigo-700'
              : 'bg-white text-slate-900 border-indigo-100'
          }`}
        >
          {/* Card Top Header */}
          <div className="flex items-center justify-between">
            <span className={`text-xs font-bold px-3 py-1 rounded-full ${
              isFlipped ? 'bg-white/20 text-indigo-100' : 'bg-indigo-100 text-indigo-800'
            }`}>
              {currentItem.categoryTag || 'Từ vựng / Khái niệm'}
            </span>

            <div className="flex items-center gap-2">
              <button
                onClick={(e) => speak(e, isFlipped ? currentItem.answer : currentItem.question)}
                className={`p-2 rounded-xl border transition-colors ${
                  isFlipped ? 'bg-white/10 hover:bg-white/20 text-white border-white/20' : 'bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border-indigo-200'
                }`}
                title="Nghe phát âm"
              >
                <Volume2 className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Card Content Center */}
          <div className="my-auto text-center py-6">
            <p className="text-xs uppercase tracking-widest font-bold mb-2 opacity-70">
              {isFlipped ? 'MẶT SAU (Ý NGHĨA / ĐÁP ÁN)' : 'MẶT TRƯỚC (CÂU HỎI / TỪ VỰNG)'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-black leading-snug">
              {isFlipped ? currentItem.answer : currentItem.question}
            </h2>

            {isFlipped && currentItem.explanation && (
              <p className="text-xs mt-4 opacity-90 italic max-w-md mx-auto">
                💡 {currentItem.explanation}
              </p>
            )}
          </div>

          {/* Card Bottom Flip Indicator */}
          <div className="flex items-center justify-center gap-1.5 text-xs font-semibold opacity-70">
            <RotateCw className="w-4 h-4 animate-spin-slow" />
            <span>Chạm thẻ để lật mặt xem đáp án</span>
          </div>
        </div>
      </div>

      {/* Review Actions */}
      <div className="flex items-center justify-between gap-3">
        <button
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className="flex items-center gap-1.5 px-4 py-3 text-sm font-semibold text-slate-700 bg-white hover:bg-slate-100 disabled:opacity-40 rounded-2xl border border-slate-200 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Trước</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={handleMarkReview}
            className="flex items-center gap-1.5 px-4 py-3 text-sm font-bold text-amber-800 bg-amber-100 hover:bg-amber-200 rounded-2xl border border-amber-300 transition-all hover:scale-102"
          >
            <XCircle className="w-4 h-4 text-amber-600" />
            <span>Cần ôn lại</span>
          </button>

          <button
            onClick={handleMarkMastered}
            className="flex items-center gap-1.5 px-4 py-3 text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-2xl shadow-sm transition-all hover:scale-102"
          >
            <CheckCircle className="w-4 h-4 text-white" />
            <span>Đã thuộc</span>
          </button>
        </div>

        <button
          onClick={handleNext}
          className="flex items-center gap-1.5 px-4 py-3 text-sm font-semibold text-slate-700 bg-white hover:bg-slate-100 rounded-2xl border border-slate-200 transition-colors"
        >
          <span>{currentIndex + 1 < items.length ? 'Sau' : 'Xong'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
