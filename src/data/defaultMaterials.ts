import { LearningMaterial } from '../types';

export const DEFAULT_MATERIALS: LearningMaterial[] = [
  {
    id: 'mat-english-vocab-3',
    title: 'Từ vựng Tiếng Anh: Thế giới Động vật (Animals & Wildlife)',
    description: 'Học từ vựng Tiếng Anh chủ đề các loài động vật hoang dã và vật nuôi thân quen.',
    subject: 'english',
    targetGrade: 'grade_3_5',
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
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    author: 'Cô Thu Hà (Tiếng Anh 4)',
    items: [
      {
        id: 'eng-1',
        question: 'Elephant',
        answer: 'Con voi',
        options: ['Con voi', 'Con hổ', 'Con hươu cao cổ', 'Con gấu'],
        hint: 'Loài vật to lớn có vòi dài và đôi tai to.',
        explanation: 'Elephant /ˈel.ɪ.fənt/ có nghĩa là Con voi.',
        categoryTag: 'Vocabulary'
      },
      {
        id: 'eng-2',
        question: 'Dolphin',
        answer: 'Cá heo',
        options: ['Cá mập', 'Cá heo', 'Cá voi', 'Rùa biển'],
        hint: 'Loài động vật thông minh dưới biển, hay nhảy lên khỏi mặt nước.',
        explanation: 'Dolphin /ˈdɒl.fɪn/ có nghĩa là Cá heo.',
        categoryTag: 'Vocabulary'
      },
      {
        id: 'eng-3',
        question: 'Butterfly',
        answer: 'Con bướm',
        options: ['Con ong', 'Con chuồn chuồn', 'Con bướm', 'Con sâu'],
        hint: 'Côn trùng có đôi cánh xinh đẹp nhiều màu sắc.',
        explanation: 'Butterfly /ˈbʌt.ə.flaɪ/ có nghĩa là Con bướm.',
        categoryTag: 'Vocabulary'
      },
      {
        id: 'eng-4',
        question: 'Penguin',
        answer: 'Chim cánh cụt',
        options: ['Chim đại bàng', 'Chim cánh cụt', 'Chim bồ câu', 'Con vẹt'],
        hint: 'Loài chim sống ở vùng băng giá Nam Cực, biết bơi nhưng không biết bay.',
        explanation: 'Penguin /ˈpeŋ.ɡwɪn/ có nghĩa là Chim cánh cụt.',
        categoryTag: 'Vocabulary'
      },
      {
        id: 'eng-5',
        question: 'Giraffe',
        answer: 'Hươu cao cổ',
        options: ['Hươu cao cổ', 'Con ngựa vằn', 'Con linh dương', 'Con đà điểu'],
        hint: 'Loài vật có chiếc cổ rất dài để ăn lá cây trên cao.',
        explanation: 'Giraffe /dʒɪˈrɑːf/ có nghĩa là Hươu cao cổ.',
        categoryTag: 'Vocabulary'
      },
      {
        id: 'eng-6',
        question: 'Squirrel',
        answer: 'Con sóc',
        options: ['Con thỏ', 'Con chuột', 'Con sóc', 'Con chồn'],
        hint: 'Thích ăn hạt dẻ và chuyền cạu rất nhanh.',
        explanation: 'Squirrel /ˈskwɪr.əl/ có nghĩa là Con sóc.',
        categoryTag: 'Vocabulary'
      }
    ]
  },

  {
    id: 'mat-math-fun-2',
    title: 'Toán đố Vui & Tính nhẩm Siêu tốc (Lớp 1-3)',
    description: 'Thử thách phép cộng trừ, nhân chia nhẩm và toán tư duy hình học vui nhộn.',
    subject: 'math',
    targetGrade: 'grade_1_2',
    theme: 'playful-pastel',
    rules: {
      timeLimitSeconds: 15,
      pointsPerCorrect: 15,
      mistakeAction: 'explain_retry',
      totalHearts: 5,
      enableSound: true,
      enableTTS: false,
      shuffleQuestions: true,
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    author: 'Thầy Minh Đức (Toán Tiểu Học)',
    items: [
      {
        id: 'm-1',
        question: 'Kết quả của phép tính: 7 x 8 = ?',
        answer: '56',
        options: ['54', '56', '63', '48'],
        hint: 'Hãy nhớ bảng cửu chương 7 hoặc 8.',
        explanation: '7 x 8 = 56 trong bảng cửu chương.',
        categoryTag: 'Bảng cửu chương'
      },
      {
        id: 'm-2',
        question: 'An có 15 quả cam, An cho Bình 6 quả. Hỏi An còn lại bao nhiêu quả cam?',
        answer: '9 quả',
        options: ['8 quả', '9 quả', '10 quả', '21 quả'],
        hint: 'Thực hiện phép trừ: 15 - 6.',
        explanation: 'Số quả cam An còn lại là: 15 - 6 = 9 (quả).',
        categoryTag: 'Toán có lời văn'
      },
      {
        id: 'm-3',
        question: 'Hình nào dưới đây có 3 cạnh và 3 góc?',
        answer: 'Hình tam giác',
        options: ['Hình vuông', 'Hình tròn', 'Hình tam giác', 'Hình chữ nhật'],
        hint: 'Tên hình bắt đầu bằng từ "tam" (nghĩa là ba).',
        explanation: 'Hình tam giác là hình phẳng có 3 cạnh và 3 góc.',
        categoryTag: 'Hình học'
      },
      {
        id: 'm-4',
        question: 'Tìm số thích hợp điền vào dấu ?: 12, 16, 20, 24, ?',
        answer: '28',
        options: ['25', '26', '28', '30'],
        hint: 'Dãy số tăng dần thêm 4 đơn vị mỗi bước.',
        explanation: 'Dãy số đếm thêm 4: 24 + 4 = 28.',
        categoryTag: 'Quy luật số'
      },
      {
        id: 'm-5',
        question: '1 giờ bằng bao nhiêu phút?',
        answer: '60 phút',
        options: ['30 phút', '50 phút', '60 phút', '100 phút'],
        hint: 'Kim phút quay trọn một vòng đồng hồ.',
        explanation: '1 giờ quy đổi chuẩn bằng 60 phút.',
        categoryTag: 'Đo lường thời gian'
      }
    ]
  },

  {
    id: 'mat-vietnamese-idioms',
    title: 'Ca dao, Tục ngữ & Từ vựng Tiếng Việt Kỳ Thú',
    description: 'Trắc nghiệm hiểu biết ca dao tục ngữ dân gian và đố vui từ vựng Tiếng Việt.',
    subject: 'vietnamese',
    targetGrade: 'grade_3_5',
    theme: 'forest-green',
    rules: {
      timeLimitSeconds: 25,
      pointsPerCorrect: 10,
      mistakeAction: 'lose_heart',
      totalHearts: 3,
      enableSound: true,
      enableTTS: true,
      shuffleQuestions: false,
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    author: 'Cô Mai Phương (Tiếng Việt)',
    items: [
      {
        id: 'vn-1',
        question: 'Điền từ còn thiếu vào câu ca dao: "Ăn quả nhớ kẻ...?"',
        answer: 'trồng cây',
        options: ['trồng cây', 'hái quả', 'báo công', 'tươi cười'],
        hint: 'Câu ca dao nhắc nhở đạo lý lòng biết ơn.',
        explanation: 'Ăn quả nhớ kẻ trồng cây - Ăn khoai nhớ kẻ cho dây mà trồng.',
        categoryTag: 'Ca dao tục ngữ'
      },
      {
        id: 'vn-2',
        question: 'Từ nào sau đây là từ viết ĐÚNG chính tả?',
        answer: 'Xinh xắn',
        options: ['Sinh xắn', 'Xinh xắn', 'Xinh sắn', 'Sinh sắn'],
        hint: 'Chữ "xinh" viết bằng X.',
        explanation: 'Chính tả chuẩn: Xinh xắn (dùng X).',
        categoryTag: 'Chính tả'
      },
      {
        id: 'vn-3',
        question: 'Thành ngữ "Học đi đôi với..." nghĩa là gì?',
        answer: 'hành',
        options: ['hành', 'chơi', 'đọc', 'viết'],
        hint: 'Nghĩa là học lý thuyết phải thực hành thực tế.',
        explanation: 'Thành ngữ: "Học đi đôi với hành".',
        categoryTag: 'Thành ngữ'
      },
      {
        id: 'vn-4',
        question: 'Từ nào trái nghĩa với từ "Cần cù"?',
        answer: 'Lười biếng',
        options: ['Chăm chỉ', 'Lười biếng', 'Khéo léo', 'Thật thà'],
        hint: 'Nói về người không thích làm việc, uể uải.',
        explanation: 'Trái nghĩa với cần cù (chăm chỉ) là lười biếng.',
        categoryTag: 'Từ trái nghĩa'
      },
      {
        id: 'vn-5',
        question: 'Đố vui: "Cánh gì không biết bay, chỉ xoay tròn trong gió mát?"',
        answer: 'Cánh quạt',
        options: ['Cánh chim', 'Cánh diều', 'Cánh quạt', 'Cánh buồm'],
        hint: 'Đồ dùng điện trong nhà tạo làn gió mát.',
        explanation: 'Đó là chiếc cánh quạt điện gia đình.',
        categoryTag: 'Đố vui dân gian'
      }
    ]
  },

  {
    id: 'mat-science-space',
    title: 'Khám phá Khoa học & Vũ trụ Bao la',
    description: 'Những câu hỏi kỳ thú về hệ Mặt Trời, Trái Đất và môi trường xung quanh.',
    subject: 'science',
    targetGrade: 'grade_3_5',
    theme: 'dark-cosmic',
    rules: {
      timeLimitSeconds: 20,
      pointsPerCorrect: 20,
      mistakeAction: 'subtract_score',
      totalHearts: 3,
      enableSound: true,
      enableTTS: false,
      shuffleQuestions: true,
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    author: 'CLB STEM & Khoa học Trẻ',
    items: [
      {
        id: 'sci-1',
        question: 'Hành tinh nào gần Mặt Trời nhất trong Hệ Mặt Trời?',
        answer: 'Sao Thủy (Mercury)',
        options: ['Sao Thủy (Mercury)', 'Sao Hỏa (Mars)', 'Trái Đất (Earth)', 'Sao Kim (Venus)'],
        hint: 'Tên hành tinh ứng với yếu tố "Thủy" trong ngũ hành.',
        explanation: 'Sao Thủy là hành tinh nằm gần Mặt Trời nhất.',
        categoryTag: 'Thiên văn học'
      },
      {
        id: 'sci-2',
        question: 'Khí nào chiếm tỉ lệ lớn nhất trong không khí của Trái Đất?',
        answer: 'Khí Nitơ (Nitrogen)',
        options: ['Khí Oxy', 'Khí Nitơ (Nitrogen)', 'Khí Cacbonic', 'Khí Hydro'],
        hint: 'Chiếm tới khoảng 78% thể tích không khí.',
        explanation: 'Khí Nitơ chiếm khoảng 78%, Oxy chiếm khoảng 21%.',
        categoryTag: 'Khí quyển'
      },
      {
        id: 'sci-3',
        question: 'Nước sôi ở nhiệt độ bao nhiêu độ C (ở điều kiện tiêu chuẩn)?',
        answer: '100°C',
        options: ['50°C', '80°C', '100°C', '120°C'],
        hint: 'Mốc tròn ba chữ số trong thang nhiệt độ Celsius.',
        explanation: 'Ở áp suất tiêu chuẩn, nước nguyên chất sôi tại 100°C.',
        categoryTag: 'Vật lý tự nhiên'
      },
      {
        id: 'sci-4',
        question: 'Cây xanh tạo ra khí Oxy nhờ quá trình nào dưới ánh sáng mặt trời?',
        answer: 'Quang hợp',
        options: ['Hô hấp', 'Quang hợp', 'Thoát hơi nước', 'Lên men'],
        hint: 'Từ ghép bắt đầu bằng chữ "Quang" (ánh sáng).',
        explanation: 'Nhờ chất diệp lục và ánh sáng mặt trời, cây thực hiện quang hợp tạo Oxy.',
        categoryTag: 'Sinh học'
      }
    ]
  },

  {
    id: 'mat-vietnam-geography',
    title: 'Địa danh & Danh lam Thắng cảnh Việt Nam',
    description: 'Du lịch qua màn ảnh nhỏ với câu hỏi về văn hóa, địa lý Việt Nam tươi đẹp.',
    subject: 'history',
    targetGrade: 'middle_school',
    theme: 'ocean-blue',
    rules: {
      timeLimitSeconds: 20,
      pointsPerCorrect: 15,
      mistakeAction: 'lose_heart',
      totalHearts: 3,
      enableSound: true,
      enableTTS: true,
      shuffleQuestions: true,
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    author: 'Thầy Hoàng Nam (Địa lý)',
    items: [
      {
        id: 'geo-1',
        question: 'Vịnh biển nào của Việt Nam được UNESCO công nhận là Di sản Thiên nhiên Thế giới?',
        answer: 'Vịnh Hạ Long',
        options: ['Vịnh Hạ Long', 'Vịnh Nha Trang', 'Vịnh Xuân Đài', 'Vịnh Cam Ranh'],
        hint: 'Nằm ở tỉnh Quảng Ninh với hàng ngàn đảo đá vôi kỳ vĩ.',
        explanation: 'Vịnh Hạ Long vinh dự nhiều lần được UNESCO công nhận di sản thế giới.',
        categoryTag: 'Di sản UNESCO'
      },
      {
        id: 'geo-2',
        question: 'Đỉnh núi nào được mệnh danh là "Nóc nhà Đông Dương"?',
        answer: 'Fansipan',
        options: ['Phu Xai Lai Leng', 'Fansipan', 'Mẫu Sơn', 'Langbiang'],
        hint: 'Cao 3.143m thuộc dãy Hoàng Liên Sơn, tỉnh Lào Cai.',
        explanation: 'Đỉnh Fansipan (Lào Cai) là ngọn núi cao nhất Đông Dương.',
        categoryTag: 'Danh sơn'
      },
      {
        id: 'geo-3',
        question: 'Thành phố nào là cố đô của Việt Nam dưới triều đại nhà Nguyễn?',
        answer: 'Huế',
        options: ['Thăng Long', 'Huế', 'Hoa Lư', 'Tây Đô'],
        hint: 'Nổi tiếng với sông Hương, núi Ngự và Đại Nội.',
        explanation: 'Cố đô Huế là trung tâm kinh đô nhà Nguyễn từ 1802 đến 1945.',
        categoryTag: 'Lịch sử Cố đô'
      }
    ]
  }
];
