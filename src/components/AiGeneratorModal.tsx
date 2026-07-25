import React, { useState } from 'react';
import { X, Sparkles, BookOpen, Layers, CheckCircle } from 'lucide-react';
import { LearningMaterial, SubjectCategory, TargetGrade } from '../types';

interface AiGeneratorModalProps {
  onGenerate: (topic: string, subject: SubjectCategory, targetGrade: TargetGrade, itemCount: number) => Promise<LearningMaterial | null>;
  onClose: () => void;
}

export const AiGeneratorModal: React.FC<AiGeneratorModalProps> = ({ onGenerate, onClose }) => {
  const [topic, setTopic] = useState('');
  const [subject, setSubject] = useState<SubjectCategory>('english');
  const [targetGrade, setTargetGrade] = useState<TargetGrade>('grade_3_5');
  const [itemCount, setItemCount] = useState(8);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const quickTopics = [
    { title: 'Từ vựng Tiếng Anh Lớp 4: Món ăn & Đồ uống', subject: 'english', grade: 'grade_3_5' },
    { title: 'Phép nhân & Phép chia nhẩm Lớp 3', subject: 'math', grade: 'grade_3_5' },
    { title: 'Chính tả & Từ trái nghĩa Tiếng Việt', subject: 'vietnamese', grade: 'grade_1_2' },
    { title: 'Hệ Mặt Trời & Các hành tinh', subject: 'science', grade: 'grade_3_5' },
    { title: 'Lịch sử Cố đô & Lãnh tụ Việt Nam', subject: 'history', grade: 'middle_school' },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;

    setLoading(true);
    setError('');

    try {
      const result = await onGenerate(topic, subject, targetGrade, itemCount);
      if (result) {
        onClose();
      }
    } catch (err: any) {
      setError(err.message || 'Lỗi khi tạo học liệu bằng AI.');
    } finally {
      setLoading(false);
    }
  };

  const applyQuickTopic = (item: typeof quickTopics[0]) => {
    setTopic(item.title);
    setSubject(item.subject as SubjectCategory);
    setTargetGrade(item.grade as TargetGrade);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl w-full max-w-lg p-6 sm:p-8 animate-fade-in relative overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center">
              <Sparkles className="w-4 h-4 animate-pulse" />
            </div>
            <h2 className="text-lg font-extrabold text-slate-900">
              Trợ lý AI Gemini Tạo Học Liệu
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-xl transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Topics */}
        <div className="mb-4">
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
            Gợi ý chủ đề nhanh:
          </label>
          <div className="flex flex-wrap gap-1.5">
            {quickTopics.map((item, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => applyQuickTopic(item)}
                className="text-xs px-2.5 py-1 bg-slate-100 hover:bg-purple-100 hover:text-purple-900 text-slate-700 rounded-lg transition-colors text-left"
              >
                + {item.title}
              </button>
            ))}
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Nhập chủ đề bài học / từ vựng <span className="text-rose-500">*</span>
            </label>
            <textarea
              required
              rows={2}
              placeholder="VD: Từ vựng Tiếng Anh chủ đề các môn thể thao, Phép cộng có nhớ trong phạm vi 100..."
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-purple-400"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Môn học
              </label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value as SubjectCategory)}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl"
              >
                <option value="english">Tiếng Anh</option>
                <option value="math">Toán Học</option>
                <option value="vietnamese">Tiếng Việt</option>
                <option value="science">Khoa Học</option>
                <option value="history">Lịch Sử & Địa Lý</option>
                <option value="general">Kiến Thức Chung</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Số câu hỏi
              </label>
              <select
                value={itemCount}
                onChange={(e) => setItemCount(Number(e.target.value))}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl"
              >
                <option value={5}>5 câu</option>
                <option value={8}>8 câu (Khuyên dùng)</option>
                <option value={10}>10 câu</option>
                <option value={12}>12 câu</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Cấp học đối tượng
            </label>
            <select
              value={targetGrade}
              onChange={(e) => setTargetGrade(e.target.value as TargetGrade)}
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl"
            >
              <option value="preschool">Mầm Non</option>
              <option value="grade_1_2">Tiểu học (Lớp 1 - 2)</option>
              <option value="grade_3_5">Tiểu học (Lớp 3 - 5)</option>
              <option value="middle_school">THCS (Lớp 6 - 9)</option>
              <option value="high_school">THPT</option>
            </select>
          </div>

          {error && <p className="text-xs text-rose-600 bg-rose-50 p-2.5 rounded-xl border border-rose-200">{error}</p>}

          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-semibold text-slate-700 bg-slate-100 rounded-xl"
            >
              Hủy
            </button>
            <button
              type="submit"
              disabled={loading || !topic.trim()}
              className="px-6 py-2 text-sm font-bold text-white bg-purple-600 hover:bg-purple-700 disabled:opacity-50 rounded-xl shadow-md transition-all flex items-center gap-1.5"
            >
              <Sparkles className="w-4 h-4" />
              <span>{loading ? 'Đang soạn câu hỏi...' : 'Tạo Tự Động'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
