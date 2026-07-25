import React from 'react';
import { X, Trophy, Star, Award, Flame, CheckCircle, Zap } from 'lucide-react';
import { GameSessionResult } from '../types';

interface StatsModalProps {
  results: GameSessionResult[];
  onClose: () => void;
}

export const StatsModal: React.FC<StatsModalProps> = ({ results, onClose }) => {
  const totalGames = results.length;
  const totalScore = results.reduce((acc, curr) => acc + curr.score, 0);
  const totalStars = results.reduce((acc, curr) => acc + curr.stars, 0);
  const totalCorrect = results.reduce((acc, curr) => acc + curr.correctCount, 0);
  const maxComboEver = results.reduce((acc, curr) => Math.max(acc, curr.maxCombo), 0);

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl w-full max-w-lg p-6 sm:p-8 animate-fade-in relative">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-6">
          <div className="flex items-center gap-2">
            <Trophy className="w-6 h-6 text-amber-500" />
            <h2 className="text-xl font-black text-slate-900">Bảng Thành Tích Học Tập</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-xl transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Highlight Stats Cards */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-2xl">
            <span className="text-xs font-bold text-amber-800 uppercase block mb-1">Tổng điểm tích lũy</span>
            <span className="text-2xl font-black text-amber-900">{totalScore}</span>
          </div>

          <div className="p-3.5 bg-purple-50 border border-purple-200 rounded-2xl">
            <span className="text-xs font-bold text-purple-800 uppercase block mb-1">Số sao ⭐ thu thập</span>
            <span className="text-2xl font-black text-purple-900">{totalStars} ⭐</span>
          </div>

          <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-2xl">
            <span className="text-xs font-bold text-emerald-800 uppercase block mb-1">Lượt chơi hoàn thành</span>
            <span className="text-2xl font-black text-emerald-900">{totalGames} bài</span>
          </div>

          <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-2xl">
            <span className="text-xs font-bold text-rose-800 uppercase block mb-1">Chuỗi Combo cao nhất</span>
            <span className="text-2xl font-black text-rose-900">🔥 x{maxComboEver}</span>
          </div>
        </div>

        {/* History List */}
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
          Nhật ký các lượt chơi gần đây:
        </h3>

        <div className="max-h-48 overflow-y-auto space-y-2 pr-1 mb-6">
          {results.length === 0 ? (
            <p className="text-xs text-slate-400 italic text-center py-4">
              Chưa có lượt chơi nào. Hãy tham gia thử sức ngay nhé!
            </p>
          ) : (
            results.slice().reverse().map((res, idx) => (
              <div key={idx} className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between gap-2 text-xs">
                <div>
                  <h4 className="font-bold text-slate-800 truncate max-w-[200px]">{res.materialTitle}</h4>
                  <span className="text-[10px] text-slate-400">
                    {new Date(res.completedAt).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                <div className="text-right">
                  <span className="font-extrabold text-indigo-700 block">+{res.score} điểm</span>
                  <span className="text-[10px] font-bold text-amber-600">{'⭐'.repeat(res.stars)}</span>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="text-center">
          <button
            onClick={onClose}
            className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-sm"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  );
};
