import React, { useState } from 'react';
import { X, Plus, Trash2, Sparkles, Save, BookOpen, Clock, Heart, Award, AlertCircle } from 'lucide-react';
import { LearningMaterial, LearningItem, SubjectCategory, TargetGrade, ThemeStyle, MistakeAction } from '../types';

interface MaterialEditorModalProps {
  initialMaterial?: LearningMaterial | null;
  onSave: (material: LearningMaterial) => void;
  onClose: () => void;
  onGenerateWithAi?: (topic: string, subject: SubjectCategory, targetGrade: TargetGrade) => Promise<Partial<LearningMaterial> | null>;
}

export const MaterialEditorModal: React.FC<MaterialEditorModalProps> = ({
  initialMaterial,
  onSave,
  onClose,
  onGenerateWithAi,
}) => {
  const [title, setTitle] = useState(initialMaterial?.title || '');
  const [description, setDescription] = useState(initialMaterial?.description || '');
  const [subject, setSubject] = useState<SubjectCategory>(initialMaterial?.subject || 'english');
  const [targetGrade, setTargetGrade] = useState<TargetGrade>(initialMaterial?.targetGrade || 'grade_3_5');
  const [theme, setTheme] = useState<ThemeStyle>(initialMaterial?.theme || 'playful-pastel');
  
  // Game Rules
  const [timeLimitSeconds, setTimeLimitSeconds] = useState(initialMaterial?.rules.timeLimitSeconds ?? 20);
  const [pointsPerCorrect, setPointsPerCorrect] = useState(initialMaterial?.rules.pointsPerCorrect ?? 10);
  const [totalHearts, setTotalHearts] = useState(initialMaterial?.rules.totalHearts ?? 3);
  const [mistakeAction, setMistakeAction] = useState<MistakeAction>(initialMaterial?.rules.mistakeAction || 'lose_heart');

  // Items
  const [items, setItems] = useState<LearningItem[]>(
    initialMaterial?.items || [
      {
        id: 'item-1',
        question: '',
        answer: '',
        options: ['', '', '', ''],
        hint: '',
        explanation: '',
        categoryTag: 'Từ vựng',
      },
    ]
  );

  // AI Prompt drawer state inside modal
  const [aiTopic, setAiTopic] = useState('');
  const [isAiGenerating, setIsAiGenerating] = useState(false);
  const [aiError, setAiError] = useState('');

  const handleAddItem = () => {
    setItems([
      ...items,
      {
        id: `item-${Date.now()}`,
        question: '',
        answer: '',
        options: ['', '', '', ''],
        hint: '',
        explanation: '',
        categoryTag: 'Từ vựng',
      },
    ]);
  };

  const handleRemoveItem = (index: number) => {
    if (items.length <= 1) return;
    setItems(items.filter((_, i) => i !== index));
  };

  const handleItemChange = (index: number, field: keyof LearningItem, value: any) => {
    const updated = [...items];
    updated[index] = { ...updated[index], [field]: value };
    setItems(updated);
  };

  const handleOptionChange = (itemIndex: number, optionIndex: number, value: string) => {
    const updated = [...items];
    const opts = [...(updated[itemIndex].options || ['', '', '', ''])];
    opts[optionIndex] = value;
    updated[itemIndex].options = opts;
    setItems(updated);
  };

  const handleAiGenerate = async () => {
    if (!aiTopic.trim() || !onGenerateWithAi) return;
    setIsAiGenerating(true);
    setAiError('');

    try {
      const result = await onGenerateWithAi(aiTopic, subject, targetGrade);
      if (result) {
        if (result.title) setTitle(result.title);
        if (result.description) setDescription(result.description);
        if (result.items && result.items.length > 0) {
          setItems(result.items as LearningItem[]);
        }
      }
    } catch (err: any) {
      setAiError(err.message || 'Lỗi khi tạo tự động.');
    } finally {
      setIsAiGenerating(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newMaterial: LearningMaterial = {
      id: initialMaterial?.id || `mat-custom-${Date.now()}`,
      title,
      description,
      subject,
      targetGrade,
      theme,
      rules: {
        timeLimitSeconds: Number(timeLimitSeconds),
        pointsPerCorrect: Number(pointsPerCorrect),
        totalHearts: Number(totalHearts),
        mistakeAction,
        enableSound: true,
        enableTTS: true,
        shuffleQuestions: true,
      },
      items: items.map((it) => ({
        ...it,
        options: it.options && it.options.filter(o => o.trim()).length >= 2 
          ? it.options 
          : [it.answer, 'Lựa chọn khác A', 'Lựa chọn khác B', 'Lựa chọn khác C']
      })),
      createdAt: initialMaterial?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isCustom: true,
    };

    onSave(newMaterial);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden animate-fade-in">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-indigo-600" />
              <span>{initialMaterial ? 'Chỉnh sửa Học liệu' : 'Tạo Học liệu Mới'}</span>
            </h2>
            <p className="text-xs text-slate-500">
              Điền danh sách câu hỏi / từ vựng và thiết lập luật chơi
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-200 rounded-xl transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* AI Generation Quick Bar */}
          {onGenerateWithAi && (
            <div className="p-4 bg-gradient-to-r from-purple-50 to-indigo-50 border border-purple-200 rounded-2xl">
              <div className="flex items-center gap-2 text-xs font-bold text-purple-900 mb-2">
                <Sparkles className="w-4 h-4 text-purple-600" />
                <span>Tạo nội dung tự động bằng AI Gemini:</span>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="VD: Từ vựng Tiếng Anh chủ đề Giáng sinh, Phép chia lớp 3..."
                  value={aiTopic}
                  onChange={(e) => setAiTopic(e.target.value)}
                  className="flex-1 px-3.5 py-2 text-sm bg-white border border-purple-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400"
                />
                <button
                  type="button"
                  disabled={isAiGenerating || !aiTopic.trim()}
                  onClick={handleAiGenerate}
                  className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold text-sm rounded-xl disabled:opacity-50 transition-all shrink-0 flex items-center gap-1.5"
                >
                  {isAiGenerating ? 'Đang tạo...' : 'Tạo bằng AI'}
                </button>
              </div>
              {aiError && <p className="text-xs text-rose-600 mt-1">{aiError}</p>}
            </div>
          )}

          {/* Section 1: Basic Information */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-indigo-900 pb-1 border-b">
              1. Thông tin học liệu
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Tên học liệu <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="VD: Từ vựng Tiếng Anh Lớp 4 - Trái cây"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Môn học
                </label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value as SubjectCategory)}
                  className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="english">Tiếng Anh</option>
                  <option value="math">Toán Học</option>
                  <option value="vietnamese">Tiếng Việt</option>
                  <option value="science">Khoa Học</option>
                  <option value="history">Lịch Sử & Địa Lý</option>
                  <option value="general">Kiến Thức Chung</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Mô tả ngắn
              </label>
              <textarea
                rows={2}
                placeholder="Mô tả mục tiêu và nội dung chính của bộ học liệu..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Đối tượng học sinh
                </label>
                <select
                  value={targetGrade}
                  onChange={(e) => setTargetGrade(e.target.value as TargetGrade)}
                  className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="preschool">Mầm Nho</option>
                  <option value="grade_1_2">Tiểu học (Lớp 1 - 2)</option>
                  <option value="grade_3_5">Tiểu học (Lớp 3 - 5)</option>
                  <option value="middle_school">THCS (Lớp 6 - 9)</option>
                  <option value="high_school">THPT</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Chủ đề giao diện
                </label>
                <select
                  value={theme}
                  onChange={(e) => setTheme(e.target.value as ThemeStyle)}
                  className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="playful-pastel">Trẻ trung Soft Pastel</option>
                  <option value="vibrant-kids">Sôi nổi Vibrant Kids</option>
                  <option value="ocean-blue">Đại dương Ocean Blue</option>
                  <option value="forest-green">Rừng xanh Forest Green</option>
                  <option value="dark-cosmic">Vũ trụ Dark Cosmic</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section 2: Game Rules */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-indigo-900 pb-1 border-b">
              2. Thiết lập luật chơi
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Thời gian/câu (s)
                </label>
                <input
                  type="number"
                  min={0}
                  max={120}
                  value={timeLimitSeconds}
                  onChange={(e) => setTimeLimitSeconds(Number(e.target.value))}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Số tim (mạng)
                </label>
                <input
                  type="number"
                  min={1}
                  max={10}
                  value={totalHearts}
                  onChange={(e) => setTotalHearts(Number(e.target.value))}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Điểm thưởng/câu
                </label>
                <input
                  type="number"
                  min={1}
                  value={pointsPerCorrect}
                  onChange={(e) => setPointsPerCorrect(Number(e.target.value))}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Khi trả lời Sai
                </label>
                <select
                  value={mistakeAction}
                  onChange={(e) => setMistakeAction(e.target.value as MistakeAction)}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl"
                >
                  <option value="lose_heart">Mất 1 Tim</option>
                  <option value="subtract_score">Trừ điểm</option>
                  <option value="explain_retry">Hiện giải thích</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section 3: Question / Vocabulary List */}
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-1 border-b">
              <h3 className="text-sm font-bold uppercase tracking-wider text-indigo-900">
                3. Danh sách câu hỏi/từ vựng ({items.length})
              </h3>
              <button
                type="button"
                onClick={handleAddItem}
                className="flex items-center gap-1 px-3 py-1.5 text-xs font-bold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded-xl border border-indigo-200 transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Thêm câu mới</span>
              </button>
            </div>

            {items.map((item, idx) => (
              <div key={item.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3 relative">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-indigo-800 bg-indigo-100 px-2.5 py-0.5 rounded-lg">
                    Câu #{idx + 1}
                  </span>
                  {items.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveItem(idx)}
                      className="p-1 text-slate-400 hover:text-rose-600 rounded-lg transition-colors"
                      title="Xóa câu này"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">
                      Câu hỏi / Từ vựng / Thuật ngữ
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="VD: Elephant hoặc 7 x 8 = ?"
                      value={item.question}
                      onChange={(e) => handleItemChange(idx, 'question', e.target.value)}
                      className="w-full px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-xl"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">
                      Đáp án đúng
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="VD: Con voi hoặc 56"
                      value={item.answer}
                      onChange={(e) => handleItemChange(idx, 'answer', e.target.value)}
                      className="w-full px-3 py-1.5 text-xs bg-white border border-emerald-300 rounded-xl font-bold text-emerald-900"
                    />
                  </div>
                </div>

                {/* Option choices */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    4 Lựa chọn trắc nghiệm (Tùy chọn):
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[0, 1, 2, 3].map((optIdx) => (
                      <input
                        key={optIdx}
                        type="text"
                        placeholder={`Lựa chọn ${String.fromCharCode(65 + optIdx)}`}
                        value={item.options?.[optIdx] || ''}
                        onChange={(e) => handleOptionChange(idx, optIdx, e.target.value)}
                        className="px-2.5 py-1 text-xs bg-white border border-slate-200 rounded-lg"
                      />
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Gợi ý suy luận (không bắt buộc)..."
                    value={item.hint || ''}
                    onChange={(e) => handleItemChange(idx, 'hint', e.target.value)}
                    className="px-3 py-1 text-xs bg-white border border-slate-200 rounded-xl"
                  />
                  <input
                    type="text"
                    placeholder="Giải thích chi tiết..."
                    value={item.explanation || ''}
                    onChange={(e) => handleItemChange(idx, 'explanation', e.target.value)}
                    className="px-3 py-1 text-xs bg-white border border-slate-200 rounded-xl"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Footer save buttons */}
          <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-3 sticky bottom-0 bg-white p-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="px-6 py-2 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-md transition-all flex items-center gap-1.5"
            >
              <Save className="w-4 h-4" />
              <span>Lưu Học liệu</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
