import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API endpoint: Generate custom interactive learning material using Gemini AI
  app.post('/api/generate-material', async (req, res) => {
    try {
      const { topic, subject, targetGrade, itemCount = 8 } = req.body;

      if (!topic) {
        return res.status(400).json({ error: 'Vui lòng cung cấp chủ đề học liệu.' });
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ error: 'Chưa cấu hình GEMINI_API_KEY trong hệ thống.' });
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const prompt = `Bạn là một chuyên gia thiết kế học liệu giáo dục tương tác cho học sinh Việt Nam.
Hãy tạo một bộ học liệu tương tác hoàn chỉnh dựa trên thông tin sau:
- Chủ đề: "${topic}"
- Môn học: ${subject || 'Chung'}
- Đối tượng học sinh: ${targetGrade || 'Tiểu học'}
- Số lượng câu hỏi/từ vựng: ${itemCount} câu.

Yêu cầu output:
Trả về JSON đúng cấu trúc với:
1. title: Tên học liệu hấp dẫn, gần gũi với học sinh
2. description: Mô tả ngắn gọn 1-2 câu về nội dung và mục tiêu học tập
3. items: Danh sách gồm ${itemCount} câu hỏi/từ vựng. Mỗi item có:
   - question: Thuật ngữ/Từ vựng/Câu hỏi
   - answer: Đáp án đúng
   - options: Mảng 4 lựa chọn trắc nghiệm (trong đó có 1 đáp án đúng là answer và 3 lựa chọn nhiễu hợp lý)
   - hint: Gợi ý giúp học sinh dễ suy luận
   - explanation: Giải thích ngắn gọn lý do vì sao đúng
   - categoryTag: Nhãn nhỏ phân loại nội dung

Nội dung phải chính xác, lành mạnh, mang tính giáo dục cao, bằng Tiếng Việt chuẩn.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              items: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    question: { type: Type.STRING },
                    answer: { type: Type.STRING },
                    options: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                    hint: { type: Type.STRING },
                    explanation: { type: Type.STRING },
                    categoryTag: { type: Type.STRING },
                  },
                  required: ['question', 'answer', 'options', 'hint', 'explanation'],
                },
              },
            },
            required: ['title', 'description', 'items'],
          },
        },
      });

      if (!response.text) {
        throw new Error('Không nhận được phản hồi từ AI.');
      }

      const generatedData = JSON.parse(response.text);

      // Ensure item ids
      const formattedItems = (generatedData.items || []).map((item: any, idx: number) => ({
        id: `gen-${Date.now()}-${idx}`,
        question: item.question || '',
        answer: item.answer || '',
        options: Array.isArray(item.options) && item.options.length >= 2 ? item.options : [item.answer, 'Lựa chọn A', 'Lựa chọn B', 'Lựa chọn C'],
        hint: item.hint || 'Suy nghĩ kỹ câu hỏi nhé!',
        explanation: item.explanation || 'Đây là đáp án chính xác.',
        categoryTag: item.categoryTag || 'Kiến thức',
      }));

      return res.json({
        title: generatedData.title || `Học liệu: ${topic}`,
        description: generatedData.description || `Bộ học liệu tự động cho chủ đề ${topic}`,
        items: formattedItems,
      });
    } catch (err: any) {
      console.error('Error generating material:', err);
      return res.status(500).json({
        error: err.message || 'Lỗi khi tạo học liệu bằng AI. Vui lòng thử lại.',
      });
    }
  });

  // Vite middleware in development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
}

startServer();
