import React, { useState, useEffect } from 'react';
import { ArrowLeft, CheckCircle2, RotateCcw, Clock, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { LearningMaterial, GameSessionResult } from '../../types';
import { soundFx } from '../../utils/sound';

interface CardTile {
  id: string; // unique tile id
  itemId: string; // reference learning item id
  text: string;
  type: 'question' | 'answer';
  isMatched: boolean;
}

interface MatchingGameProps {
  material: LearningMaterial;
  onBack: () => void;
  onFinish: (result: GameSessionResult) => void;
}

export const MatchingGame: React.FC<MatchingGameProps> = ({ material, onBack, onFinish }) => {
  const [tiles, setTiles] = useState<CardTile[]>([]);
  const [selectedTileId, setSelectedTileId] = useState<string | null>(null);
  const [wrongTileIds, setWrongTileIds] = useState<string[]>([]);
  const [matchesCount, setMatchesCount] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [seconds, setSeconds] = useState(0);

  // Initialize mixed cards
  useEffect(() => {
    const list: CardTile[] = [];
    const sampleItems = material.items.slice(0, 8); // take up to 8 items for clean grid

    sampleItems.forEach((item) => {
      list.push({
        id: `q-${item.id}`,
        itemId: item.id,
        text: item.question,
        type: 'question',
        isMatched: false,
      });
      list.push({
        id: `a-${item.id}`,
        itemId: item.id,
        text: item.answer,
        type: 'answer',
        isMatched: false,
      });
    });

    setTiles(list.sort(() => Math.random() - 0.5));
  }, [material]);

  // Timer
  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleTileClick = (tile: CardTile) => {
    if (tile.isMatched || tile.id === selectedTileId) return;

    soundFx.playFlip();

    if (!selectedTileId) {
      setSelectedTileId(tile.id);
      return;
    }

    // Check pair
    const firstTile = tiles.find((t) => t.id === selectedTileId);
    if (!firstTile) return;

    setAttempts((prev) => prev + 1);

    if (firstTile.itemId === tile.itemId && firstTile.type !== tile.type) {
      // Match!
      soundFx.playCorrect();
      setTiles((prev) =>
        prev.map((t) =>
          t.id === firstTile.id || t.id === tile.id ? { ...t, isMatched: true } : t
        )
      );
      setSelectedTileId(null);
      const newMatches = matchesCount + 1;
      setMatchesCount(newMatches);

      // Check win condition
      if (newMatches === tiles.length / 2) {
        soundFx.playVictory();
        try {
          confetti({ particleCount: 50, spread: 70 });
        } catch (e) {}

        setTimeout(() => {
          onFinish({
            materialId: material.id,
            materialTitle: material.title,
            score: newMatches * 15,
            correctCount: newMatches,
            wrongCount: attempts - newMatches + 1,
            maxCombo: newMatches,
            totalQuestions: tiles.length / 2,
            timeSpentSeconds: seconds,
            stars: seconds < 30 ? 3 : seconds < 60 ? 2 : 1,
            completedAt: new Date().toISOString(),
          });
        }, 1200);
      }
    } else {
      // Wrong match
      soundFx.playWrong();
      setWrongTileIds([firstTile.id, tile.id]);
      setTimeout(() => {
        setWrongTileIds([]);
        setSelectedTileId(null);
      }, 700);
    }
  };

  return (
    <div id="matching-game-container" className="max-w-4xl mx-auto p-4 sm:p-6">
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-4 mb-6">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-semibold text-slate-700 bg-white hover:bg-slate-100 rounded-xl border border-slate-200 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Thoát</span>
        </button>

        <div className="flex items-center gap-4 text-sm font-bold">
          <span className="flex items-center gap-1 text-slate-700">
            <Clock className="w-4 h-4 text-amber-500" />
            {seconds} giây
          </span>
          <span className="text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full">
            Đã nối: {matchesCount} / {tiles.length / 2} cặp
          </span>
        </div>
      </div>

      <p className="text-center text-sm font-semibold text-slate-600 mb-6">
        🎯 Hãy chạm ghép cặp giữa Từ vựng / Câu hỏi (Bên trái) và Ý nghĩa / Đáp án tương ứng!
      </p>

      {/* Grid of tiles */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {tiles.map((tile) => {
          const isSelected = selectedTileId === tile.id;
          const isWrong = wrongTileIds.includes(tile.id);

          let tileStyle = 'bg-white text-slate-800 border-slate-200 hover:border-indigo-400 hover:shadow-md';

          if (tile.isMatched) {
            tileStyle = 'bg-emerald-50 text-emerald-800 border-emerald-300 opacity-60 pointer-events-none';
          } else if (isWrong) {
            tileStyle = 'bg-rose-500 text-white border-rose-600 animate-shake';
          } else if (isSelected) {
            tileStyle = 'bg-indigo-600 text-white border-indigo-700 shadow-lg ring-2 ring-indigo-300';
          }

          return (
            <button
              key={tile.id}
              disabled={tile.isMatched}
              onClick={() => handleTileClick(tile)}
              className={`p-4 rounded-2xl border-2 min-h-[100px] flex items-center justify-center text-center font-bold text-sm sm:text-base transition-all duration-200 relative ${tileStyle}`}
            >
              <span className="line-clamp-3">{tile.text}</span>
              {tile.isMatched && (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 absolute top-2 right-2" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
