import { Question, QuizConfig, DifficultyLevel } from '../types';
import { QUESTION_BANK, CHAPTER_LIST_KY1, LESSON_MAP_KY1 } from '../data/questionBankData';

// Helper to shuffle array
function shuffleArray<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Xáo trộn ngẫu nhiên vị trí 4 đáp án (A, B, C, D) của một câu hỏi
 * và cập nhật lại chỉ số correctAnswer tương ứng với vị trí mới.
 * Đảm bảo đáp án đúng xuất hiện ngẫu nhiên, không bị cố định vào đáp án A.
 */
export function shuffleQuestionOptions(question: Question): Question {
  if (!question.options || question.options.length <= 1) {
    return { ...question };
  }

  const originalCorrectIndex = question.correctAnswer;
  // Gắn cờ đúng/sai theo chỉ số ban đầu
  const items = question.options.map((opt, idx) => ({
    text: opt,
    isCorrect: idx === originalCorrectIndex,
  }));

  // Trộn Fisher-Yates để đảm bảo phân phối đều 4 vị trí A, B, C, D
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = items[i];
    items[i] = items[j];
    items[j] = temp;
  }

  const newOptions = items.map((item) => item.text);
  const newCorrectIndex = items.findIndex((item) => item.isCorrect);

  return {
    ...question,
    options: newOptions,
    correctAnswer: newCorrectIndex >= 0 ? newCorrectIndex : 0,
  };
}

