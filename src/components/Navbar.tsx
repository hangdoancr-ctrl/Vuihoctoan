import React from 'react';
import { Sparkles, Plus, Volume2, VolumeX, BookOpen, Trophy, HelpCircle } from 'lucide-react';
import { soundFx } from '../utils/sound';

interface NavbarProps {
  onOpenCreate: () => void;
  onOpenAiGenerator: () => void;
  onOpenStats: () => void;
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
  totalSavedMaterials: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenCreate,
  onOpenAiGenerator,
  onOpenStats,
  soundEnabled,
  setSoundEnabled,
  totalSavedMaterials
}) => {
  const toggleSound = () => {
    const nextState = !soundEnabled;
    soundFx.enabled = nextState;
    setSoundEnabled(nextState);
    if (nextState) soundFx.playCorrect();
  };

  return (
    <header id="main-navbar" className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-indigo-100 shadow-xs px-4 lg:px-8 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-600 via-violet-600 to-fuchsia-500 flex items-center justify-center text-white shadow-md shadow-indigo-200 ring-2 ring-indigo-300/50">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-700 via-purple-700 to-pink-600 bg-clip-text text-transparent">
                Học Liệu Số Tương Tác
              </h1>
              <span className="hidden sm:inline-block px-2 py-0.5 text-xs font-semibold bg-indigo-100 text-indigo-800 rounded-full">
                Interactive Edu
              </span>
            </div>
            <p className="text-xs text-slate-500 hidden md:block">
              Hệ thống tạo & chơi game học tập cho giáo viên và học sinh
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Sound FX Toggle */}
          <button
            id="btn-toggle-sound"
            onClick={toggleSound}
            title={soundEnabled ? "Tắt âm thanh" : "Bật âm thanh"}
            className={`p-2.5 rounded-xl border transition-all flex items-center justify-center ${
              soundEnabled
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                : 'bg-slate-100 text-slate-500 border-slate-200 hover:bg-slate-200'
            }`}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* Stats Button */}
          <button
            id="btn-open-stats"
            onClick={onOpenStats}
            className="hidden sm:flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl border border-slate-200 transition-colors"
          >
            <Trophy className="w-4 h-4 text-amber-500" />
            <span>Thành tích</span>
          </button>

          {/* AI Generator Button */}
          <button
            id="btn-open-ai-generator"
            onClick={onOpenAiGenerator}
            className="flex items-center gap-1.5 px-3.5 py-2 text-sm font-semibold text-purple-900 bg-purple-100 hover:bg-purple-200 border border-purple-300 rounded-xl shadow-xs transition-all ring-1 ring-purple-300/50 hover:scale-102"
          >
            <Sparkles className="w-4 h-4 text-purple-600 animate-pulse" />
            <span className="hidden xs:inline">Tạo bằng</span> AI Gemini
          </button>

          {/* Create Material Button */}
          <button
            id="btn-open-create-material"
            onClick={onOpenCreate}
            className="flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-sm shadow-indigo-200 transition-all hover:scale-102 active:scale-98"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            <span className="hidden sm:inline">Thêm học liệu mới</span>
            <span className="sm:hidden">Tạo mới</span>
          </button>
        </div>
      </div>
    </header>
  );
};
