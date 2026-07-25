import React, { useState, useEffect } from 'react';
import { Search, Plus, Sparkles, Filter, BookOpen, Download, Upload, Trophy, Layers, CheckCircle2, RotateCcw } from 'lucide-react';
import { LearningMaterial, PlayMode, GameSessionResult, SubjectCategory, TargetGrade } from './types';
import { DEFAULT_MATERIALS } from './data/defaultMaterials';
import { Navbar } from './components/Navbar';
import { MaterialCard } from './components/MaterialCard';
import { QuizGame } from './components/gameModes/QuizGame';
import { FlashcardsGame } from './components/gameModes/FlashcardsGame';
import { MatchingGame } from './components/gameModes/MatchingGame';
import { WheelGame } from './components/gameModes/WheelGame';
import { ClimbingGame } from './components/gameModes/ClimbingGame';
import { MaterialEditorModal } from './components/MaterialEditorModal';
import { PrintWorksheetModal } from './components/PrintWorksheetModal';
import { GameResultModal } from './components/GameResultModal';
import { AiGeneratorModal } from './components/AiGeneratorModal';
import { StatsModal } from './components/StatsModal';
import { ThemeWrapper } from './components/ThemeWrapper';

const LOCAL_STORAGE_KEY = 'educational_materials_v1';
const RESULTS_STORAGE_KEY = 'educational_game_results_v1';

