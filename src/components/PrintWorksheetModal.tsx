import React, { useState } from 'react';
import { X, Printer, Download, BookOpen, CheckSquare, Eye, EyeOff } from 'lucide-react';
import { LearningMaterial } from '../types';

interface PrintWorksheetModalProps {
  material: LearningMaterial;
  onClose: () => void;
}

export const PrintWorksheetModal: React.FC<PrintWorksheetModalProps> = ({ material, onClose }) => {
  const [showAnswerKey, setShowAnswerKey] = useState(true);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl w-full max-w-3xl max-h-[92vh] flex flex-col overflow-hidden animate-fade-in print:shadow-none print:border-none print:max-h-none">
        {/* Modal Header (Hidden on Print) */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50 print:hidden">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <Printer className="w-5 h-5 text-indigo-600" />
              <span>In Phiếu Học Tập & Đáp Án</span>
            </h2>
            <p className="text-xs text-slate-500">
              Xuất bản in đẹp mắt cho học sinh làm bài trên giấy
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowAnswerKey(!showAnswerKey)}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border rounded-xl hover:bg-slate-100 transition-colors"
            >
              {showAnswerKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              <span>{showAnswerKey ? 'Ẩn đáp án' : 'Hiện đáp án'}</span>
            </button>

            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-4 py-1.5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-all shadow-xs"
            >
              <Printer className="w-4 h-4" />
              <span>In phiếu ngay</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-slate-600 rounded-xl transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Paper View */}
        <div className="flex-1 overflow-y-auto p-8 sm:p-10 bg-white print:p-0 font-serif text-slate-900">
          {/* Paper Header */}
          <div className="border-b-2 border-slate-900 pb-4 mb-6">
            <div className="flex justify-between items-start text-xs font-bold uppercase tracking-wider mb-2">
              <span>PHIẾU HỌC TẬP TƯƠNG TÁC</span>
              <span>LỚP / ĐỐI TƯỢNG: {material.targetGrade}</span>
            </div>
            <h1 className="text-2xl font-black text-center uppercase tracking-wide mb-1">
              {material.title}
            </h1>
            <p className="text-center text-xs italic text-slate-600">
              {material.description}
            </p>

            <div className="grid grid-cols-2 gap-4 mt-6 pt-4 border-t border-dashed border-slate-300 text-xs font-bold">
              <div>Họ và tên học sinh: .....................................................</div>
              <div>Ngày làm bài: ..... / ..... / 2026 &nbsp;&nbsp;|&nbsp;&nbsp; Điểm số: ......../10</div>
            </div>
          </div>

          {/* Worksheet Questions */}
          <div className="space-y-6">
            {material.items.map((item, idx) => (
              <div key={item.id} className="text-sm">
                <p className="font-bold mb-2">
                  Câu {idx + 1}: {item.question}
                </p>

                {item.options && item.options.length > 0 && (
                  <div className="grid grid-cols-2 gap-2 pl-4 font-sans text-xs">
                    {item.options.map((opt, optIdx) => (
                      <div key={optIdx} className="flex items-baseline gap-2">
                        <span className="font-bold">[{String.fromCharCode(65 + optIdx)}]</span>
                        <span>{opt}</span>
                      </div>
                    ))}
                  </div>
                )}

                {showAnswerKey && (
                  <div className="mt-2 p-2 bg-slate-50 border border-slate-200 rounded text-xs font-sans text-emerald-800">
                    ✅ <strong>Đáp án đúng:</strong> {item.answer}.{' '}
                    {item.explanation && <span>({item.explanation})</span>}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-10 pt-6 border-t border-slate-300 text-center text-xs italic text-slate-500 font-sans">
            Học liệu số tương tác - Chúc các em học tập tốt và gặt hái nhiều điểm cao!
          </div>
        </div>
      </div>
    </div>
  );
};
