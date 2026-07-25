import React from 'react';
import { Trophy, Star, RotateCcw, ArrowLeft, Flame, Clock, CheckCircle2, XCircle, Award } from 'lucide-react';
import { GameSessionResult } from '../types';

interface GameResultModalProps {
  result: GameSessionResult;
  onReplay: () => void;
  onBack: () => void;
}

export const GameResultModal: React.FC<GameResultModalProps> = ({
  result,
  onReplay,
  onBack,
}) => {
  const accuracy = result.totalQuestions > 0
    ? Math.round((result.correctCount / result.totalQuestions) * 100)
    : 0;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl w-full max-w-md p-6 sm:p-8 text-center animate-fade-in relative overflow-hidden">
        {/* Top Decorative Banner */}
        <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-tr from-amber-400 to-amber-200 flex items-center justify-center text-amber-900 shadow-lg shadow-amber-200 mb-4 ring-4 ring-amber-100">
          <Trophy className="w-10 h-10" />
        </div>

        <h2 className="text-2xl font-black text-slate-900 mb-1">
          Hoàn Thành Xuất Sắc!
        </h2>
        <p className="text-xs text-slate-500 font-medium mb-4">
          {result.materialTitle}
        </p>

        {/* Stars */}
        <div className="flex items-center justify-center gap-2 mb-6">
          {[1, 2, 3].map((s) => (
            <Star
              key={s}
              className={`w-8 h-8 transition-all ${
                s <= result.stars
                  ? 'text-amber-400 fill-amber-400 scale-110 drop-shadow-xs'
                  : 'text-slate-200 fill-slate-100'
              }`}
            />
          ))}
        </div>

        {/* Score Card Grid */}
        <div className="grid grid-cols-2 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200 mb-6 text-left">
          <div className="p-2.5 bg-white rounded-xl border border-slate-100 shadow-2xs">
            <span className="text-[11px] font-bold text-slate-400 uppercase block">Tổng điểm</span>
            <span className="text-xl font-black text-indigo-600">{result.score} điểm</span>
          </div>

          <div className="p-2.5 bg-white rounded-xl border border-slate-100 shadow-2xs">
            <span className="text-[11px] font-bold text-slate-400 uppercase block">Độ chính xác</span>
            <span className="text-xl font-black text-emerald-600">{accuracy}%</span>
          </div>

          <div className="p-2.5 bg-white rounded-xl border border-slate-100 shadow-2xs">
            <span className="text-[11px] font-bold text-slate-400 uppercase block">Đúng / Sai</span>
            <span className="text-sm font-bold text-slate-800">
              <span className="text-emerald-600">✓ {result.correctCount}</span> / <span className="text-rose-600">✗ {result.wrongCount}</span>
            </span>
          </div>

          <div className="p-2.5 bg-white rounded-xl border border-slate-100 shadow-2xs">
            <span className="text-[11px] font-bold text-slate-400 uppercase block">Max Combo</span>
            <span className="text-sm font-extrabold text-amber-600 flex items-center gap-1">
              <Flame className="w-4 h-4 fill-amber-500" />
              <span>x{result.maxCombo}</span>
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-center gap-3">
          <button
            onClick={onBack}
            className="flex-1 py-3 px-4 text-sm font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-2xl transition-colors"
          >
            Về Danh Mục
          </button>

          <button
            onClick={onReplay}
            className="flex-1 py-3 px-4 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-2xl shadow-md transition-all flex items-center justify-center gap-1.5"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Chơi Lại</span>
          </button>
        </div>
      </div>
    </div>
  );
};