// Procedural generator for extra distinct questions when needed up to 50
function generateProceduralQuestion(
  chapterId: string,
  lessonId: string,
  difficulty: DifficultyLevel,
  seedIndex: number
): Question {
  const resolveLessonTitle = (chId: string, fallbackId: string, fallbackTitle: string) => {
    const targetId = lessonId !== 'all' ? lessonId : fallbackId;
    const found = (LESSON_MAP_KY1[chId] || []).find((l) => l.id === targetId);
    return { id: targetId, title: found ? found.title : fallbackTitle };
  };

  // Chapter 1 procedural questions
  if (chapterId === 'chuong-1' || chapterId === 'all') {
    if (difficulty === 'Nhận biết') {
      const nums = [-11, -7, -5, -4, -3, -2, 2, 3, 4, 5, 7, 11];
      const dens = [13, 15, 17, 19, 23, 29];
      const a = nums[seedIndex % nums.length];
      const b = dens[Math.floor(seedIndex / nums.length) % dens.length];
      const oppA = -a;
      const lesson = resolveLessonTitle('chuong-1', 'bai-1', 'Bài 1: Tập hợp các số hữu tỉ');
      const oppTex = oppA < 0 ? `-\\frac{${-oppA}}{${b}}` : `\\frac{${oppA}}{${b}}`;
      const origTex = a < 0 ? `-\\frac{${-a}}{${b}}` : `\\frac{${a}}{${b}}`;
      const invTex = a < 0 ? `-\\frac{${b}}{${-a}}` : `\\frac{${b}}{${a}}`;
      const invOppTex = oppA < 0 ? `-\\frac{${b}}{${-oppA}}` : `\\frac{${b}}{${oppA}}`;
      return {
        id: `proc-c1-nb-${seedIndex}`,
        chapterId: 'chuong-1',
        chapterTitle: 'Chương I: Tập hợp các số hữu tỉ',
        lessonId: lesson.id,
        lessonTitle: lesson.title,
        difficulty: 'Nhận biết',
        content: `Số đối của số hữu tỉ $${origTex}$ là:`,
        options: [`$${oppTex}$`, `$${origTex}$`, `$${invTex}$`, `$${invOppTex}$`],
        correctAnswer: 0,
        explanation: `Hai số đối nhau có tổng bằng $0$. Số đối của $${origTex}$ là $${oppTex}$.`,
        pedagogicalNote: 'Thầy Thái lưu ý: Đổi dấu của số hữu tỉ, không nghịch đảo tử và mẫu.'
      };
    } else if (difficulty === 'Thông hiểu') {
      const pairs = [
        [1, 3, 2, 5], [1, 4, 2, 7], [2, 3, 1, 5], [3, 4, 1, 7],
        [1, 2, 2, 9], [2, 5, 1, 7], [3, 5, 1, 4], [1, 6, 2, 5],
        [4, 5, 1, 3], [1, 7, 3, 5], [2, 7, 1, 3], [3, 8, 1, 5]
      ];
      const [a, b, c, d] = pairs[seedIndex % pairs.length];
      const k = Math.floor(seedIndex / pairs.length) + 1;
      const aScaled = a + (k > 1 ? k : 0);
      const num = aScaled * d + c * b;
      const den = b * d;
      const gcd = (x: number, y: number): number => (y === 0 ? Math.abs(x) : gcd(y, x % y));
      const g = gcd(num, den);
      const rn = num / g;
      const rd = den / g;
      const lesson = resolveLessonTitle('chuong-1', 'bai-2', 'Bài 2: Cộng, trừ, nhân, chia số hữu tỉ');
      return {
        id: `proc-c1-th-${seedIndex}`,
        chapterId: 'chuong-1',
        chapterTitle: 'Chương I: Tập hợp các số hữu tỉ',
        lessonId: lesson.id,
        lessonTitle: lesson.title,
        difficulty: 'Thông hiểu',
        content: `Tính giá trị của phép cộng $\\frac{${aScaled}}{${b}} + \\frac{${c}}{${d}}$:`,
        options: [
          rd === 1 ? `$${rn}$` : `$\\frac{${rn}}{${rd}}$`,
          `$\\frac{${aScaled + c}}{${b + d}}$`,
          `$\\frac{${rn + 1}}{${rd === 1 ? 2 : rd}}$`,
          `$\\frac{${Math.max(1, rn - 1)}}{${rd === 1 ? 3 : rd}}$`
        ],
        correctAnswer: 0,
        explanation: `Quy đồng mẫu số chung: $\\frac{${aScaled}}{${b}} + \\frac{${c}}{${d}} = \\frac{${aScaled * d}}{${den}} + \\frac{${c * b}}{${den}} = \\frac{${num}}{${den}} = ${rd === 1 ? rn : `\\frac{${rn}}{${rd}}`}$.`,
        pedagogicalNote: 'Thầy Thái lưu ý: Quy đồng mẫu số chung, tuyệt đối không lấy tử cộng tử, mẫu cộng mẫu!'
      };
    } else {
      const m = 2 + (seedIndex % 4);
      const k = 1 + Math.floor(seedIndex / 4);
      const base = 2;
      const resVal = Math.pow(base, m) * k;
      const ansNum = 2 * k + 1; // (x - 1/2) = k => x = k + 1/2 = (2k+1)/2
      const lesson = resolveLessonTitle('chuong-1', 'bai-4', 'Bài 4: Thứ tự thực hiện các phép tính. Quy tắc chuyển vế');
      return {
        id: `proc-c1-vd-${seedIndex}`,
        chapterId: 'chuong-1',
        chapterTitle: 'Chương I: Tập hợp các số hữu tỉ',
        lessonId: lesson.id,
        lessonTitle: lesson.title,
        difficulty: 'Vận dụng',
        content: `Tìm $x$ biết: $\\left(x - \\frac{1}{2}\\right) \\cdot ${base}^{${m}} = ${resVal}$`,
        options: [
          `$x = \\frac{${ansNum}}{2}$`,
          `$x = \\frac{${Math.max(1, ansNum - 2)}}{2}$`,
          `$x = ${k + 1}$`,
          `$x = \\frac{${ansNum + 2}}{2}$`
        ],
        correctAnswer: 0,
        explanation: `Chia cả hai vế cho $${base}^{${m}} = ${Math.pow(base, m)}$: $x - \\frac{1}{2} = ${k} \\Rightarrow x = ${k} + \\frac{1}{2} = \\frac{${ansNum}}{2}$.`,
        pedagogicalNote: 'Tính lũy thừa trước rồi chia hai vế trước khi chuyển vế.'
      };
    }
  }

  // Chapter 2 procedural questions
  if (chapterId === 'chuong-2') {
    if (difficulty === 'Nhận biết') {
      const roots = [4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144, 169, 196, 225, 256, 289, 324, 361, 400];
      const val = roots[seedIndex % roots.length];
      const ans = Math.sqrt(val);
      const lesson = resolveLessonTitle('chuong-2', 'bai-6', 'Bài 6: Số vô tỉ. Căn bậc hai số học');
      return {
        id: `proc-c2-nb-${seedIndex}`,
        chapterId: 'chuong-2',
        chapterTitle: 'Chương II: Số thực',
        lessonId: lesson.id,
        lessonTitle: lesson.title,
        difficulty: 'Nhận biết',
        content: `Căn bậc hai số học của số $${val}$ là:`,
        options: [`$${ans}$`, `$-${ans}$`, `$\\pm ${ans}$`, `$${val / 2}$`],
        correctAnswer: 0,
        explanation: `Vì $${ans} \\ge 0$ và $${ans}^2 = ${val}$ nên $\\sqrt{${val}} = ${ans}$.`,
        pedagogicalNote: 'Thầy Thái nhắc: Căn bậc hai số học luôn không âm.'
      };
    } else if (difficulty === 'Thông hiểu') {
      const baseNum = 3.14159 + seedIndex * 0.137;
      const decStr = baseNum.toFixed(5);
      const r2 = Number(decStr).toFixed(2);
      const r1 = Number(decStr).toFixed(1);
      const r3 = Number(decStr).toFixed(3);
      const r0 = Math.round(Number(decStr));
      const opts = new Set([r2, r1, r3, String(r0)]);
      let alt = (Number(r2) + 0.01).toFixed(2);
      const dis: string[] = [];
      for (const candidate of [r1, r3, String(r0), alt, (Number(r2) - 0.01).toFixed(2)]) {
        if (candidate !== r2 && !dis.includes(candidate)) dis.push(candidate);
        if (dis.length === 3) break;
      }
      const toViTex = (v: string) => `$${v.replace('.', '{,}')}$`;
      const lesson = resolveLessonTitle('chuong-2', 'bai-7', 'Bài 7: Tập hợp các số thực');
      return {
        id: `proc-c2-th-${seedIndex}`,
        chapterId: 'chuong-2',
        chapterTitle: 'Chương II: Số thực',
        lessonId: lesson.id,
        lessonTitle: lesson.title,
        difficulty: 'Thông hiểu',
        content: `Làm tròn số ${toViTex(decStr)} đến chữ số thập phân thứ hai (hàng phần trăm):`,
        options: [toViTex(r2), ...dis.map(toViTex)],
        correctAnswer: 0,
        explanation: `Xét chữ số hàng phần nghìn: nếu $\\ge 5$ thì cộng $1$ vào hàng phần trăm; nếu $< 5$ thì giữ nguyên. Kết quả là ${toViTex(r2)}.`,
        pedagogicalNote: 'Nhìn vào chữ số ngay bên phải chữ số hàng làm tròn.'
      };
    } else {
      const side = 5 + (seedIndex % 25);
      const area = side * side;
      const lesson = resolveLessonTitle('chuong-2', 'bai-6', 'Bài 6: Số vô tỉ. Căn bậc hai số học');
      return {
        id: `proc-c2-vd-${seedIndex}`,
        chapterId: 'chuong-2',
        chapterTitle: 'Chương II: Số thực',
        lessonId: lesson.id,
        lessonTitle: lesson.title,
        difficulty: 'Vận dụng',
        content: `Một khu vườn hình vuông có diện tích bằng $${area}\\text{ m}^2$. Chu vi của khu vườn đó là:`,
        options: [`$${4 * side}\\text{ m}$`, `$${2 * side}\\text{ m}$`, `$${side}\\text{ m}$`, `$${4 * side + 4}\\text{ m}$`],
        correctAnswer: 0,
        explanation: `Cạnh khu vườn: $a = \\sqrt{${area}} = ${side}\\text{ m}$. Chu vi: $P = 4a = 4 \\cdot ${side} = ${4 * side}\\text{ m}$.`,
        pedagogicalNote: 'Tính cạnh bằng căn bậc hai số học, sau đó nhân $4$ để ra chu vi.'
      };
    }
  }

  // Chapter 3 procedural questions
  if (chapterId === 'chuong-3') {
    if (difficulty === 'Nhận biết') {
      const ang = 20 + (seedIndex % 35) * 2;
      const lesson = resolveLessonTitle('chuong-3', 'bai-8', 'Bài 8: Góc ở vị trí đặc biệt. Tia phân giác của một góc');
      return {
        id: `proc-c3-nb-${seedIndex}`,
        chapterId: 'chuong-3',
        chapterTitle: 'Chương III: Góc và đường thẳng song song',
        lessonId: lesson.id,
        lessonTitle: lesson.title,
        difficulty: 'Nhận biết',
        content: `Cho tia $Ot$ là tia phân giác của góc $\\widehat{xOy} = ${ang * 2}^\\circ$. Số đo góc $\\widehat{xOt}$ là:`,
        options: [`$${ang}^\\circ$`, `$${ang * 2}^\\circ$`, `$${180 - ang}^\\circ$`, `$${ang + 15}^\\circ$`],
        correctAnswer: 0,
        explanation: `Tia phân giác chia góc thành hai góc bằng nhau: $\\widehat{xOt} = \\frac{\\widehat{xOy}}{2} = \\frac{${ang * 2}^\\circ}{2} = ${ang}^\\circ$.`,
        pedagogicalNote: 'Tia phân giác luôn xuất phát từ đỉnh và nằm giữa hai cạnh của góc.'
      };
    } else if (difficulty === 'Thông hiểu') {
      const angles = [32, 36, 42, 48, 52, 56, 62, 68, 72, 76, 82, 86, 34, 38, 54, 64, 74, 84];
      const angle = angles[seedIndex % angles.length];
      const sup = 180 - angle;
      const lesson = resolveLessonTitle('chuong-3', 'bai-8', 'Bài 8: Góc ở vị trí đặc biệt. Tia phân giác của một góc');
      return {
        id: `proc-c3-th-${seedIndex}`,
        chapterId: 'chuong-3',
        chapterTitle: 'Chương III: Góc và đường thẳng song song',
        lessonId: lesson.id,
        lessonTitle: lesson.title,
        difficulty: 'Thông hiểu',
        content: `Hai góc $\\widehat{A}$ và $\\widehat{B}$ là hai góc kề bù. Biết $\\widehat{A} = ${angle}^\\circ$. Số đo của $\\widehat{B}$ là:`,
        options: [`$${sup}^\\circ$`, `$${90 - angle}^\\circ$`, `$${angle}^\\circ$`, `$${sup + 10}^\\circ$`],
        correctAnswer: 0,
        explanation: `Hai góc kề bù có tổng số đo bằng $180^\\circ$. Do đó $\\widehat{B} = 180^\\circ - ${angle}^\\circ = ${sup}^\\circ$.`,
        pedagogicalNote: 'Phân biệt kề bù (tổng $180^\\circ$) và phụ nhau (tổng $90^\\circ$).'
      };
    } else {
      const a1 = 35 + (seedIndex % 40);
      const sup = 180 - a1;
      const lesson = resolveLessonTitle('chuong-3', 'bai-10', 'Bài 10: Tiên đề Euclid. Tính chất của hai đường thẳng song song');
      return {
        id: `proc-c3-vd-${seedIndex}`,
        chapterId: 'chuong-3',
        chapterTitle: 'Chương III: Góc và đường thẳng song song',
        lessonId: lesson.id,
        lessonTitle: lesson.title,
        difficulty: 'Vận dụng',
        content: `Cho $a \\parallel b$ bị cắt bởi đường thẳng $c$ tại $A$ và $B$. Biết tại $A$ có góc $\\widehat{A_1} = ${a1}^\\circ$. Góc $\\widehat{B_2}$ kề bù với góc đồng vị của $\\widehat{A_1}$ tại đỉnh $B$ có số đo là:`,
        options: [`$${sup}^\\circ$`, `$${a1}^\\circ$`, `$${sup - 15}^\\circ$`, `$${a1 + 20}^\\circ$`],
        correctAnswer: 0,
        explanation: `Vì $a \\parallel b$ nên góc đồng vị $\\widehat{B_1} = \\widehat{A_1} = ${a1}^\\circ$. Góc $\\widehat{B_2}$ kề bù với $\\widehat{B_1}$ nên $\\widehat{B_2} = 180^\\circ - ${a1}^\\circ = ${sup}^\\circ$.`,
        pedagogicalNote: 'Hai đường thẳng song song tạo ra các cặp góc đồng vị bằng nhau và so le trong bằng nhau.'
      };
    }
  }

  // Chapter 4 procedural questions
  if (chapterId === 'chuong-4') {
    if (difficulty === 'Nhận biết') {
      const a = 22 + (seedIndex % 40);
      const b = 90 - a;
      const lesson = resolveLessonTitle('chuong-4', 'bai-12', 'Bài 12: Tổng các góc trong một tam giác');
      return {
        id: `proc-c4-nb-${seedIndex}`,
        chapterId: 'chuong-4',
        chapterTitle: 'Chương IV: Tam giác bằng nhau',
        lessonId: lesson.id,
        lessonTitle: lesson.title,
        difficulty: 'Nhận biết',
        content: `Trong tam giác vuông $ABC$ (vuông tại $A$), biết $\\widehat{B} = ${a}^\\circ$. Số đo góc nhọn $\\widehat{C}$ là:`,
        options: [`$${b}^\\circ$`, `$${180 - a}^\\circ$`, `$${a}^\\circ$`, `$${b + 12}^\\circ$`],
        correctAnswer: 0,
        explanation: `Trong tam giác vuông, hai góc nhọn phụ nhau nên $\\widehat{C} = 90^\\circ - ${a}^\\circ = ${b}^\\circ$.`,
        pedagogicalNote: 'Định lí: Trong tam giác vuông, hai góc nhọn phụ nhau.'
      };
    } else if (difficulty === 'Thông hiểu') {
      const g1 = 35 + (seedIndex % 25);
      const g2 = 42 + (Math.floor(seedIndex / 25) % 25);
      const g3 = 180 - (g1 + g2);
      const lesson = resolveLessonTitle('chuong-4', 'bai-12', 'Bài 12: Tổng các góc trong một tam giác');
      return {
        id: `proc-c4-th-${seedIndex}`,
        chapterId: 'chuong-4',
        chapterTitle: 'Chương IV: Tam giác bằng nhau',
        lessonId: lesson.id,
        lessonTitle: lesson.title,
        difficulty: 'Thông hiểu',
        content: `Tam giác $ABC$ có $\\widehat{A} = ${g1}^\\circ$, $\\widehat{B} = ${g2}^\\circ$. Số đo của góc $C$ ($\\widehat{C}$) là:`,
        options: [`$${g3}^\\circ$`, `$${g3 + 10}^\\circ$`, `$${g3 - 10}^\\circ$`, `$${180 - g1}^\\circ$`],
        correctAnswer: 0,
        explanation: `Tổng $3$ góc trong tam giác bằng $180^\\circ \\Rightarrow \\widehat{C} = 180^\\circ - (${g1}^\\circ + ${g2}^\\circ) = ${g3}^\\circ$.`,
        pedagogicalNote: 'Thầy Thái: Cộng hai góc đã biết lại trước, rồi lấy $180^\\circ$ trừ đi.'
      };
    } else {
      const topAngles = [36, 40, 44, 48, 50, 52, 64, 68, 70, 72, 80, 84, 96, 100, 108, 112, 120, 124];
      const topAngle = topAngles[seedIndex % topAngles.length];
      const baseAngle = (180 - topAngle) / 2;
      const lesson = resolveLessonTitle('chuong-4', 'bai-16', 'Bài 16: Tam giác cân. Đường trung trực của đoạn thẳng');
      return {
        id: `proc-c4-vd-${seedIndex}`,
        chapterId: 'chuong-4',
        chapterTitle: 'Chương IV: Tam giác bằng nhau',
        lessonId: lesson.id,
        lessonTitle: lesson.title,
        difficulty: 'Vận dụng',
        content: `Tam giác $MNP$ cân tại $M$ có góc ở đỉnh $\\widehat{M} = ${topAngle}^\\circ$. Số đo của góc ở đáy $\\widehat{N}$ là:`,
        options: [`$${baseAngle}^\\circ$`, `$${topAngle}^\\circ$`, `$${180 - topAngle}^\\circ$`, `$${baseAngle + 15}^\\circ$`],
        correctAnswer: 0,
        explanation: `Tam giác cân tại $M$ có hai góc ở đáy $\\widehat{N}$ và $\\widehat{P}$ bằng nhau: $\\widehat{N} = \\frac{180^\\circ - ${topAngle}^\\circ}{2} = ${baseAngle}^\\circ$.`,
        pedagogicalNote: 'Nhớ lấy $180^\\circ$ trừ đi góc ở đỉnh rồi chia cho $2$ để ra mỗi góc ở đáy.'
      };
    }
  }

  // Chapter 5 procedural questions
  const pctList = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95];
  const pct = pctList[seedIndex % pctList.length];
  const angleAtCenter = (360 * pct) / 100;
  const lesson5 = resolveLessonTitle('chuong-5', 'bai-18', 'Bài 18: Biểu đồ hình quạt tròn');
  return {
    id: `proc-c5-${difficulty}-${seedIndex}`,
    chapterId: 'chuong-5',
    chapterTitle: 'Chương V: Thu thập và biểu diễn dữ liệu',
    lessonId: lesson5.id,
    lessonTitle: lesson5.title,
    difficulty: difficulty,
    content: `Trong biểu đồ hình quạt tròn, phần dữ liệu chiếm $${pct}\\%$ tổng thể sẽ tương ứng với góc ở tâm là:`,
    options: [`$${angleAtCenter}^\\circ$`, `$${pct}^\\circ$`, `$${angleAtCenter + 18}^\\circ$`, `$${Math.abs(360 - angleAtCenter) === angleAtCenter ? 90 : 360 - angleAtCenter}^\\circ$`],
    correctAnswer: 0,
    explanation: `Cả hình tròn là $360^\\circ$ ứng với $100\\%$. Góc ở tâm bằng $360^\\circ \\cdot \\frac{${pct}}{100} = ${angleAtCenter}^\\circ$.`,
    pedagogicalNote: 'Thầy Thái: Luôn nhớ $100\\%$ ứng với $360^\\circ$.'
  };
}