export default function App() {
  const [materials, setMaterials] = useState<LearningMaterial[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      return saved ? JSON.parse(saved) : DEFAULT_MATERIALS;
    } catch (e) {
      return DEFAULT_MATERIALS;
    }
  });

  const [gameResults, setGameResults] = useState<GameSessionResult[]>(() => {
    try {
      const saved = localStorage.getItem(RESULTS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubject, setSelectedSubject] = useState<string>('all');
  const [selectedGrade, setSelectedGrade] = useState<string>('all');

  // Active Game State
  const [activeMaterial, setActiveMaterial] = useState<LearningMaterial | null>(null);
  const [activeGameMode, setActiveGameMode] = useState<PlayMode | null>(null);
  const [activeResult, setActiveResult] = useState<GameSessionResult | null>(null);

  // Modals
  const [editingMaterial, setEditingMaterial] = useState<LearningMaterial | null | 'NEW'>(null);
  const [printingMaterial, setPrintingMaterial] = useState<LearningMaterial | null>(null);
  const [showAiModal, setShowAiModal] = useState(false);
  const [showStatsModal, setShowStatsModal] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Sync to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(materials));
    } catch (e) {
      console.warn('LocalStorage save error:', e);
    }
  }, [materials]);

  useEffect(() => {
    try {
      localStorage.setItem(RESULTS_STORAGE_KEY, JSON.stringify(gameResults));
    } catch (e) {
      console.warn('LocalStorage save error:', e);
    }
  }, [gameResults]);

  // Handle Material Actions
  const handleSaveMaterial = (material: LearningMaterial) => {
    setMaterials((prev) => {
      const exists = prev.some((m) => m.id === material.id);
      if (exists) {
        return prev.map((m) => (m.id === material.id ? material : m));
      }
      return [material, ...prev];
    });
    setEditingMaterial(null);
  };

  const handleDeleteMaterial = (id: string) => {
    if (confirm('Bạn có chắc chắn muốn xóa học liệu này?')) {
      setMaterials((prev) => prev.filter((m) => m.id !== id));
    }
  };

  const handleExportJson = (material: LearningMaterial) => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(material, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `hoc_lieu_${material.title.replace(/\s+/g, '_')}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const imported = JSON.parse(event.target?.result as string);
        if (imported.title && Array.isArray(imported.items)) {
          const newMat: LearningMaterial = {
            ...imported,
            id: `mat-import-${Date.now()}`,
            isCustom: true,
          };
          setMaterials((prev) => [newMat, ...prev]);
          alert(`Đã nhập thành công học liệu: "${newMat.title}"!`);
        } else {
          alert('File JSON không đúng cấu trúc học liệu.');
        }
      } catch (err) {
        alert('Lỗi khi đọc file JSON.');
      }
    };
    reader.readAsText(file);
  };

  // AI Generator Call via Server API
  const handleGenerateMaterialWithAi = async (
    topic: string,
    subject: SubjectCategory,
    targetGrade: TargetGrade,
    itemCount: number = 8
  ): Promise<LearningMaterial | null> => {
    try {
      const res = await fetch('/api/generate-material', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, subject, targetGrade, itemCount }),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || 'Lỗi khi gọi API AI.');
      }

      const data = await res.json();

      const newMaterial: LearningMaterial = {
        id: `mat-ai-${Date.now()}`,
        title: data.title,
        description: data.description,
        subject,
        targetGrade,
        theme: 'vibrant-kids',
        rules: {
          timeLimitSeconds: 20,
          pointsPerCorrect: 10,
          mistakeAction: 'lose_heart',
          totalHearts: 3,
          enableSound: true,
          enableTTS: true,
          shuffleQuestions: true,
        },
        items: data.items,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        author: 'Trợ lý AI Gemini',
        isCustom: true,
      };

      setMaterials((prev) => [newMaterial, ...prev]);
      return newMaterial;
    } catch (err: any) {
      console.error('AI error:', err);
      throw err;
    }
  };

  // Filter Logic
  const filteredMaterials = materials.filter((m) => {
    const matchesSearch =
      m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSubject = selectedSubject === 'all' || m.subject === selectedSubject;
    const matchesGrade = selectedGrade === 'all' || m.targetGrade === selectedGrade;
    return matchesSearch && matchesSubject && matchesGrade;
  });

  // Handle Game Finish
  const handleGameFinish = (result: GameSessionResult) => {
    setGameResults((prev) => [...prev, result]);
    setActiveResult(result);
  };

  const handleResetToDefault = () => {
    if (confirm('Khôi phục danh sách học liệu mặc định ban đầu?')) {
      setMaterials(DEFAULT_MATERIALS);
      localStorage.removeItem(LOCAL_STORAGE_KEY);
    }
  };

  return (
    <ThemeWrapper theme={activeMaterial?.theme || 'playful-pastel'} className="min-h-screen flex flex-col font-sans">
      {/* Navbar */}
      <Navbar
        onOpenCreate={() => setEditingMaterial('NEW')}
        onOpenAiGenerator={() => setShowAiModal(true)}
        onOpenStats={() => setShowStatsModal(true)}
        soundEnabled={soundEnabled}
        setSoundEnabled={setSoundEnabled}
        totalSavedMaterials={materials.length}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 lg:px-8 py-6">
        {/* If Active Game Mode */}
        {activeMaterial && activeGameMode ? (
          <div>
            {activeGameMode === 'quiz' && (
              <QuizGame
                material={activeMaterial}
                onBack={() => {
                  setActiveMaterial(null);
                  setActiveGameMode(null);
                }}
                onFinish={handleGameFinish}
              />
            )}
            {activeGameMode === 'flashcards' && (
              <FlashcardsGame
                material={activeMaterial}
                onBack={() => {
                  setActiveMaterial(null);
                  setActiveGameMode(null);
                }}
                onFinish={handleGameFinish}
              />
            )}
            {activeGameMode === 'matching' && (
              <MatchingGame
                material={activeMaterial}
                onBack={() => {
                  setActiveMaterial(null);
                  setActiveGameMode(null);
                }}
                onFinish={handleGameFinish}
              />
            )}
            {activeGameMode === 'wheel' && (
              <WheelGame
                material={activeMaterial}
                onBack={() => {
                  setActiveMaterial(null);
                  setActiveGameMode(null);
                }}
                onFinish={handleGameFinish}
              />
            )}
            {activeGameMode === 'climb' && (
              <ClimbingGame
                material={activeMaterial}
                onBack={() => {
                  setActiveMaterial(null);
                  setActiveGameMode(null);
                }}
                onFinish={handleGameFinish}
              />
            )}
          </div>
        ) : (
          /* Main Learning Hub Dashboard View */
          <div>
            {/* Hero / Filter Section */}
            <div className="bg-white/80 backdrop-blur-md rounded-3xl border border-indigo-100 p-6 sm:p-8 shadow-xs mb-8">
              <div className="max-w-3xl mb-6">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-extrabold bg-indigo-100 text-indigo-800 mb-2">
                  ✨ Kho Học Liệu Điện Tử Tương Tác
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-snug">
                  Học Mà Chơi - Sáng Tạo Bài Học Tương Tác Cùng AI
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Lựa chọn học liệu có sẵn hoặc thiết lập câu hỏi, luật chơi, giao diện riêng cho lớp học của bạn!
                </p>
              </div>

              {/* Search & Filters */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                {/* Search Bar */}
                <div className="md:col-span-5 relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Tìm kiếm học liệu, từ vựng, chủ đề..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
                  />
                </div>

                {/* Subject Selector */}
                <div className="md:col-span-4">
                  <select
                    value={selectedSubject}
                    onChange={(e) => setSelectedSubject(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="all">📚 Tất cả môn học</option>
                    <option value="english">🇬🇧 Tiếng Anh</option>
                    <option value="math">📐 Toán Học</option>
                    <option value="vietnamese">🇻🇳 Tiếng Việt</option>
                    <option value="science">🔬 Khoa Học & Tự Nhiên</option>
                    <option value="history">📜 Lịch Sử & Địa Lý</option>
                  </select>
                </div>

                {/* Grade Selector */}
                <div className="md:col-span-3">
                  <select
                    value={selectedGrade}
                    onChange={(e) => setSelectedGrade(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="all">🎓 Tất cả cấp học</option>
                    <option value="preschool">Mầm Non</option>
                    <option value="grade_1_2">Tiểu Học (Lớp 1-2)</option>
                    <option value="grade_3_5">Tiểu Học (Lớp 3-5)</option>
                    <option value="middle_school">THCS (Lớp 6-9)</option>
                  </select>
                </div>
              </div>

              {/* Utility actions: Import JSON / Reset */}
              <div className="flex items-center justify-between gap-2 mt-4 pt-4 border-t border-slate-100 text-xs text-slate-500">
                <div className="flex items-center gap-3">
                  <label className="flex items-center gap-1.5 cursor-pointer text-indigo-700 font-semibold hover:underline">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Nhập file JSON học liệu</span>
                    <input
                      type="file"
                      accept=".json"
                      onChange={handleImportJson}
                      className="hidden"
                    />
                  </label>
                </div>

                <button
                  onClick={handleResetToDefault}
                  className="text-slate-400 hover:text-slate-600 transition-colors"
                  title="Khôi phục dữ liệu ban đầu"
                >
                  Reset học liệu mẫu
                </button>
              </div>
            </div>

            {/* Material Grid */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-indigo-600" />
                  <span>Danh Sách Học Liệu ({filteredMaterials.length})</span>
                </h3>
              </div>

              {filteredMaterials.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-3xl border border-slate-200 p-8">
                  <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                  <h4 className="text-base font-bold text-slate-700 mb-1">
                    Không tìm thấy học liệu phù hợp
                  </h4>
                  <p className="text-xs text-slate-500 mb-4 max-w-sm mx-auto">
                    Hãy thử tìm kiếm với từ khóa khác hoặc bấm nút dưới đây để nhờ AI tạo tự động!
                  </p>
                  <button
                    onClick={() => setShowAiModal(true)}
                    className="px-5 py-2.5 bg-purple-600 hover:bg-purple-700 text-white font-semibold text-sm rounded-xl shadow-xs transition-all inline-flex items-center gap-2"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Tạo học liệu bằng AI</span>
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredMaterials.map((mat) => (
                    <MaterialCard
                      key={mat.id}
                      material={mat}
                      onPlay={(m, mode) => {
                        setActiveMaterial(m);
                        setActiveGameMode(mode);
                      }}
                      onEdit={(m) => setEditingMaterial(m)}
                      onPrint={(m) => setPrintingMaterial(m)}
                      onExport={handleExportJson}
                      onDelete={handleDeleteMaterial}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Editor Modal */}
      {editingMaterial && (
        <MaterialEditorModal
          initialMaterial={editingMaterial === 'NEW' ? null : editingMaterial}
          onSave={handleSaveMaterial}
          onClose={() => setEditingMaterial(null)}
          onGenerateWithAi={async (topic, subject, grade) => {
            const res = await handleGenerateMaterialWithAi(topic, subject, grade);
            return res;
          }}
        />
      )}

      {/* Print Worksheet Modal */}
      {printingMaterial && (
        <PrintWorksheetModal
          material={printingMaterial}
          onClose={() => setPrintingMaterial(null)}
        />
      )}

      {/* Game Result Modal */}
      {activeResult && (
        <GameResultModal
          result={activeResult}
          onReplay={() => {
            setActiveResult(null);
          }}
          onBack={() => {
            setActiveResult(null);
            setActiveMaterial(null);
            setActiveGameMode(null);
          }}
        />
      )}

      {/* AI Generator Modal */}
      {showAiModal && (
        <AiGeneratorModal
          onGenerate={async (topic, subject, grade, count) => {
            const result = await handleGenerateMaterialWithAi(topic, subject, grade, count);
            return result;
          }}
          onClose={() => setShowAiModal(false)}
        />
      )}

      {/* Stats Modal */}
      {showStatsModal && (
        <StatsModal
          results={gameResults}
          onClose={() => setShowStatsModal(false)}
        />
      )}
    </ThemeWrapper>
  );
}
