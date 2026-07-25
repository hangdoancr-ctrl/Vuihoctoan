import React from 'react';
import { Play, Sparkles, Edit3, Printer, Download, Trash2, Heart, Clock, Award, HelpCircle, Layers, Grid2x2, Disc, Mountain } from 'lucide-react';
import { LearningMaterial, PlayMode } from '../types';

interface MaterialCardProps {
  material: LearningMaterial;
  onPlay: (material: LearningMaterial, mode: PlayMode) => void;
  onEdit: (material: LearningMaterial) => void;
  onPrint: (material: LearningMaterial) => void;
  onExport: (material: LearningMaterial) => void;
  onDelete: (id: string) => void;
}

export const MaterialCard: React.FC<MaterialCardProps> = ({
  material,
  onPlay,
  onEdit,
  onPrint,
  onExport,
  onDelete,
}) => {
  const getSubjectBadge = (subject: string) => {
    switch (subject) {
      case 'english':
        return { label: 'Tiếng Anh', color: 'bg-blue-100 text-blue-800 border-blue-200' };
      case 'math':
        return { label: 'Toán Học', color: 'bg-rose-100 text-rose-800 border-rose-200' };
      case 'vietnamese':
        return { label: 'Tiếng Việt', color: 'bg-emerald-100 text-emerald-800 border-emerald-200' };
      case 'science':
        return { label: 'Khoa Học', color: 'bg-purple-100 text-purple-800 border-purple-200' };
      case 'history':
        return { label: 'Lịch Sử & Địa Lý', color: 'bg-amber-100 text-amber-800 border-amber-200' };
      default:
        return { label: 'Kiến Thức Chung', color: 'bg-slate-100 text-slate-800 border-slate-200' };
    }
  };

  const getGradeBadge = (grade: string) => {
    switch (grade) {
      case 'preschool': return 'Mầm Non';
      case 'grade_1_2': return 'Lớp 1 - 2';
      case 'grade_3_5': return 'Lớp 3 - 5';
      case 'middle_school': return 'THCS (Lớp 6-9)';
      case 'high_school': return 'THPT';
      default: return 'Mọi cấp học';
    }
  };

  const subjectMeta = getSubjectBadge(material.subject);

  return (
    <div id={`material-card-${material.id}`} className="group relative bg-white rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between overflow-hidden">
      {/* Top Header Section */}
      <div className="p-5">
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className={`px-2.5 py-1 rounded-lg text-xs font-semibold border ${subjectMeta.color}`}>
              {subjectMeta.label}
            </span>
            <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200">
              {getGradeBadge(material.targetGrade)}
            </span>
            {material.isCustom && (
              <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200">
                Tùy chỉnh
              </span>
            )}
          </div>

          <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity">
            <button
              onClick={() => onEdit(material)}
              title="Chỉnh sửa học liệu"
              className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
            >
              <Edit3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => onPrint(material)}
              title="In / Xuất phiếu học tập"
              className="p-1.5 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
            >
              <Printer className="w-4 h-4" />
            </button>
            <button
              onClick={() => onExport(material)}
              title="Xuất file JSON"
              className="p-1.5 text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-colors"
            >
              <Download className="w-4 h-4" />
            </button>
            {material.isCustom && (
              <button
                onClick={() => onDelete(material.id)}
                title="Xóa học liệu"
                className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Title & Description */}
        <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-2 mb-1.5">
          {material.title}
        </h3>
        <p className="text-xs text-slate-600 line-clamp-2 mb-4">
          {material.description}
        </p>

        {/* Material Details Pills */}
        <div className="flex items-center gap-4 text-xs text-slate-500 font-medium pt-2 border-t border-slate-100">
          <div className="flex items-center gap-1" title="Số câu hỏi">
            <HelpCircle className="w-3.5 h-3.5 text-indigo-500" />
            <span>{material.items.length} câu hỏi/từ</span>
          </div>
          <div className="flex items-center gap-1" title="Thời gian trả lời">
            <Clock className="w-3.5 h-3.5 text-amber-500" />
            <span>{material.rules.timeLimitSeconds > 0 ? `${material.rules.timeLimitSeconds}s/câu` : 'Tự do'}</span>
          </div>
          <div className="flex items-center gap-1" title="Số lượt tim">
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500/20" />
            <span>{material.rules.totalHearts} tim</span>
          </div>
        </div>
      </div>

      {/* Game Mode Launch Buttons */}
      <div className="p-4 bg-slate-50/80 border-t border-slate-100 rounded-b-2xl">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
          Chọn chế độ chơi:
        </p>
        <div className="grid grid-cols-5 gap-1.5">
          {/* Quiz */}
          <button
            onClick={() => onPlay(material, 'quiz')}
            className="flex flex-col items-center justify-center p-2 rounded-xl bg-white hover:bg-indigo-600 text-slate-700 hover:text-white border border-slate-200 hover:border-indigo-600 shadow-2xs transition-all text-center group/btn"
            title="Chơi Trắc Nghiệm"
          >
            <Award className="w-4 h-4 text-indigo-500 group-hover/btn:text-white transition-colors mb-1" />
            <span className="text-[11px] font-semibold leading-tight">Trắc nghiệm</span>
          </button>

          {/* Flashcards */}
          <button
            onClick={() => onPlay(material, 'flashcards')}
            className="flex flex-col items-center justify-center p-2 rounded-xl bg-white hover:bg-emerald-600 text-slate-700 hover:text-white border border-slate-200 hover:border-emerald-600 shadow-2xs transition-all text-center group/btn"
            title="Lật thẻ từ vựng"
          >
            <Layers className="w-4 h-4 text-emerald-500 group-hover/btn:text-white transition-colors mb-1" />
            <span className="text-[11px] font-semibold leading-tight">Lật thẻ</span>
          </button>

          {/* Matching */}
          <button
            onClick={() => onPlay(material, 'matching')}
            className="flex flex-col items-center justify-center p-2 rounded-xl bg-white hover:bg-purple-600 text-slate-700 hover:text-white border border-slate-200 hover:border-purple-600 shadow-2xs transition-all text-center group/btn"
            title="Nối từ / Cặp đôi"
          >
            <Grid2x2 className="w-4 h-4 text-purple-500 group-hover/btn:text-white transition-colors mb-1" />
            <span className="text-[11px] font-semibold leading-tight">Nối từ</span>
          </button>

          {/* Wheel */}
          <button
            onClick={() => onPlay(material, 'wheel')}
            className="flex flex-col items-center justify-center p-2 rounded-xl bg-white hover:bg-amber-500 text-slate-700 hover:text-white border border-slate-200 hover:border-amber-500 shadow-2xs transition-all text-center group/btn"
            title="Vòng quay may mắn"
          >
            <Disc className="w-4 h-4 text-amber-500 group-hover/btn:text-white transition-colors mb-1" />
            <span className="text-[11px] font-semibold leading-tight">Vòng quay</span>
          </button>

          {/* Climb */}
          <button
            onClick={() => onPlay(material, 'climb')}
            className="flex flex-col items-center justify-center p-2 rounded-xl bg-white hover:bg-rose-600 text-slate-700 hover:text-white border border-slate-200 hover:border-rose-600 shadow-2xs transition-all text-center group/btn"
            title="Leo núi chinh phục"
          >
            <Mountain className="w-4 h-4 text-rose-500 group-hover/btn:text-white transition-colors mb-1" />
            <span className="text-[11px] font-semibold leading-tight">Leo núi</span>
          </button>
        </div>
      </div>
    </div>
  );
};