export function generateQuiz(config: QuizConfig): Question[] {
  const { chapterId, lessonId, difficulty, questionCount } = config;
  const count = Math.min(Math.max(questionCount, 1), 50); // clamp between 1 and 50

  // 1. Filter bank by criteria
  let filtered = QUESTION_BANK.filter((q) => {
    const matchChapter = chapterId === 'all' || q.chapterId === chapterId;
    const matchLesson = lessonId === 'all' || q.lessonId === lessonId;
    const matchDifficulty = difficulty === 'all' || q.difficulty === difficulty;
    return matchChapter && matchLesson && matchDifficulty;
  });

  // Randomize filtered bank order
  filtered = shuffleArray(filtered);

  let selectedQuestions: Question[] = [];

  // If filtered is enough
  if (filtered.length >= count) {
    // If 'all' difficulty was chosen, ensure balanced distribution if possible
    if (difficulty === 'all') {
      const nb = filtered.filter((q) => q.difficulty === 'Nhận biết');
      const th = filtered.filter((q) => q.difficulty === 'Thông hiểu');
      const vd = filtered.filter((q) => q.difficulty === 'Vận dụng');

      const targetNb = Math.round(count * 0.4);
      const targetTh = Math.round(count * 0.3);
      const targetVd = count - targetNb - targetTh;

      const balanced: Question[] = [
        ...nb.slice(0, targetNb),
        ...th.slice(0, targetTh),
        ...vd.slice(0, targetVd),
      ];

      if (balanced.length === count) {
        selectedQuestions = shuffleArray(balanced);
      } else {
        selectedQuestions = filtered.slice(0, count);
      }
    } else {
      selectedQuestions = filtered.slice(0, count);
    }
  } else {
    // If not enough in static bank, augment with procedural generator
    const result: Question[] = [...filtered];
    let seed = 1;
    const difficulties: DifficultyLevel[] =
      difficulty === 'all' ? ['Nhận biết', 'Thông hiểu', 'Vận dụng'] : [difficulty];

    const chapters =
      chapterId === 'all' ? ['chuong-1', 'chuong-2', 'chuong-3', 'chuong-4', 'chuong-5'] : [chapterId];

    while (result.length < count) {
      const curChapter = chapters[seed % chapters.length];
      const curDiff = difficulties[seed % difficulties.length];
      const procQ = generateProceduralQuestion(curChapter, lessonId, curDiff, seed);

      // Ensure no duplicate content
      if (!result.some((q) => q.content === procQ.content)) {
        result.push(procQ);
      }
      seed++;
      if (seed > 300) break; // safeguard
    }

    selectedQuestions = shuffleArray(result.slice(0, count));
  }

  // BỔ SUNG QUAN TRỌNG:
  // Xáo trộn ngẫu nhiên vị trí các đáp án (A, B, C, D) cho TẤT CẢ các câu hỏi được tạo ra
  // Đảm bảo đáp án đúng không bị cố định vào đáp án A mà xuất hiện ngẫu nhiên A, B, C, D
  return selectedQuestions.map((q) => shuffleQuestionOptions(q));
}

