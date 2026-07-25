export type SubjectCategory = 
  | 'english' 
  | 'math' 
  | 'vietnamese' 
  | 'science' 
  | 'history' 
  | 'general';

export type TargetGrade = 'preschool' | 'grade_1_2' | 'grade_3_5' | 'middle_school' | 'high_school';

export type ThemeStyle = 
  | 'playful-pastel' 
  | 'vibrant-kids' 
  | 'ocean-blue' 
  | 'forest-green' 
  | 'dark-cosmic';

export type MistakeAction = 'lose_heart' | 'subtract_score' | 'explain_retry';

export interface GameRules {
  timeLimitSeconds: number; // 0 for unlimited
  pointsPerCorrect: number;
  mistakeAction: MistakeAction;
  totalHearts: number;
  enableSound: boolean;
  enableTTS: boolean;
  shuffleQuestions: boolean;
}

export interface LearningItem {
  id: string;
  question: string; // Tên từ / Câu hỏi / Thuật ngữ
  answer: string; // Đáp án đúng / Nghĩa từ
  options?: string[]; // 4 lựa chọn cho trắc nghiệm
  hint?: string; // Gợi ý
  explanation?: string; // Giải thích chi tiết khi trả lời
  categoryTag?: string; // Nhãn phân loại
}

export interface LearningMaterial {
  id: string;
  title: string; // Tên học liệu
  description: string;
  subject: SubjectCategory;
  targetGrade: TargetGrade;
  theme: ThemeStyle;
  rules: GameRules;
  items: LearningItem[];
  createdAt: string;
  updatedAt: string;
  author?: string;
  isCustom?: boolean;
}

export type PlayMode = 'quiz' | 'flashcards' | 'matching' | 'wheel' | 'climb';

export interface GameSessionResult {
  materialId: string;
  materialTitle: string;
  score: number;
  correctCount: number;
  wrongCount: number;
  maxCombo: number;
  totalQuestions: number;
  timeSpentSeconds: number;
  stars: number; // 1 to 3
  completedAt: string;
}