// Generate intelligent pedagogical feedback based on exam performance
export function evaluateStudentExam(
  score: number,
  studentName: string,
  byDifficulty: {
    'Nhận biết': { total: number; correct: number };
    'Thông hiểu': { total: number; correct: number };
    'Vận dụng': { total: number; correct: number };
  }
): string {
  const nbRate = byDifficulty['Nhận biết'].total > 0
    ? (byDifficulty['Nhận biết'].correct / byDifficulty['Nhận biết'].total) * 100
    : 100;
  const thRate = byDifficulty['Thông hiểu'].total > 0
    ? (byDifficulty['Thông hiểu'].correct / byDifficulty['Thông hiểu'].total) * 100
    : 100;
  const vdRate = byDifficulty['Vận dụng'].total > 0
    ? (byDifficulty['Vận dụng'].correct / byDifficulty['Vận dụng'].total) * 100
    : 100;

  let advice = '';
  if (score >= 9.0) {
    advice = `Thầy Thái nhiệt liệt biểu dương em ${studentName || 'học sinh'} đã đạt xếp loại Xuất sắc! Em nắm rất chắc toàn bộ kiến thức Kỳ I, tư duy logic và kĩ năng tính toán xuất sắc. Hãy tiếp tục phát huy ở các bài toán thực tiễn và hình học nâng cao!`;
  } else if (score >= 8.0) {
    advice = `Thầy Thái chúc mừng em ${studentName || 'học sinh'} đã đạt xếp loại Tốt! Em có nền tảng kiến thức rất vững vàng. `;
    if (vdRate < 70) {
      advice += `Em chỉ cần cẩn thận hơn ở phần Vận dụng (đọc kĩ đề bài toán thực tế và vẽ hình chính xác).`;
    } else {
      advice += `Hãy rà soát kĩ lại các phép tính phân số và làm tròn số để đạt điểm tuyệt đối nhé!`;
    }
  } else if (score >= 7.0) {
    advice = `Chào em ${studentName || 'học sinh'}, bài làm của em đạt xếp loại Khá. Phần Nhận biết định nghĩa em làm khá ổn (${Math.round(nbRate)}%). Tuy nhiên phần Thông hiểu và Vận dụng (${Math.round(thRate)}% - ${Math.round(vdRate)}%) cần rèn luyện thêm: chú ý quy tắc chuyển vế, tính chất góc so le trong và các trường hợp bằng nhau c.c.c, c.g.c, g.c.g.`;
  } else if (score >= 5.0) {
    advice = `Chào em ${studentName || 'học sinh'}, em đã đạt xếp loại Đạt (nắm được kiến thức cơ bản). Thầy Thái khuyên em nên đọc lại các ô tóm tắt kiến thức trong SGK Toán 7, ôn kĩ công thức lũy thừa, căn bậc hai số học và tính tổng 3 góc trong tam giác trước khi thi học kì.`;
  } else {
    advice = `Em ${studentName || 'học sinh'} xếp loại Chưa đạt, cần dành thêm thời gian ôn tập lại lý thuyết căn bản các Chương 1, 2, 3, 4 và 5. Đừng nản lòng! Em hãy vào mục "Ôn Tập Kiến Thức" trong ứng dụng để xem lại ví dụ và làm lại bài kiểm tra này nhé. Thầy tin em sẽ tiến bộ vượt bậc!`;
  }

  return advice;
}
