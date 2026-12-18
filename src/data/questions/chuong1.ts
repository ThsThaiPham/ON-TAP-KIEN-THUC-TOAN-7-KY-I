import { Question } from '../../types';

export const CHUONG_1_QUESTIONS: Question[] = [
  {
    "id": "c1-nb-01",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-1",
    "lessonTitle": "Bài 1: Tập hợp các số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Số hữu tỉ là số có thể viết được dưới dạng nào sau đây?",
    "options": [
      "Dạng $\\frac{a}{b}$ với $a, b \\in \\mathbb{N}$ và $b \\neq 0$",
      "Dạng $\\frac{a}{b}$ với $a, b \\in \\mathbb{Z}$ và $b \\neq 0$",
      "Dạng $\\frac{a}{b}$ với $a, b \\in \\mathbb{Z}$ tuỳ ý",
      "Dạng số thập phân vô hạn không tuần hoàn"
    ],
    "correctAnswer": 1,
    "explanation": "Theo định nghĩa trong SGK Toán 7: Số hữu tỉ là số viết được dưới dạng phân số $\\frac{a}{b}$ với $a, b \\in \\mathbb{Z}$ và $b \\neq 0$. Tập hợp các số hữu tỉ được kí hiệu là $\\mathbb{Q}$.",
    "pedagogicalNote": "Thầy Thái nhắc nhở: Điều kiện mẫu số $b \\neq 0$ và cả tử lẫn mẫu đều là số nguyên ($a, b \\in \\mathbb{Z}$)."
  },
  {
    "id": "c1-nb-02",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-1",
    "lessonTitle": "Bài 1: Tập hợp các số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Khẳng định nào sau đây là ĐÚNG về quan hệ giữa các tập hợp số $\\mathbb{N}$, $\\mathbb{Z}$, $\\mathbb{Q}$?",
    "options": [
      "$\\mathbb{Q} \\subset \\mathbb{Z} \\subset \\mathbb{N}$",
      "$\\mathbb{Z} \\subset \\mathbb{N} \\subset \\mathbb{Q}$",
      "$\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{Q}$",
      "$\\mathbb{N} \\subset \\mathbb{Q} \\subset \\mathbb{Z}$"
    ],
    "correctAnswer": 2,
    "explanation": "Mọi số tự nhiên đều là số nguyên ($\\mathbb{N} \\subset \\mathbb{Z}$). Mọi số nguyên $a$ đều viết được dưới dạng $\\frac{a}{1}$ nên là số hữu tỉ ($\\mathbb{Z} \\subset \\mathbb{Q}$). Do đó $\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{Q}$.",
    "pedagogicalNote": "Thầy Thái khuyên: Vẽ sơ đồ Ven đồng tâm để nhớ $\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{Q}$."
  },
  {
    "id": "c1-nb-03",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-1",
    "lessonTitle": "Bài 1: Tập hợp các số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Số đối của số hữu tỉ $-\\frac{3}{5}$ là:",
    "options": [
      "$-\\frac{5}{3}$",
      "$\\frac{5}{3}$",
      "$-\\frac{3}{5}$",
      "$\\frac{3}{5}$"
    ],
    "correctAnswer": 3,
    "explanation": "Hai số đối nhau có tổng bằng $0$ và nằm về hai phía đối diện, cách đều gốc $0$ trên trục số. Số đối của $-\\frac{3}{5}$ là $-\\left(-\\frac{3}{5}\\right) = \\frac{3}{5}$.",
    "pedagogicalNote": "Chú ý phân biệt số đối (đổi dấu) và số nghịch đảo (lật ngược tử và mẫu)."
  },
  {
    "id": "c1-nb-06",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-1",
    "lessonTitle": "Bài 1: Tập hợp các số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Tập hợp các số hữu tỉ được kí hiệu là chữ cái nào?",
    "options": [
      "$\\mathbb{Q}$",
      "$\\mathbb{Z}$",
      "$\\mathbb{N}$",
      "$\\mathbb{I}$"
    ],
    "correctAnswer": 0,
    "explanation": "Tập hợp các số hữu tỉ được kí hiệu là $\\mathbb{Q}$.",
    "pedagogicalNote": "$\\mathbb{N}$ là số tự nhiên, $\\mathbb{Z}$ là số nguyên, $\\mathbb{Q}$ là số hữu tỉ."
  },
  {
    "id": "c1-nb-07",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-1",
    "lessonTitle": "Bài 1: Tập hợp các số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Trong các khẳng định sau, khẳng định nào SAI?",
    "options": [
      "$-5 \\in \\mathbb{Q}$",
      "$0 \\in \\mathbb{Q}$",
      "$0{,}25 \\in \\mathbb{Q}$",
      "$\\frac{7}{0} \\in \\mathbb{Q}$"
    ],
    "correctAnswer": 3,
    "explanation": "Phân số $\\frac{7}{0}$ có mẫu số bằng $0$ nên không xác định, không phải là số hữu tỉ.",
    "pedagogicalNote": "Mẫu số của một phân số luôn phải khác $0$."
  },
  {
    "id": "c1-nb-08",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-1",
    "lessonTitle": "Bài 1: Tập hợp các số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Trên trục số nằm ngang, điểm biểu diễn số hữu tỉ âm nằm ở vị trí nào so với điểm $0$?",
    "options": [
      "Bên trái điểm $0$",
      "Bên phải điểm $0$",
      "Trùng với điểm $0$",
      "Nằm phía trên điểm $1$"
    ],
    "correctAnswer": 0,
    "explanation": "Trên trục số nằm ngang có chiều dương từ trái sang phải, các số hữu tỉ âm nằm bên trái điểm $0$.",
    "pedagogicalNote": "Số nhỏ hơn luôn nằm bên trái số lớn hơn trên trục số nằm ngang."
  },
  {
    "id": "c1-nb-09",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-1",
    "lessonTitle": "Bài 1: Tập hợp các số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Số hữu tỉ $0$ là:",
    "options": [
      "Số hữu tỉ dương",
      "Số hữu tỉ âm",
      "Không phải số hữu tỉ dương cũng không phải số hữu tỉ âm",
      "Vừa là số hữu tỉ dương vừa là số hữu tỉ âm"
    ],
    "correctAnswer": 2,
    "explanation": "Số $0$ là số hữu tỉ ($0 = \\frac{0}{1}$), nhưng không là số hữu tỉ dương và cũng không là số hữu tỉ âm.",
    "pedagogicalNote": "Tập $\\mathbb{Q}$ gồm: số hữu tỉ âm, số $0$ và số hữu tỉ dương."
  },
  {
    "id": "c1-nb-10",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-1",
    "lessonTitle": "Bài 1: Tập hợp các số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Số đối của số $0$ là:",
    "options": [
      "Không có số đối",
      "$0$",
      "$1$",
      "$-1$"
    ],
    "correctAnswer": 1,
    "explanation": "Vì $0 + 0 = 0$ nên số đối của $0$ là chính số $0$.",
    "pedagogicalNote": "$0$ là số duy nhất có số đối bằng chính nó."
  },
  {
    "id": "c1-nb-11",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-1",
    "lessonTitle": "Bài 1: Tập hợp các số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Cách viết nào sau đây biểu diễn một số hữu tỉ?",
    "options": [
      "$\\frac{4}{0}$",
      "$\\frac{1{,}5}{0}$",
      "$-2\\frac{3}{4}$",
      "$\\frac{0}{0}$"
    ],
    "correctAnswer": 2,
    "explanation": "Hỗn số $-2\\frac{3}{4} = -\\frac{11}{4}$ có tử và mẫu là số nguyên, mẫu khác $0$ nên là số hữu tỉ.",
    "pedagogicalNote": "Mọi số nguyên, số thập phân hữu hạn và hỗn số đều là số hữu tỉ."
  },
  {
    "id": "c1-nb-12",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-1",
    "lessonTitle": "Bài 1: Tập hợp các số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Với hai số hữu tỉ $a$ và $b$ bất kì trên trục số nằm ngang, nếu $a < b$ thì:",
    "options": [
      "Điểm $a$ nằm bên phải điểm $b$",
      "Điểm $a$ trùng với điểm $b$",
      "Điểm $a$ nằm bên trái điểm $b$",
      "Điểm $a$ nằm bên trái điểm $0$ còn điểm $b$ nằm bên phải điểm $0$"
    ],
    "correctAnswer": 2,
    "explanation": "Nếu $a < b$ thì trên trục số nằm ngang, điểm $a$ nằm bên trái điểm $b$.",
    "pedagogicalNote": "Ví dụ $-5 < -2$ nên điểm $-5$ nằm bên trái điểm $-2$."
  },
  {
    "id": "c1-nb-13",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-1",
    "lessonTitle": "Bài 1: Tập hợp các số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Số đối của số hữu tỉ $\\frac{4}{7}$ là:",
    "options": [
      "$-\\frac{4}{7}$",
      "$\\frac{7}{4}$",
      "$-\\frac{7}{4}$",
      "$\\frac{4}{7}$"
    ],
    "correctAnswer": 0,
    "explanation": "Số đối của $\\frac{4}{7}$ là $-\\left(\\frac{4}{7}\\right) = -\\frac{4}{7}$.",
    "pedagogicalNote": "Hai số đối nhau có tổng bằng $0$."
  },
  {
    "id": "c1-nb-14",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-1",
    "lessonTitle": "Bài 1: Tập hợp các số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Số đối của số hữu tỉ $-\\frac{5}{8}$ là:",
    "options": [
      "$-\\frac{8}{5}$",
      "$\\frac{5}{8}$",
      "$\\frac{8}{5}$",
      "$-\\frac{5}{8}$"
    ],
    "correctAnswer": 1,
    "explanation": "Số đối của $-\\frac{5}{8}$ là $-\\left(-\\frac{5}{8}\\right) = \\frac{5}{8}$.",
    "pedagogicalNote": "Hai số đối nhau có tổng bằng $0$."
  },
  {
    "id": "c1-nb-15",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-1",
    "lessonTitle": "Bài 1: Tập hợp các số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Số đối của số hữu tỉ $\\frac{7}{9}$ là:",
    "options": [
      "$\\frac{9}{7}$",
      "$-\\frac{9}{7}$",
      "$-\\frac{7}{9}$",
      "$\\frac{7}{9}$"
    ],
    "correctAnswer": 2,
    "explanation": "Số đối của $\\frac{7}{9}$ là $-\\left(\\frac{7}{9}\\right) = -\\frac{7}{9}$.",
    "pedagogicalNote": "Hai số đối nhau có tổng bằng $0$."
  },
  {
    "id": "c1-nb-16",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-1",
    "lessonTitle": "Bài 1: Tập hợp các số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Số đối của số hữu tỉ $-\\frac{2}{11}$ là:",
    "options": [
      "$-\\frac{11}{2}$",
      "$\\frac{11}{2}$",
      "$-\\frac{2}{11}$",
      "$\\frac{2}{11}$"
    ],
    "correctAnswer": 3,
    "explanation": "Số đối của $-\\frac{2}{11}$ là $-\\left(-\\frac{2}{11}\\right) = \\frac{2}{11}$.",
    "pedagogicalNote": "Hai số đối nhau có tổng bằng $0$."
  },
  {
    "id": "c1-nb-17",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-1",
    "lessonTitle": "Bài 1: Tập hợp các số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Số đối của số hữu tỉ $\\frac{9}{4}$ là:",
    "options": [
      "$-\\frac{9}{4}$",
      "$\\frac{4}{9}$",
      "$-\\frac{4}{9}$",
      "$\\frac{9}{4}$"
    ],
    "correctAnswer": 0,
    "explanation": "Số đối của $\\frac{9}{4}$ là $-\\left(\\frac{9}{4}\\right) = -\\frac{9}{4}$.",
    "pedagogicalNote": "Hai số đối nhau có tổng bằng $0$."
  },
  {
    "id": "c1-nb-18",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-1",
    "lessonTitle": "Bài 1: Tập hợp các số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Số đối của số hữu tỉ $-\\frac{11}{6}$ là:",
    "options": [
      "$-\\frac{6}{11}$",
      "$\\frac{11}{6}$",
      "$\\frac{6}{11}$",
      "$-\\frac{11}{6}$"
    ],
    "correctAnswer": 1,
    "explanation": "Số đối của $-\\frac{11}{6}$ là $-\\left(-\\frac{11}{6}\\right) = \\frac{11}{6}$.",
    "pedagogicalNote": "Hai số đối nhau có tổng bằng $0$."
  },
  {
    "id": "c1-nb-19",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-1",
    "lessonTitle": "Bài 1: Tập hợp các số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Số đối của số hữu tỉ $\\frac{5}{12}$ là:",
    "options": [
      "$\\frac{12}{5}$",
      "$-\\frac{12}{5}$",
      "$-\\frac{5}{12}$",
      "$\\frac{5}{12}$"
    ],
    "correctAnswer": 2,
    "explanation": "Số đối của $\\frac{5}{12}$ là $-\\left(\\frac{5}{12}\\right) = -\\frac{5}{12}$.",
    "pedagogicalNote": "Hai số đối nhau có tổng bằng $0$."
  },
  {
    "id": "c1-nb-20",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-1",
    "lessonTitle": "Bài 1: Tập hợp các số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Số đối của số hữu tỉ $-\\frac{8}{15}$ là:",
    "options": [
      "$-\\frac{15}{8}$",
      "$\\frac{15}{8}$",
      "$-\\frac{8}{15}$",
      "$\\frac{8}{15}$"
    ],
    "correctAnswer": 3,
    "explanation": "Số đối của $-\\frac{8}{15}$ là $-\\left(-\\frac{8}{15}\\right) = \\frac{8}{15}$.",
    "pedagogicalNote": "Hai số đối nhau có tổng bằng $0$."
  },
  {
    "id": "c1-nb-21",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-1",
    "lessonTitle": "Bài 1: Tập hợp các số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Số đối của số hữu tỉ $\\frac{3}{10}$ là:",
    "options": [
      "$-\\frac{3}{10}$",
      "$\\frac{10}{3}$",
      "$-\\frac{10}{3}$",
      "$\\frac{3}{10}$"
    ],
    "correctAnswer": 0,
    "explanation": "Số đối của $\\frac{3}{10}$ là $-\\left(\\frac{3}{10}\\right) = -\\frac{3}{10}$.",
    "pedagogicalNote": "Hai số đối nhau có tổng bằng $0$."
  },
  {
    "id": "c1-nb-22",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-1",
    "lessonTitle": "Bài 1: Tập hợp các số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Số đối của số hữu tỉ $-\\frac{7}{13}$ là:",
    "options": [
      "$-\\frac{13}{7}$",
      "$\\frac{7}{13}$",
      "$\\frac{13}{7}$",
      "$-\\frac{7}{13}$"
    ],
    "correctAnswer": 1,
    "explanation": "Số đối của $-\\frac{7}{13}$ là $-\\left(-\\frac{7}{13}\\right) = \\frac{7}{13}$.",
    "pedagogicalNote": "Hai số đối nhau có tổng bằng $0$."
  },
  {
    "id": "c1-th-b1-1",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-1",
    "lessonTitle": "Bài 1: Tập hợp các số hữu tỉ",
    "difficulty": "Thông hiểu",
    "content": "Viết số thập phân $0{,}6$ dưới dạng phân số tối giản ta được:",
    "options": [
      "$\\frac{3}{5}$",
      "$-\\frac{3}{5}$",
      "$\\frac{5}{3}$",
      "$\\frac{3}{10}$"
    ],
    "correctAnswer": 0,
    "explanation": "Ta đổi $0{,}6$ thành phân số thập phân rồi rút gọn tối giản được $\\frac{3}{5}$.",
    "pedagogicalNote": "Luôn chia cả tử và mẫu cho ước chung lớn nhất để được phân số tối giản."
  },
  {
    "id": "c1-th-b1-2",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-1",
    "lessonTitle": "Bài 1: Tập hợp các số hữu tỉ",
    "difficulty": "Thông hiểu",
    "content": "Viết số thập phân $-1{,}25$ dưới dạng phân số tối giản ta được:",
    "options": [
      "$\\frac{5}{4}$",
      "$-\\frac{5}{4}$",
      "$-\\frac{4}{5}$",
      "$-\\frac{25}{2}$"
    ],
    "correctAnswer": 1,
    "explanation": "Ta đổi $-1{,}25$ thành phân số thập phân rồi rút gọn tối giản được $-\\frac{5}{4}$.",
    "pedagogicalNote": "Luôn chia cả tử và mẫu cho ước chung lớn nhất để được phân số tối giản."
  },
  {
    "id": "c1-th-b1-3",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-1",
    "lessonTitle": "Bài 1: Tập hợp các số hữu tỉ",
    "difficulty": "Thông hiểu",
    "content": "Viết số thập phân $2{,}4$ dưới dạng phân số tối giản ta được:",
    "options": [
      "$\\frac{5}{12}$",
      "$-\\frac{12}{5}$",
      "$\\frac{12}{5}$",
      "$\\frac{6}{25}$"
    ],
    "correctAnswer": 2,
    "explanation": "Ta đổi $2{,}4$ thành phân số thập phân rồi rút gọn tối giản được $\\frac{12}{5}$.",
    "pedagogicalNote": "Luôn chia cả tử và mẫu cho ước chung lớn nhất để được phân số tối giản."
  },
  {
    "id": "c1-th-b1-4",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-1",
    "lessonTitle": "Bài 1: Tập hợp các số hữu tỉ",
    "difficulty": "Thông hiểu",
    "content": "Viết số thập phân $-0{,}75$ dưới dạng phân số tối giản ta được:",
    "options": [
      "$\\frac{3}{4}$",
      "$-\\frac{4}{3}$",
      "$-\\frac{7}{5}$",
      "$-\\frac{3}{4}$"
    ],
    "correctAnswer": 3,
    "explanation": "Ta đổi $-0{,}75$ thành phân số thập phân rồi rút gọn tối giản được $-\\frac{3}{4}$.",
    "pedagogicalNote": "Luôn chia cả tử và mẫu cho ước chung lớn nhất để được phân số tối giản."
  },
  {
    "id": "c1-th-b1-5",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-1",
    "lessonTitle": "Bài 1: Tập hợp các số hữu tỉ",
    "difficulty": "Thông hiểu",
    "content": "Viết số thập phân $0{,}35$ dưới dạng phân số tối giản ta được:",
    "options": [
      "$\\frac{7}{20}$",
      "$-\\frac{7}{20}$",
      "$\\frac{20}{7}$",
      "$\\frac{3}{5}$"
    ],
    "correctAnswer": 0,
    "explanation": "Ta đổi $0{,}35$ thành phân số thập phân rồi rút gọn tối giản được $\\frac{7}{20}$.",
    "pedagogicalNote": "Luôn chia cả tử và mẫu cho ước chung lớn nhất để được phân số tối giản."
  },
  {
    "id": "c1-th-b1-6",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-1",
    "lessonTitle": "Bài 1: Tập hợp các số hữu tỉ",
    "difficulty": "Thông hiểu",
    "content": "Hỗn số $2\\frac{3}{4}$ viết dưới dạng phân số là:",
    "options": [
      "$\\frac{5}{2}$",
      "$\\frac{11}{4}$",
      "$-\\frac{11}{4}$",
      "$\\frac{5}{4}$"
    ],
    "correctAnswer": 1,
    "explanation": "Ta giữ dấu và đổi phần hỗn số: $2\\frac{3}{4} = \\frac{2 \\cdot 4 + 3}{4} = \\frac{11}{4}$.",
    "pedagogicalNote": "Khi đổi hỗn số âm ra phân số, không cộng dấu trừ vào phần nguyên trước khi nhân."
  },
  {
    "id": "c1-th-b1-7",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-1",
    "lessonTitle": "Bài 1: Tập hợp các số hữu tỉ",
    "difficulty": "Thông hiểu",
    "content": "Hỗn số $-1\\frac{2}{5}$ viết dưới dạng phân số là:",
    "options": [
      "$\\frac{7}{5}$",
      "$-\\frac{3}{5}$",
      "$-\\frac{7}{5}$",
      "$-1$"
    ],
    "correctAnswer": 2,
    "explanation": "Ta giữ dấu và đổi phần hỗn số: $-1\\frac{2}{5} = -\\frac{1 \\cdot 5 + 2}{5} = -\\frac{7}{5}$.",
    "pedagogicalNote": "Khi đổi hỗn số âm ra phân số, không cộng dấu trừ vào phần nguyên trước khi nhân."
  },
  {
    "id": "c1-th-b1-8",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-1",
    "lessonTitle": "Bài 1: Tập hợp các số hữu tỉ",
    "difficulty": "Thông hiểu",
    "content": "Hỗn số $3\\frac{1}{6}$ viết dưới dạng phân số là:",
    "options": [
      "$\\frac{3}{2}$",
      "$-\\frac{19}{6}$",
      "$\\frac{2}{3}$",
      "$\\frac{19}{6}$"
    ],
    "correctAnswer": 3,
    "explanation": "Ta giữ dấu và đổi phần hỗn số: $3\\frac{1}{6} = \\frac{3 \\cdot 6 + 1}{6} = \\frac{19}{6}$.",
    "pedagogicalNote": "Khi đổi hỗn số âm ra phân số, không cộng dấu trừ vào phần nguyên trước khi nhân."
  },
  {
    "id": "c1-th-b1-9",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-1",
    "lessonTitle": "Bài 1: Tập hợp các số hữu tỉ",
    "difficulty": "Thông hiểu",
    "content": "Hỗn số $-2\\frac{5}{8}$ viết dưới dạng phân số là:",
    "options": [
      "$-\\frac{21}{8}$",
      "$-\\frac{9}{4}$",
      "$\\frac{21}{8}$",
      "$-\\frac{7}{8}$"
    ],
    "correctAnswer": 0,
    "explanation": "Ta giữ dấu và đổi phần hỗn số: $-2\\frac{5}{8} = -\\frac{2 \\cdot 8 + 5}{8} = -\\frac{21}{8}$.",
    "pedagogicalNote": "Khi đổi hỗn số âm ra phân số, không cộng dấu trừ vào phần nguyên trước khi nhân."
  },
  {
    "id": "c1-th-b1-10",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-1",
    "lessonTitle": "Bài 1: Tập hợp các số hữu tỉ",
    "difficulty": "Thông hiểu",
    "content": "Hỗn số $4\\frac{1}{3}$ viết dưới dạng phân số là:",
    "options": [
      "$\\frac{7}{3}$",
      "$\\frac{13}{3}$",
      "$-\\frac{13}{3}$",
      "$\\frac{5}{3}$"
    ],
    "correctAnswer": 1,
    "explanation": "Ta giữ dấu và đổi phần hỗn số: $4\\frac{1}{3} = \\frac{4 \\cdot 3 + 1}{3} = \\frac{13}{3}$.",
    "pedagogicalNote": "Khi đổi hỗn số âm ra phân số, không cộng dấu trừ vào phần nguyên trước khi nhân."
  },
  {
    "id": "c1-th-b1-11",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-1",
    "lessonTitle": "Bài 1: Tập hợp các số hữu tỉ",
    "difficulty": "Thông hiểu",
    "content": "So sánh hai số hữu tỉ $-\\frac{3}{4}$ và $-\\frac{4}{5}$:",
    "options": [
      "$-\\frac{3}{4} > -\\frac{4}{5}$",
      "$-\\frac{3}{4} < -\\frac{4}{5}$",
      "$-\\frac{3}{4} = -\\frac{4}{5}$",
      "$-\\frac{3}{4} \\ge -\\frac{4}{5}$"
    ],
    "correctAnswer": 0,
    "explanation": "Quy đồng mẫu chung $20$: $-\\frac{3}{4} = -\\frac{15}{20}$ và $-\\frac{4}{5} = -\\frac{16}{20}$. Vì $-15 > -16$ nên $-\\frac{3}{4} > -\\frac{4}{5}$.",
    "pedagogicalNote": "Khi so sánh hai số hữu tỉ âm, số nào có giá trị tuyệt đối lớn hơn thì số đó nhỏ hơn."
  },
  {
    "id": "c1-th-b1-12",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-1",
    "lessonTitle": "Bài 1: Tập hợp các số hữu tỉ",
    "difficulty": "Thông hiểu",
    "content": "So sánh hai số hữu tỉ $-\\frac{5}{6}$ và $-\\frac{7}{8}$:",
    "options": [
      "$-\\frac{5}{6} < -\\frac{7}{8}$",
      "$-\\frac{5}{6} > -\\frac{7}{8}$",
      "$-\\frac{5}{6} = -\\frac{7}{8}$",
      "$-\\frac{5}{6} \\ge -\\frac{7}{8}$"
    ],
    "correctAnswer": 1,
    "explanation": "Quy đồng mẫu chung $24$: $-\\frac{5}{6} = -\\frac{20}{24}$ và $-\\frac{7}{8} = -\\frac{21}{24}$. Vì $-20 > -21$ nên $-\\frac{5}{6} > -\\frac{7}{8}$.",
    "pedagogicalNote": "Khi so sánh hai số hữu tỉ âm, số nào có giá trị tuyệt đối lớn hơn thì số đó nhỏ hơn."
  },
  {
    "id": "c1-th-b1-13",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-1",
    "lessonTitle": "Bài 1: Tập hợp các số hữu tỉ",
    "difficulty": "Thông hiểu",
    "content": "So sánh hai số hữu tỉ $-\\frac{2}{3}$ và $-\\frac{3}{4}$:",
    "options": [
      "$-\\frac{2}{3} < -\\frac{3}{4}$",
      "$-\\frac{2}{3} = -\\frac{3}{4}$",
      "$-\\frac{2}{3} > -\\frac{3}{4}$",
      "$-\\frac{2}{3} \\ge -\\frac{3}{4}$"
    ],
    "correctAnswer": 2,
    "explanation": "Quy đồng mẫu chung $12$: $-\\frac{2}{3} = -\\frac{8}{12}$ và $-\\frac{3}{4} = -\\frac{9}{12}$. Vì $-8 > -9$ nên $-\\frac{2}{3} > -\\frac{3}{4}$.",
    "pedagogicalNote": "Khi so sánh hai số hữu tỉ âm, số nào có giá trị tuyệt đối lớn hơn thì số đó nhỏ hơn."
  },
  {
    "id": "c1-th-b1-14",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-1",
    "lessonTitle": "Bài 1: Tập hợp các số hữu tỉ",
    "difficulty": "Thông hiểu",
    "content": "So sánh hai số hữu tỉ $-\\frac{7}{10}$ và $-\\frac{3}{5}$:",
    "options": [
      "$-\\frac{7}{10} > -\\frac{3}{5}$",
      "$-\\frac{7}{10} = -\\frac{3}{5}$",
      "$-\\frac{7}{10} \\ge -\\frac{3}{5}$",
      "$-\\frac{7}{10} < -\\frac{3}{5}$"
    ],
    "correctAnswer": 3,
    "explanation": "Quy đồng mẫu chung $10$: $-\\frac{3}{5} = -\\frac{6}{10}$. Vì $-7 < -6$ nên $-\\frac{7}{10} < -\\frac{3}{5}$.",
    "pedagogicalNote": "Khi so sánh hai số hữu tỉ âm, số nào có giá trị tuyệt đối lớn hơn thì số đó nhỏ hơn."
  },
  {
    "id": "c1-th-b1-15",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-1",
    "lessonTitle": "Bài 1: Tập hợp các số hữu tỉ",
    "difficulty": "Thông hiểu",
    "content": "So sánh hai số hữu tỉ $\\frac{5}{-6}$ và $-\\frac{10}{12}$:",
    "options": [
      "$\\frac{5}{-6} = -\\frac{10}{12}$",
      "$\\frac{5}{-6} < -\\frac{10}{12}$",
      "$\\frac{5}{-6} > -\\frac{10}{12}$",
      "$\\frac{5}{-6} \\ge -\\frac{10}{12}$"
    ],
    "correctAnswer": 0,
    "explanation": "Ta có $\\frac{5}{-6} = -\\frac{5}{6}$ và $-\\frac{10}{12} = -\\frac{5}{6}$, nên hai số hữu tỉ này bằng nhau.",
    "pedagogicalNote": "Khi so sánh hai số hữu tỉ âm, số nào có giá trị tuyệt đối lớn hơn thì số đó nhỏ hơn."
  },
  {
    "id": "c1-vd-b1-1",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-1",
    "lessonTitle": "Bài 1: Tập hợp các số hữu tỉ",
    "difficulty": "Vận dụng",
    "content": "Chỉ số WHtR được tính bằng tỉ số giữa số đo vòng bụng và chiều cao (cùng đơn vị). Bác Bình cao $170\\text{ cm}$ và có vòng bụng $85\\text{ cm}$. Chỉ số WHtR của Bác Bình là:",
    "options": [
      "$0{,}5$",
      "$0{,}6$",
      "$2$",
      "$0{,}42$"
    ],
    "correctAnswer": 0,
    "explanation": "Chỉ số WHtR của Bác Bình là $\\frac{85}{170} = 0{,}5$ (Tốt).",
    "pedagogicalNote": "Bài toán thực tế chỉ số sức khoẻ WHtR trong Bài 1 SGK Toán 7 KNTT."
  },
  {
    "id": "c1-vd-b1-2",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-1",
    "lessonTitle": "Bài 1: Tập hợp các số hữu tỉ",
    "difficulty": "Vận dụng",
    "content": "Chỉ số WHtR được tính bằng tỉ số giữa số đo vòng bụng và chiều cao (cùng đơn vị). Chú Hùng cao $160\\text{ cm}$ và có vòng bụng $96\\text{ cm}$. Chỉ số WHtR của Chú Hùng là:",
    "options": [
      "$0{,}7$",
      "$0{,}6$",
      "$1{,}67$",
      "$0{,}52$"
    ],
    "correctAnswer": 1,
    "explanation": "Chỉ số WHtR của Chú Hùng là $\\frac{96}{160} = 0{,}6$ (Thừa cân).",
    "pedagogicalNote": "Bài toán thực tế chỉ số sức khoẻ WHtR trong Bài 1 SGK Toán 7 KNTT."
  },
  {
    "id": "c1-vd-b1-3",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-1",
    "lessonTitle": "Bài 1: Tập hợp các số hữu tỉ",
    "difficulty": "Vận dụng",
    "content": "Chỉ số WHtR được tính bằng tỉ số giữa số đo vòng bụng và chiều cao (cùng đơn vị). Cô Lan cao $160\\text{ cm}$ và có vòng bụng $72\\text{ cm}$. Chỉ số WHtR của Cô Lan là:",
    "options": [
      "$0{,}55$",
      "$2{,}22$",
      "$0{,}45$",
      "$0{,}37$"
    ],
    "correctAnswer": 2,
    "explanation": "Chỉ số WHtR của Cô Lan là $\\frac{72}{160} = 0{,}45$ (Tốt).",
    "pedagogicalNote": "Bài toán thực tế chỉ số sức khoẻ WHtR trong Bài 1 SGK Toán 7 KNTT."
  },
  {
    "id": "c1-vd-b1-4",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-1",
    "lessonTitle": "Bài 1: Tập hợp các số hữu tỉ",
    "difficulty": "Vận dụng",
    "content": "Chỉ số WHtR được tính bằng tỉ số giữa số đo vòng bụng và chiều cao (cùng đơn vị). Anh Minh cao $175\\text{ cm}$ và có vòng bụng $105\\text{ cm}$. Chỉ số WHtR của Anh Minh là:",
    "options": [
      "$0{,}7$",
      "$1{,}67$",
      "$0{,}52$",
      "$0{,}6$"
    ],
    "correctAnswer": 3,
    "explanation": "Chỉ số WHtR của Anh Minh là $\\frac{105}{175} = 0{,}6$ (Thừa cân).",
    "pedagogicalNote": "Bài toán thực tế chỉ số sức khoẻ WHtR trong Bài 1 SGK Toán 7 KNTT."
  },
  {
    "id": "c1-vd-b1-5",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-1",
    "lessonTitle": "Bài 1: Tập hợp các số hữu tỉ",
    "difficulty": "Vận dụng",
    "content": "Có bao nhiêu số nguyên $x$ thoả mãn $-\\frac{7}{2}$ $< x <$ $\\frac{5}{2}$?",
    "options": [
      "6 số nguyên",
      "5 số nguyên",
      "7 số nguyên",
      "8 số nguyên"
    ],
    "correctAnswer": 0,
    "explanation": "Đổi ra số thập phân: $-\\frac{7}{2}$ $= -3{,}5$ và $\\frac{5}{2}$ $= 2{,}5$. Các số nguyên $x$ thoả mãn là: $-3; -2; -1; 0; 1; 2$, gồm $6$ số nguyên.",
    "pedagogicalNote": "Đổi hai đầu mút ra hỗn số hoặc số thập phân rồi liệt kê các số nguyên nằm giữa."
  },
  {
    "id": "c1-vd-b1-6",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-1",
    "lessonTitle": "Bài 1: Tập hợp các số hữu tỉ",
    "difficulty": "Vận dụng",
    "content": "Có bao nhiêu số nguyên $x$ thoả mãn $-\\frac{9}{4}$ $< x <$ $\\frac{7}{4}$?",
    "options": [
      "3 số nguyên",
      "4 số nguyên",
      "5 số nguyên",
      "6 số nguyên"
    ],
    "correctAnswer": 1,
    "explanation": "Đổi ra số thập phân: $-\\frac{9}{4}$ $= -2{,}25$ và $\\frac{7}{4}$ $= 1{,}75$. Các số nguyên $x$ thoả mãn là: $-2; -1; 0; 1$, gồm $4$ số nguyên.",
    "pedagogicalNote": "Đổi hai đầu mút ra hỗn số hoặc số thập phân rồi liệt kê các số nguyên nằm giữa."
  },
  {
    "id": "c1-vd-b1-7",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-1",
    "lessonTitle": "Bài 1: Tập hợp các số hữu tỉ",
    "difficulty": "Vận dụng",
    "content": "Có bao nhiêu số nguyên $x$ thoả mãn $-\\frac{11}{3}$ $< x <$ $\\frac{4}{3}$?",
    "options": [
      "4 số nguyên",
      "6 số nguyên",
      "5 số nguyên",
      "7 số nguyên"
    ],
    "correctAnswer": 2,
    "explanation": "Đổi ra số thập phân: $-\\frac{11}{3}$ $= -3{,}67$ và $\\frac{4}{3}$ $= 1{,}33$. Các số nguyên $x$ thoả mãn là: $-3; -2; -1; 0; 1$, gồm $5$ số nguyên.",
    "pedagogicalNote": "Đổi hai đầu mút ra hỗn số hoặc số thập phân rồi liệt kê các số nguyên nằm giữa."
  },
  {
    "id": "c1-vd-b1-8",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-1",
    "lessonTitle": "Bài 1: Tập hợp các số hữu tỉ",
    "difficulty": "Vận dụng",
    "content": "Có bao nhiêu số nguyên $x$ thoả mãn $-\\frac{5}{2}$ $< x <$ $\\frac{7}{2}$?",
    "options": [
      "5 số nguyên",
      "7 số nguyên",
      "8 số nguyên",
      "6 số nguyên"
    ],
    "correctAnswer": 3,
    "explanation": "Đổi ra số thập phân: $-\\frac{5}{2}$ $= -2{,}5$ và $\\frac{7}{2}$ $= 3{,}5$. Các số nguyên $x$ thoả mãn là: $-2; -1; 0; 1; 2; 3$, gồm $6$ số nguyên.",
    "pedagogicalNote": "Đổi hai đầu mút ra hỗn số hoặc số thập phân rồi liệt kê các số nguyên nằm giữa."
  },
  {
    "id": "c1-vd-b1-9",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-1",
    "lessonTitle": "Bài 1: Tập hợp các số hữu tỉ",
    "difficulty": "Vận dụng",
    "content": "Có bao nhiêu số nguyên $x$ thoả mãn $-\\frac{13}{5}$ $< x <$ $\\frac{11}{5}$?",
    "options": [
      "5 số nguyên",
      "4 số nguyên",
      "6 số nguyên",
      "7 số nguyên"
    ],
    "correctAnswer": 0,
    "explanation": "Đổi ra số thập phân: $-\\frac{13}{5}$ $= -2{,}6$ và $\\frac{11}{5}$ $= 2{,}2$. Các số nguyên $x$ thoả mãn là: $-2; -1; 0; 1; 2$, gồm $5$ số nguyên.",
    "pedagogicalNote": "Đổi hai đầu mút ra hỗn số hoặc số thập phân rồi liệt kê các số nguyên nằm giữa."
  },
  {
    "id": "c1-vd-b1-10",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-1",
    "lessonTitle": "Bài 1: Tập hợp các số hữu tỉ",
    "difficulty": "Vận dụng",
    "content": "Có bao nhiêu số nguyên $x$ thoả mãn $-\\frac{10}{3}$ $< x <$ $-\\frac{1}{3}$?",
    "options": [
      "2 số nguyên",
      "3 số nguyên",
      "4 số nguyên",
      "5 số nguyên"
    ],
    "correctAnswer": 1,
    "explanation": "Đổi ra số thập phân: $-\\frac{10}{3}$ $= -3{,}33$ và $-\\frac{1}{3}$ $= -0{,}33$. Các số nguyên $x$ thoả mãn là: $-3; -2; -1$, gồm $3$ số nguyên.",
    "pedagogicalNote": "Đổi hai đầu mút ra hỗn số hoặc số thập phân rồi liệt kê các số nguyên nằm giữa."
  },
  {
    "id": "c1-vd-b1-11",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-1",
    "lessonTitle": "Bài 1: Tập hợp các số hữu tỉ",
    "difficulty": "Vận dụng",
    "content": "Tìm số nguyên $x$ biết $\\frac{x}{40}$ và $-\\frac{5}{8}$ biểu diễn cùng một số hữu tỉ:",
    "options": [
      "$x = -25$",
      "$x = 25$",
      "$x = -23$",
      "$x = -28$"
    ],
    "correctAnswer": 0,
    "explanation": "Ta có $\\frac{x}{40} = -\\frac{5}{8} \\Rightarrow x = \\frac{-5 \\cdot (40)}{8} = -25$.",
    "pedagogicalNote": "Hai phân số $\\frac{a}{b}$ và $\\frac{c}{d}$ bằng nhau khi $a \\cdot d = b \\cdot c$."
  },
  {
    "id": "c1-vd-b1-12",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-1",
    "lessonTitle": "Bài 1: Tập hợp các số hữu tỉ",
    "difficulty": "Vận dụng",
    "content": "Tìm số nguyên $x$ biết $\\frac{x}{-28}$ và $-\\frac{3}{7}$ biểu diễn cùng một số hữu tỉ:",
    "options": [
      "$x = -12$",
      "$x = 12$",
      "$x = 14$",
      "$x = 9$"
    ],
    "correctAnswer": 1,
    "explanation": "Ta có $\\frac{x}{-28} = -\\frac{3}{7} \\Rightarrow x = \\frac{-3 \\cdot (-28)}{7} = 12$.",
    "pedagogicalNote": "Hai phân số $\\frac{a}{b}$ và $\\frac{c}{d}$ bằng nhau khi $a \\cdot d = b \\cdot c$."
  },
  {
    "id": "c1-vd-b1-13",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-1",
    "lessonTitle": "Bài 1: Tập hợp các số hữu tỉ",
    "difficulty": "Vận dụng",
    "content": "Tìm số nguyên $x$ biết $\\frac{x}{36}$ và $\\frac{4}{-9}$ biểu diễn cùng một số hữu tỉ:",
    "options": [
      "$x = 16$",
      "$x = -14$",
      "$x = -16$",
      "$x = -19$"
    ],
    "correctAnswer": 2,
    "explanation": "Ta có $\\frac{x}{36} = \\frac{4}{-9} \\Rightarrow x = \\frac{4 \\cdot (36)}{-9} = -16$.",
    "pedagogicalNote": "Hai phân số $\\frac{a}{b}$ và $\\frac{c}{d}$ bằng nhau khi $a \\cdot d = b \\cdot c$."
  },
  {
    "id": "c1-vd-b1-14",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-1",
    "lessonTitle": "Bài 1: Tập hợp các số hữu tỉ",
    "difficulty": "Vận dụng",
    "content": "Tìm số nguyên $x$ biết $\\frac{x}{60}$ và $-\\frac{5}{12}$ biểu diễn cùng một số hữu tỉ:",
    "options": [
      "$x = 25$",
      "$x = -23$",
      "$x = -28$",
      "$x = -25$"
    ],
    "correctAnswer": 3,
    "explanation": "Ta có $\\frac{x}{60} = -\\frac{5}{12} \\Rightarrow x = \\frac{-5 \\cdot (60)}{12} = -25$.",
    "pedagogicalNote": "Hai phân số $\\frac{a}{b}$ và $\\frac{c}{d}$ bằng nhau khi $a \\cdot d = b \\cdot c$."
  },
  {
    "id": "c1-vd-b1-15",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-1",
    "lessonTitle": "Bài 1: Tập hợp các số hữu tỉ",
    "difficulty": "Vận dụng",
    "content": "Tìm số nguyên $x$ biết $\\frac{x}{45}$ và $\\frac{7}{-15}$ biểu diễn cùng một số hữu tỉ:",
    "options": [
      "$x = -21$",
      "$x = 21$",
      "$x = -19$",
      "$x = -24$"
    ],
    "correctAnswer": 0,
    "explanation": "Ta có $\\frac{x}{45} = \\frac{7}{-15} \\Rightarrow x = \\frac{7 \\cdot (45)}{-15} = -21$.",
    "pedagogicalNote": "Hai phân số $\\frac{a}{b}$ và $\\frac{c}{d}$ bằng nhau khi $a \\cdot d = b \\cdot c$."
  },
  {
    "id": "c1-nb-b2-1",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-2",
    "lessonTitle": "Bài 2: Cộng, trừ, nhân, chia số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Quy tắc dấu ngoặc: Khi bỏ dấu ngoặc có dấu \"$-$\" đứng trước, ta phải:",
    "options": [
      "Đổi dấu tất cả các số hạng trong ngoặc",
      "Giữ nguyên dấu tất cả các số hạng trong ngoặc",
      "Chỉ đổi dấu số hạng đầu tiên trong ngoặc",
      "Đổi dấu các số hạng âm và giữ nguyên các số hạng dương"
    ],
    "correctAnswer": 0,
    "explanation": "Khi bỏ dấu ngoặc có dấu \"$-$\" đằng trước, ta phải đổi dấu tất cả các số hạng trong ngoặc: dấu \"$+$\" đổi thành \"$-$\" và dấu \"$-$\" đổi thành \"$+$\".",
    "pedagogicalNote": "Dấu cộng trước ngoặc giữ nguyên dấu; dấu trừ trước ngoặc đổi dấu mọi số hạng bên trong."
  },
  {
    "id": "c1-nb-b2-2",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-2",
    "lessonTitle": "Bài 2: Cộng, trừ, nhân, chia số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Số nghịch đảo của số hữu tỉ $-\\frac{5}{7}$ là:",
    "options": [
      "$\\frac{5}{7}$",
      "$-\\frac{7}{5}$",
      "$\\frac{7}{5}$",
      "$-\\frac{5}{7}$"
    ],
    "correctAnswer": 1,
    "explanation": "Hai số nghịch đảo có tích bằng $1$. Vì $\\left(-\\frac{5}{7}\\right) \\cdot \\left(-\\frac{7}{5}\\right) = 1$ nên số nghịch đảo của $-\\frac{5}{7}$ là $-\\frac{7}{5}$.",
    "pedagogicalNote": "Số nghịch đảo giữ nguyên dấu và đảo ngược tử số, mẫu số."
  },
  {
    "id": "c1-nb-b2-3",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-2",
    "lessonTitle": "Bài 2: Cộng, trừ, nhân, chia số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Với hai số hữu tỉ $a, b$ ($b \\neq 0$), phép chia $a : b$ bằng:",
    "options": [
      "$a \\cdot b$",
      "$a \\cdot (-b)$",
      "$a \\cdot \\frac{1}{b}$",
      "$b \\cdot \\frac{1}{a}$"
    ],
    "correctAnswer": 2,
    "explanation": "Muốn chia một số hữu tỉ $a$ cho một số hữu tỉ $b$ khác $0$, ta nhân $a$ với số nghịch đảo của $b$: $a : b = a \\cdot \\frac{1}{b}$.",
    "pedagogicalNote": "Chia phân số là nhân với phân số nghịch đảo."
  },
  {
    "id": "c1-nb-b2-4",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-2",
    "lessonTitle": "Bài 2: Cộng, trừ, nhân, chia số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Phép cộng các số hữu tỉ KHÔNG có tính chất nào dưới đây?",
    "options": [
      "Tính chất giao hoán: $a + b = b + a$",
      "Tính chất kết hợp: $(a + b) + c = a + (b + c)$",
      "Cộng với số $0$: $a + 0 = a$",
      "Mỗi số cộng với số đối của nó bằng $1$"
    ],
    "correctAnswer": 3,
    "explanation": "Tổng của hai số đối nhau luôn bằng $0$ ($a + (-a) = 0$), không phải bằng $1$.",
    "pedagogicalNote": "Tổng hai số đối bằng $0$; tích hai số nghịch đảo bằng $1$."
  },
  {
    "id": "c1-nb-b2-5",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-2",
    "lessonTitle": "Bài 2: Cộng, trừ, nhân, chia số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Kết quả của phép nhân hai số hữu tỉ âm luôn là:",
    "options": [
      "Một số hữu tỉ dương",
      "Một số hữu tỉ âm",
      "Số $0$",
      "Một số nguyên âm"
    ],
    "correctAnswer": 0,
    "explanation": "Tích của hai số hữu tỉ cùng dấu luôn là một số hữu tỉ dương.",
    "pedagogicalNote": "Quy tắc dấu: Âm nhân âm bằng dương; âm nhân dương bằng âm."
  },
  {
    "id": "c1-nb-b2-6",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-2",
    "lessonTitle": "Bài 2: Cộng, trừ, nhân, chia số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Khi bỏ dấu ngoặc trong biểu thức $a - (b - c + d)$ ta được:",
    "options": [
      "$a - b - c + d$",
      "$a - b + c - d$",
      "$a + b - c + d$",
      "$a - b + c + d$"
    ],
    "correctAnswer": 1,
    "explanation": "Vì trước ngoặc có dấu \"$-$\" nên ta đổi dấu mọi số hạng bên trong: $+b \\rightarrow -b$, $-c \\rightarrow +c$, $+d \\rightarrow -d$.",
    "pedagogicalNote": "Cẩn thận đổi dấu cả số hạng ở cuối ngoặc."
  },
  {
    "id": "c1-nb-b2-7",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-2",
    "lessonTitle": "Bài 2: Cộng, trừ, nhân, chia số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Số nào sau đây KHÔNG có số nghịch đảo?",
    "options": [
      "$1$",
      "$-1$",
      "$0$",
      "$\\frac{1}{2}$"
    ],
    "correctAnswer": 2,
    "explanation": "Số $0$ không có số nghịch đảo vì không có số nào nhân với $0$ bằng $1$.",
    "pedagogicalNote": "Mọi số hữu tỉ khác $0$ đều có duy nhất một số nghịch đảo."
  },
  {
    "id": "c1-nb-b2-8",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-2",
    "lessonTitle": "Bài 2: Cộng, trừ, nhân, chia số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Tính chất phân phối của phép nhân đối với phép cộng các số hữu tỉ là:",
    "options": [
      "$a \\cdot (b + c) = a \\cdot b + c$",
      "$a \\cdot (b + c) = (a + b) \\cdot (a + c)$",
      "$a \\cdot (b + c) = a \\cdot b + a \\cdot c$",
      "$a + (b \\cdot c) = (a + b) \\cdot (a + c)$"
    ],
    "correctAnswer": 2,
    "explanation": "Tính chất phân phối: $a \\cdot (b + c) = a \\cdot b + a \\cdot c$.",
    "pedagogicalNote": "Tính chất này rất hữu ích khi đặt thừa số chung để tính nhanh."
  },
  {
    "id": "c1-nb-b2-9",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-2",
    "lessonTitle": "Bài 2: Cộng, trừ, nhân, chia số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Với $m \\neq 0$, công thức cộng hai phân số cùng mẫu $\\frac{a}{m} + \\frac{b}{m}$ là:",
    "options": [
      "$\\frac{a + b}{2m}$",
      "$\\frac{a + b}{m}$",
      "$\\frac{a \\cdot b}{m}$",
      "$\\frac{a + b}{m^2}$"
    ],
    "correctAnswer": 1,
    "explanation": "Muốn cộng hai phân số cùng mẫu, ta cộng các tử và giữ nguyên mẫu: $\\frac{a}{m} + \\frac{b}{m} = \\frac{a + b}{m}$.",
    "pedagogicalNote": "Không bao giờ cộng hai mẫu số với nhau."
  },
  {
    "id": "c1-nb-b2-10",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-2",
    "lessonTitle": "Bài 2: Cộng, trừ, nhân, chia số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Với $b \\neq 0, d \\neq 0$, công thức nhân hai phân số $\\frac{a}{b} \\cdot \\frac{c}{d}$ là:",
    "options": [
      "$\\frac{a \\cdot d}{b \\cdot c}$",
      "$\\frac{a + c}{b + d}$",
      "$\\frac{a \\cdot c}{b \\cdot d}$",
      "$\\frac{a \\cdot c}{b + d}$"
    ],
    "correctAnswer": 2,
    "explanation": "Muốn nhân hai phân số, ta nhân tử với tử và mẫu với mẫu: $\\frac{a}{b} \\cdot \\frac{c}{d} = \\frac{a \\cdot c}{b \\cdot d}$.",
    "pedagogicalNote": "Nên rút gọn chéo trước khi nhân để tránh số lớn."
  },
  {
    "id": "c1-nb-b2-11",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-2",
    "lessonTitle": "Bài 2: Cộng, trừ, nhân, chia số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Kết quả của phép tính $(-\\frac{1}{5}) + \\frac{3}{5}$ là:",
    "options": [
      "$\\frac{2}{5}$",
      "$-\\frac{2}{5}$",
      "$\\frac{3}{5}$",
      "$\\frac{1}{5}$"
    ],
    "correctAnswer": 0,
    "explanation": "Thực hiện phép tính: $(-\\frac{1}{5}) + \\frac{3}{5} = \\frac{2}{5}$.",
    "pedagogicalNote": "Thực hiện đúng quy tắc cộng, trừ, nhân, chia phân số và rút gọn kết quả."
  },
  {
    "id": "c1-nb-b2-12",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-2",
    "lessonTitle": "Bài 2: Cộng, trừ, nhân, chia số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Kết quả của phép tính $\\frac{4}{7} + (-\\frac{6}{7})$ là:",
    "options": [
      "$\\frac{2}{7}$",
      "$-\\frac{2}{7}$",
      "$-\\frac{1}{7}$",
      "$-\\frac{3}{7}$"
    ],
    "correctAnswer": 1,
    "explanation": "Thực hiện phép tính: $\\frac{4}{7} + (-\\frac{6}{7}) = -\\frac{2}{7}$.",
    "pedagogicalNote": "Thực hiện đúng quy tắc cộng, trừ, nhân, chia phân số và rút gọn kết quả."
  },
  {
    "id": "c1-nb-b2-13",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-2",
    "lessonTitle": "Bài 2: Cộng, trừ, nhân, chia số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Kết quả của phép tính $(-\\frac{2}{9}) + (-\\frac{5}{9})$ là:",
    "options": [
      "$\\frac{7}{9}$",
      "$-\\frac{2}{3}$",
      "$-\\frac{7}{9}$",
      "$-\\frac{8}{9}$"
    ],
    "correctAnswer": 2,
    "explanation": "Thực hiện phép tính: $(-\\frac{2}{9}) + (-\\frac{5}{9}) = -\\frac{7}{9}$.",
    "pedagogicalNote": "Thực hiện đúng quy tắc cộng, trừ, nhân, chia phân số và rút gọn kết quả."
  },
  {
    "id": "c1-nb-b2-14",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-2",
    "lessonTitle": "Bài 2: Cộng, trừ, nhân, chia số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Kết quả của phép tính $\\frac{5}{11} - \\frac{8}{11}$ là:",
    "options": [
      "$\\frac{3}{11}$",
      "$-\\frac{2}{11}$",
      "$-\\frac{4}{11}$",
      "$-\\frac{3}{11}$"
    ],
    "correctAnswer": 3,
    "explanation": "Thực hiện phép tính: $\\frac{5}{11} - \\frac{8}{11} = -\\frac{3}{11}$.",
    "pedagogicalNote": "Thực hiện đúng quy tắc cộng, trừ, nhân, chia phân số và rút gọn kết quả."
  },
  {
    "id": "c1-nb-b2-15",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-2",
    "lessonTitle": "Bài 2: Cộng, trừ, nhân, chia số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Kết quả của phép tính $(-\\frac{3}{8}) - \\frac{5}{8}$ là:",
    "options": [
      "$-1$",
      "$1$",
      "$0$",
      "$-2$"
    ],
    "correctAnswer": 0,
    "explanation": "Thực hiện phép tính: $(-\\frac{3}{8}) - \\frac{5}{8} = -1$.",
    "pedagogicalNote": "Thực hiện đúng quy tắc cộng, trừ, nhân, chia phân số và rút gọn kết quả."
  },
  {
    "id": "c1-nb-b2-16",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-2",
    "lessonTitle": "Bài 2: Cộng, trừ, nhân, chia số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Kết quả của phép tính $\\frac{1}{4} \\cdot \\frac{3}{5}$ là:",
    "options": [
      "$-\\frac{3}{20}$",
      "$\\frac{3}{20}$",
      "$\\frac{1}{5}$",
      "$\\frac{1}{10}$"
    ],
    "correctAnswer": 1,
    "explanation": "Thực hiện phép tính: $\\frac{1}{4} \\cdot \\frac{3}{5} = \\frac{3}{20}$.",
    "pedagogicalNote": "Thực hiện đúng quy tắc cộng, trừ, nhân, chia phân số và rút gọn kết quả."
  },
  {
    "id": "c1-nb-b2-17",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-2",
    "lessonTitle": "Bài 2: Cộng, trừ, nhân, chia số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Kết quả của phép tính $(-\\frac{2}{3}) \\cdot \\frac{4}{5}$ là:",
    "options": [
      "$\\frac{8}{15}$",
      "$-\\frac{7}{15}$",
      "$-\\frac{8}{15}$",
      "$-\\frac{3}{5}$"
    ],
    "correctAnswer": 2,
    "explanation": "Thực hiện phép tính: $(-\\frac{2}{3}) \\cdot \\frac{4}{5} = -\\frac{8}{15}$.",
    "pedagogicalNote": "Thực hiện đúng quy tắc cộng, trừ, nhân, chia phân số và rút gọn kết quả."
  },
  {
    "id": "c1-nb-b2-18",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-2",
    "lessonTitle": "Bài 2: Cộng, trừ, nhân, chia số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Kết quả của phép tính $(-\\frac{3}{5}) \\cdot (-\\frac{2}{7})$ là:",
    "options": [
      "$-\\frac{6}{35}$",
      "$\\frac{1}{5}$",
      "$\\frac{1}{7}$",
      "$\\frac{6}{35}$"
    ],
    "correctAnswer": 3,
    "explanation": "Thực hiện phép tính: $(-\\frac{3}{5}) \\cdot (-\\frac{2}{7}) = \\frac{6}{35}$.",
    "pedagogicalNote": "Thực hiện đúng quy tắc cộng, trừ, nhân, chia phân số và rút gọn kết quả."
  },
  {
    "id": "c1-nb-b2-19",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-2",
    "lessonTitle": "Bài 2: Cộng, trừ, nhân, chia số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Kết quả của phép tính $\\frac{2}{3} : \\frac{5}{4}$ là:",
    "options": [
      "$\\frac{8}{15}$",
      "$-\\frac{8}{15}$",
      "$\\frac{3}{5}$",
      "$\\frac{7}{15}$"
    ],
    "correctAnswer": 0,
    "explanation": "Thực hiện phép tính: $\\frac{2}{3} : \\frac{5}{4} = \\frac{8}{15}$.",
    "pedagogicalNote": "Thực hiện đúng quy tắc cộng, trừ, nhân, chia phân số và rút gọn kết quả."
  },
  {
    "id": "c1-nb-b2-20",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-2",
    "lessonTitle": "Bài 2: Cộng, trừ, nhân, chia số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Kết quả của phép tính $(-\\frac{3}{4}) : \\frac{3}{2}$ là:",
    "options": [
      "$\\frac{1}{2}$",
      "$-\\frac{1}{2}$",
      "$0$",
      "$-1$"
    ],
    "correctAnswer": 1,
    "explanation": "Thực hiện phép tính: $(-\\frac{3}{4}) : \\frac{3}{2} = -\\frac{1}{2}$.",
    "pedagogicalNote": "Thực hiện đúng quy tắc cộng, trừ, nhân, chia phân số và rút gọn kết quả."
  },
  {
    "id": "c1-th-01",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-2",
    "lessonTitle": "Bài 2: Cộng, trừ, nhân, chia số hữu tỉ",
    "difficulty": "Thông hiểu",
    "content": "Kết quả của phép tính $\\left(-\\frac{2}{3}\\right) + \\frac{5}{6}$ là:",
    "options": [
      "$-\\frac{1}{6}$",
      "$\\frac{1}{2}$",
      "$\\frac{1}{6}$",
      "$\\frac{7}{6}$"
    ],
    "correctAnswer": 2,
    "explanation": "Quy đồng mẫu chung là $6$: $\\left(-\\frac{2}{3}\\right) + \\frac{5}{6} = -\\frac{4}{6} + \\frac{5}{6} = \\frac{1}{6}$.",
    "pedagogicalNote": "Thầy Thái hướng dẫn: Tìm mẫu chung nhỏ nhất trước (ở đây là $6$), sau đó quy đồng tử số."
  },
  {
    "id": "c1-th-02",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-2",
    "lessonTitle": "Bài 2: Cộng, trừ, nhân, chia số hữu tỉ",
    "difficulty": "Thông hiểu",
    "content": "Giá trị của phép nhân $\\left(-\\frac{3}{4}\\right) \\cdot \\left(-\\frac{8}{9}\\right)$ là:",
    "options": [
      "$-\\frac{2}{3}$",
      "$\\frac{4}{3}$",
      "$-\\frac{24}{36}$",
      "$\\frac{2}{3}$"
    ],
    "correctAnswer": 3,
    "explanation": "Âm nhân âm ra dương: $\\left(-\\frac{3}{4}\\right) \\cdot \\left(-\\frac{8}{9}\\right) = \\frac{3 \\cdot 8}{4 \\cdot 9} = \\frac{24}{36} = \\frac{2}{3}$.",
    "pedagogicalNote": "Hãy rút gọn chéo trước khi nhân."
  },
  {
    "id": "c1-th-b2-3",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-2",
    "lessonTitle": "Bài 2: Cộng, trừ, nhân, chia số hữu tỉ",
    "difficulty": "Thông hiểu",
    "content": "Tính giá trị của biểu thức $(-\\frac{3}{4}) + \\frac{5}{6}$:",
    "options": [
      "$\\frac{1}{12}$",
      "$-\\frac{1}{12}$",
      "$\\frac{1}{4}$",
      "$\\frac{1}{13}$"
    ],
    "correctAnswer": 0,
    "explanation": "Thực hiện quy đồng hoặc rút gọn: $(-\\frac{3}{4}) + \\frac{5}{6} = \\frac{1}{12}$.",
    "pedagogicalNote": "Chú ý dấu của phân số và rút gọn về phân số tối giản."
  },
  {
    "id": "c1-th-b2-4",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-2",
    "lessonTitle": "Bài 2: Cộng, trừ, nhân, chia số hữu tỉ",
    "difficulty": "Thông hiểu",
    "content": "Tính giá trị của biểu thức $\\frac{2}{5} + (-\\frac{3}{4})$:",
    "options": [
      "$\\frac{7}{20}$",
      "$-\\frac{7}{20}$",
      "$-\\frac{1}{4}$",
      "$-\\frac{1}{3}$"
    ],
    "correctAnswer": 1,
    "explanation": "Thực hiện quy đồng hoặc rút gọn: $\\frac{2}{5} + (-\\frac{3}{4}) = -\\frac{7}{20}$.",
    "pedagogicalNote": "Chú ý dấu của phân số và rút gọn về phân số tối giản."
  },
  {
    "id": "c1-th-b2-5",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-2",
    "lessonTitle": "Bài 2: Cộng, trừ, nhân, chia số hữu tỉ",
    "difficulty": "Thông hiểu",
    "content": "Tính giá trị của biểu thức $(-\\frac{5}{6}) - (-\\frac{1}{4})$:",
    "options": [
      "$\\frac{7}{12}$",
      "$-\\frac{5}{12}$",
      "$-\\frac{7}{12}$",
      "$-\\frac{7}{13}$"
    ],
    "correctAnswer": 2,
    "explanation": "Thực hiện quy đồng hoặc rút gọn: $(-\\frac{5}{6}) - (-\\frac{1}{4}) = -\\frac{7}{12}$.",
    "pedagogicalNote": "Chú ý dấu của phân số và rút gọn về phân số tối giản."
  },
  {
    "id": "c1-th-b2-6",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-2",
    "lessonTitle": "Bài 2: Cộng, trừ, nhân, chia số hữu tỉ",
    "difficulty": "Thông hiểu",
    "content": "Tính giá trị của biểu thức $\\frac{3}{8} - (-\\frac{5}{12})$:",
    "options": [
      "$-\\frac{19}{24}$",
      "$\\frac{7}{8}$",
      "$\\frac{19}{25}$",
      "$\\frac{19}{24}$"
    ],
    "correctAnswer": 3,
    "explanation": "Thực hiện quy đồng hoặc rút gọn: $\\frac{3}{8} - (-\\frac{5}{12}) = \\frac{19}{24}$.",
    "pedagogicalNote": "Chú ý dấu của phân số và rút gọn về phân số tối giản."
  },
  {
    "id": "c1-th-b2-7",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-2",
    "lessonTitle": "Bài 2: Cộng, trừ, nhân, chia số hữu tỉ",
    "difficulty": "Thông hiểu",
    "content": "Tính giá trị của biểu thức $(-\\frac{4}{15}) \\cdot \\frac{5}{8}$:",
    "options": [
      "$-\\frac{1}{6}$",
      "$\\frac{1}{6}$",
      "$-\\frac{1}{7}$",
      "$-\\frac{1}{2}$"
    ],
    "correctAnswer": 0,
    "explanation": "Thực hiện quy đồng hoặc rút gọn: $(-\\frac{4}{15}) \\cdot \\frac{5}{8} = -\\frac{1}{6}$.",
    "pedagogicalNote": "Chú ý dấu của phân số và rút gọn về phân số tối giản."
  },
  {
    "id": "c1-th-b2-8",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-2",
    "lessonTitle": "Bài 2: Cộng, trừ, nhân, chia số hữu tỉ",
    "difficulty": "Thông hiểu",
    "content": "Tính giá trị của biểu thức $(-\\frac{9}{10}) \\cdot (-\\frac{5}{6})$:",
    "options": [
      "$-\\frac{3}{4}$",
      "$\\frac{3}{4}$",
      "$\\frac{5}{4}$",
      "$\\frac{3}{5}$"
    ],
    "correctAnswer": 1,
    "explanation": "Thực hiện quy đồng hoặc rút gọn: $(-\\frac{9}{10}) \\cdot (-\\frac{5}{6}) = \\frac{3}{4}$.",
    "pedagogicalNote": "Chú ý dấu của phân số và rút gọn về phân số tối giản."
  },
  {
    "id": "c1-th-b2-9",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-2",
    "lessonTitle": "Bài 2: Cộng, trừ, nhân, chia số hữu tỉ",
    "difficulty": "Thông hiểu",
    "content": "Tính giá trị của biểu thức $(-\\frac{5}{6}) : \\frac{10}{9}$:",
    "options": [
      "$\\frac{3}{4}$",
      "$-\\frac{1}{4}$",
      "$-\\frac{3}{4}$",
      "$-\\frac{3}{5}$"
    ],
    "correctAnswer": 2,
    "explanation": "Thực hiện quy đồng hoặc rút gọn: $(-\\frac{5}{6}) : \\frac{10}{9} = -\\frac{3}{4}$.",
    "pedagogicalNote": "Chú ý dấu của phân số và rút gọn về phân số tối giản."
  },
  {
    "id": "c1-th-b2-10",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-2",
    "lessonTitle": "Bài 2: Cộng, trừ, nhân, chia số hữu tỉ",
    "difficulty": "Thông hiểu",
    "content": "Tính giá trị của biểu thức $\\frac{7}{12} : (-\\frac{14}{15})$:",
    "options": [
      "$\\frac{5}{8}$",
      "$-\\frac{3}{8}$",
      "$-\\frac{5}{9}$",
      "$-\\frac{5}{8}$"
    ],
    "correctAnswer": 3,
    "explanation": "Thực hiện quy đồng hoặc rút gọn: $\\frac{7}{12} : (-\\frac{14}{15}) = -\\frac{5}{8}$.",
    "pedagogicalNote": "Chú ý dấu của phân số và rút gọn về phân số tối giản."
  },
  {
    "id": "c1-th-b2-11",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-2",
    "lessonTitle": "Bài 2: Cộng, trừ, nhân, chia số hữu tỉ",
    "difficulty": "Thông hiểu",
    "content": "Tính giá trị của biểu thức $(-\\frac{3}{10}) + \\frac{7}{15}$:",
    "options": [
      "$\\frac{1}{6}$",
      "$-\\frac{1}{6}$",
      "$\\frac{1}{2}$",
      "$\\frac{1}{7}$"
    ],
    "correctAnswer": 0,
    "explanation": "Thực hiện quy đồng hoặc rút gọn: $(-\\frac{3}{10}) + \\frac{7}{15} = \\frac{1}{6}$.",
    "pedagogicalNote": "Chú ý dấu của phân số và rút gọn về phân số tối giản."
  },
  {
    "id": "c1-th-b2-12",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-2",
    "lessonTitle": "Bài 2: Cộng, trừ, nhân, chia số hữu tỉ",
    "difficulty": "Thông hiểu",
    "content": "Tính giá trị của biểu thức $\\frac{5}{9} - (-\\frac{7}{12})$:",
    "options": [
      "$-\\frac{41}{36}$",
      "$\\frac{41}{36}$",
      "$\\frac{43}{36}$",
      "$\\frac{41}{37}$"
    ],
    "correctAnswer": 1,
    "explanation": "Thực hiện quy đồng hoặc rút gọn: $\\frac{5}{9} - (-\\frac{7}{12}) = \\frac{41}{36}$.",
    "pedagogicalNote": "Chú ý dấu của phân số và rút gọn về phân số tối giản."
  },
  {
    "id": "c1-th-b2-13",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-2",
    "lessonTitle": "Bài 2: Cộng, trừ, nhân, chia số hữu tỉ",
    "difficulty": "Thông hiểu",
    "content": "Tính giá trị của biểu thức $(-\\frac{8}{21}) \\cdot (-\\frac{7}{4})$:",
    "options": [
      "$-\\frac{2}{3}$",
      "$\\frac{4}{3}$",
      "$\\frac{2}{3}$",
      "$\\frac{1}{2}$"
    ],
    "correctAnswer": 2,
    "explanation": "Thực hiện quy đồng hoặc rút gọn: $(-\\frac{8}{21}) \\cdot (-\\frac{7}{4}) = \\frac{2}{3}$.",
    "pedagogicalNote": "Chú ý dấu của phân số và rút gọn về phân số tối giản."
  },
  {
    "id": "c1-th-b2-14",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-2",
    "lessonTitle": "Bài 2: Cộng, trừ, nhân, chia số hữu tỉ",
    "difficulty": "Thông hiểu",
    "content": "Tính giá trị của biểu thức $(-\\frac{4}{9}) : (-\\frac{8}{27})$:",
    "options": [
      "$-\\frac{3}{2}$",
      "$\\frac{5}{2}$",
      "$1$",
      "$\\frac{3}{2}$"
    ],
    "correctAnswer": 3,
    "explanation": "Thực hiện quy đồng hoặc rút gọn: $(-\\frac{4}{9}) : (-\\frac{8}{27}) = \\frac{3}{2}$.",
    "pedagogicalNote": "Chú ý dấu của phân số và rút gọn về phân số tối giản."
  },
  {
    "id": "c1-th-b2-15",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-2",
    "lessonTitle": "Bài 2: Cộng, trừ, nhân, chia số hữu tỉ",
    "difficulty": "Thông hiểu",
    "content": "Tính giá trị của biểu thức $\\frac{11}{12} + (-\\frac{5}{8})$:",
    "options": [
      "$\\frac{7}{24}$",
      "$-\\frac{7}{24}$",
      "$\\frac{3}{8}$",
      "$\\frac{7}{25}$"
    ],
    "correctAnswer": 0,
    "explanation": "Thực hiện quy đồng hoặc rút gọn: $\\frac{11}{12} + (-\\frac{5}{8}) = \\frac{7}{24}$.",
    "pedagogicalNote": "Chú ý dấu của phân số và rút gọn về phân số tối giản."
  },
  {
    "id": "c1-vd-02",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-2",
    "lessonTitle": "Bài 2: Cộng, trừ, nhân, chia số hữu tỉ",
    "difficulty": "Vận dụng",
    "content": "Một khinh khí cầu đang ở độ cao $350{,}5\\text{ m}$ so với mực nước biển. Sau $5$ phút, nó hạ xuống với tốc độ trung bình $12{,}3\\text{ m/phút}$. Độ cao mới của khinh khí cầu là:",
    "options": [
      "$299\\text{ m}$",
      "$312{,}2\\text{ m}$",
      "$276{,}5\\text{ m}$",
      "$289\\text{ m}$"
    ],
    "correctAnswer": 3,
    "explanation": "Quãng đường hạ xuống là $5 \\cdot 12{,}3 = 61{,}5\\text{ m}$. Độ cao mới của khinh khí cầu là $350{,}5 - 61{,}5 = 289\\text{ m}$.",
    "pedagogicalNote": "Bài toán gắn với tình huống thực tế của Bài 2 SGK Toán 7 KNTT."
  },
  {
    "id": "c1-vd-b2-2",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-2",
    "lessonTitle": "Bài 2: Cộng, trừ, nhân, chia số hữu tỉ",
    "difficulty": "Vận dụng",
    "content": "Tính hợp lí giá trị biểu thức $B = \\frac{5}{9} \\cdot (-\\frac{4}{11}) + \\frac{5}{9} \\cdot (-\\frac{7}{11})$:",
    "options": [
      "$-\\frac{5}{9}$",
      "$\\frac{5}{9}$",
      "$-1$",
      "$-\\frac{2}{5}$"
    ],
    "correctAnswer": 0,
    "explanation": "Đặt $\\frac{5}{9}$ làm thừa số chung: $B = \\frac{5}{9} \\cdot \\left(-\\frac{4}{11} + (-\\frac{7}{11})\\right) = \\frac{5}{9} \\cdot (-1) = -\\frac{5}{9}$.",
    "pedagogicalNote": "Sử dụng tính chất phân phối $a \\cdot b + a \\cdot c = a \\cdot (b + c)$ giúp tính nhanh và chính xác."
  },
  {
    "id": "c1-vd-b2-3",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-2",
    "lessonTitle": "Bài 2: Cộng, trừ, nhân, chia số hữu tỉ",
    "difficulty": "Vận dụng",
    "content": "Tính hợp lí giá trị biểu thức $B = (-\\frac{4}{7}) \\cdot \\frac{5}{13} + (-\\frac{4}{7}) \\cdot \\frac{8}{13}$:",
    "options": [
      "$\\frac{4}{7}$",
      "$-\\frac{4}{7}$",
      "$1$",
      "$-\\frac{3}{8}$"
    ],
    "correctAnswer": 1,
    "explanation": "Đặt $-\\frac{4}{7}$ làm thừa số chung: $B = (-\\frac{4}{7}) \\cdot \\left(\\frac{5}{13} + \\frac{8}{13}\\right) = (-\\frac{4}{7}) \\cdot (1) = -\\frac{4}{7}$.",
    "pedagogicalNote": "Sử dụng tính chất phân phối $a \\cdot b + a \\cdot c = a \\cdot (b + c)$ giúp tính nhanh và chính xác."
  },
  {
    "id": "c1-vd-b2-4",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-2",
    "lessonTitle": "Bài 2: Cộng, trừ, nhân, chia số hữu tỉ",
    "difficulty": "Vận dụng",
    "content": "Tính hợp lí giá trị biểu thức $B = \\frac{7}{12} \\cdot \\frac{9}{17} + \\frac{7}{12} \\cdot \\frac{8}{17}$:",
    "options": [
      "$-\\frac{7}{12}$",
      "$1$",
      "$\\frac{7}{12}$",
      "$\\frac{8}{13}$"
    ],
    "correctAnswer": 2,
    "explanation": "Đặt $\\frac{7}{12}$ làm thừa số chung: $B = \\frac{7}{12} \\cdot \\left(\\frac{9}{17} + \\frac{8}{17}\\right) = \\frac{7}{12} \\cdot (1) = \\frac{7}{12}$.",
    "pedagogicalNote": "Sử dụng tính chất phân phối $a \\cdot b + a \\cdot c = a \\cdot (b + c)$ giúp tính nhanh và chính xác."
  },
  {
    "id": "c1-vd-b2-5",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-2",
    "lessonTitle": "Bài 2: Cộng, trừ, nhân, chia số hữu tỉ",
    "difficulty": "Vận dụng",
    "content": "Tính hợp lí giá trị biểu thức $B = (-\\frac{3}{8}) \\cdot \\frac{11}{15} + (-\\frac{3}{8}) \\cdot \\frac{4}{15}$:",
    "options": [
      "$\\frac{3}{8}$",
      "$1$",
      "$-\\frac{2}{9}$",
      "$-\\frac{3}{8}$"
    ],
    "correctAnswer": 3,
    "explanation": "Đặt $-\\frac{3}{8}$ làm thừa số chung: $B = (-\\frac{3}{8}) \\cdot \\left(\\frac{11}{15} + \\frac{4}{15}\\right) = (-\\frac{3}{8}) \\cdot (1) = -\\frac{3}{8}$.",
    "pedagogicalNote": "Sử dụng tính chất phân phối $a \\cdot b + a \\cdot c = a \\cdot (b + c)$ giúp tính nhanh và chính xác."
  },
  {
    "id": "c1-vd-b2-6",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-2",
    "lessonTitle": "Bài 2: Cộng, trừ, nhân, chia số hữu tỉ",
    "difficulty": "Vận dụng",
    "content": "Tính hợp lí giá trị biểu thức $B = \\frac{9}{11} \\cdot (-\\frac{5}{14}) + \\frac{9}{11} \\cdot (-\\frac{9}{14})$:",
    "options": [
      "$-\\frac{9}{11}$",
      "$\\frac{9}{11}$",
      "$-1$",
      "$-\\frac{2}{3}$"
    ],
    "correctAnswer": 0,
    "explanation": "Đặt $\\frac{9}{11}$ làm thừa số chung: $B = \\frac{9}{11} \\cdot \\left(-\\frac{5}{14} + (-\\frac{9}{14})\\right) = \\frac{9}{11} \\cdot (-1) = -\\frac{9}{11}$.",
    "pedagogicalNote": "Sử dụng tính chất phân phối $a \\cdot b + a \\cdot c = a \\cdot (b + c)$ giúp tính nhanh và chính xác."
  },
  {
    "id": "c1-vd-b2-7",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-2",
    "lessonTitle": "Bài 2: Cộng, trừ, nhân, chia số hữu tỉ",
    "difficulty": "Vận dụng",
    "content": "Tính hợp lí giá trị biểu thức $B = \\frac{6}{13} \\cdot \\frac{17}{19} + \\frac{6}{13} \\cdot \\frac{2}{19}$:",
    "options": [
      "$-\\frac{6}{13}$",
      "$\\frac{6}{13}$",
      "$1$",
      "$\\frac{1}{2}$"
    ],
    "correctAnswer": 1,
    "explanation": "Đặt $\\frac{6}{13}$ làm thừa số chung: $B = \\frac{6}{13} \\cdot \\left(\\frac{17}{19} + \\frac{2}{19}\\right) = \\frac{6}{13} \\cdot (1) = \\frac{6}{13}$.",
    "pedagogicalNote": "Sử dụng tính chất phân phối $a \\cdot b + a \\cdot c = a \\cdot (b + c)$ giúp tính nhanh và chính xác."
  },
  {
    "id": "c1-vd-b2-8",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-2",
    "lessonTitle": "Bài 2: Cộng, trừ, nhân, chia số hữu tỉ",
    "difficulty": "Vận dụng",
    "content": "Tính hợp lí giá trị biểu thức $B = (-\\frac{5}{12}) \\cdot (-\\frac{7}{16}) + (-\\frac{5}{12}) \\cdot (-\\frac{9}{16})$:",
    "options": [
      "$-\\frac{5}{12}$",
      "$-1$",
      "$\\frac{5}{12}$",
      "$\\frac{6}{13}$"
    ],
    "correctAnswer": 2,
    "explanation": "Đặt $-\\frac{5}{12}$ làm thừa số chung: $B = (-\\frac{5}{12}) \\cdot \\left(-\\frac{7}{16} + (-\\frac{9}{16})\\right) = (-\\frac{5}{12}) \\cdot (-1) = \\frac{5}{12}$.",
    "pedagogicalNote": "Sử dụng tính chất phân phối $a \\cdot b + a \\cdot c = a \\cdot (b + c)$ giúp tính nhanh và chính xác."
  },
  {
    "id": "c1-vd-b2-9",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-2",
    "lessonTitle": "Bài 2: Cộng, trừ, nhân, chia số hữu tỉ",
    "difficulty": "Vận dụng",
    "content": "Một ngăn sách dài $120\\text{ cm}$. Mỗi cuốn sách dày $2{,}4\\text{ cm}$. Có thể xếp được nhiều nhất bao nhiêu cuốn sách như thế theo chiều dọc vào ngăn sách?",
    "options": [
      "$50$ cuốn",
      "$48$ cuốn",
      "$52$ cuốn",
      "$45$ cuốn"
    ],
    "correctAnswer": 0,
    "explanation": "Số cuốn sách xếp được nhiều nhất là $120 : 2{,}4 = 50$ cuốn.",
    "pedagogicalNote": "Đọc kĩ dữ kiện thực tế và quy các đại lượng về cùng dạng số hữu tỉ."
  },
  {
    "id": "c1-vd-b2-10",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-2",
    "lessonTitle": "Bài 2: Cộng, trừ, nhân, chia số hữu tỉ",
    "difficulty": "Vận dụng",
    "content": "Trong $100\\text{ g}$ khoai tây khô có $11\\text{ g}$ chất đạm, $6{,}6\\text{ g}$ chất xơ, $0{,}3\\text{ g}$ chất béo, $75{,}1\\text{ g}$ chất bột đường và phần còn lại là nước. Khối lượng nước có trong $100\\text{ g}$ khoai tây khô là:",
    "options": [
      "$8\\text{ g}$",
      "$7\\text{ g}$",
      "$6{,}5\\text{ g}$",
      "$9{,}3\\text{ g}$"
    ],
    "correctAnswer": 1,
    "explanation": "Tổng khối lượng các chất khác là $11 + 6{,}6 + 0{,}3 + 75{,}1 = 93\\text{ g}$. Khối lượng nước là $100 - 93 = 7\\text{ g}$.",
    "pedagogicalNote": "Đọc kĩ dữ kiện thực tế và quy các đại lượng về cùng dạng số hữu tỉ."
  },
  {
    "id": "c1-vd-b2-11",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-2",
    "lessonTitle": "Bài 2: Cộng, trừ, nhân, chia số hữu tỉ",
    "difficulty": "Vận dụng",
    "content": "Một cửa hàng bán một chiếc ba lô giá $320\\ 000$ đồng và đang giảm giá $15\\%$ nhân dịp khai giảng. Số tiền học sinh cần trả để mua chiếc ba lô đó là:",
    "options": [
      "$288\\ 000$ đồng",
      "$265\\ 000$ đồng",
      "$272\\ 000$ đồng",
      "$305\\ 000$ đồng"
    ],
    "correctAnswer": 2,
    "explanation": "Số tiền được giảm là $320\\ 000 \\cdot 15\\% = 48\\ 000$ đồng. Số tiền phải trả là $320\\ 000 - 48\\ 000 = 272\\ 000$ đồng.",
    "pedagogicalNote": "Đọc kĩ dữ kiện thực tế và quy các đại lượng về cùng dạng số hữu tỉ."
  },
  {
    "id": "c1-vd-b2-12",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-2",
    "lessonTitle": "Bài 2: Cộng, trừ, nhân, chia số hữu tỉ",
    "difficulty": "Vận dụng",
    "content": "Một tàu ngầm đang ở độ sâu $120{,}5\\text{ m}$ dưới mực nước biển (tức ở độ cao $-120{,}5\\text{ m}$). Tàu nổi lên thêm $38{,}7\\text{ m}$. Vị trí mới của tàu ngầm so với mực nước biển là:",
    "options": [
      "$-159{,}2\\text{ m}$",
      "$81{,}8\\text{ m}$",
      "$-82{,}2\\text{ m}$",
      "$-81{,}8\\text{ m}$"
    ],
    "correctAnswer": 3,
    "explanation": "Độ cao mới của tàu ngầm là $-120{,}5 + 38{,}7 = -81{,}8\\text{ m}$.",
    "pedagogicalNote": "Đọc kĩ dữ kiện thực tế và quy các đại lượng về cùng dạng số hữu tỉ."
  },
  {
    "id": "c1-vd-b2-13",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-2",
    "lessonTitle": "Bài 2: Cộng, trừ, nhân, chia số hữu tỉ",
    "difficulty": "Vận dụng",
    "content": "Một bể nước đang chứa $\\frac{3}{5}$ dung tích bể. Người ta bơm thêm vào bể một lượng nước bằng $\\frac{1}{4}$ dung tích bể, sau đó dùng hết $\\frac{3}{10}$ dung tích bể. Lượng nước còn lại chiếm bao nhiêu phần dung tích bể?",
    "options": [
      "$\\frac{11}{20}$ dung tích bể",
      "$\\frac{9}{20}$ dung tích bể",
      "$\\frac{13}{20}$ dung tích bể",
      "$\\frac{1}{2}$ dung tích bể"
    ],
    "correctAnswer": 0,
    "explanation": "Lượng nước còn lại chiếm $\\frac{3}{5} + \\frac{1}{4} - \\frac{3}{10} = \\frac{12 + 5 - 6}{20} = \\frac{11}{20}$ dung tích bể.",
    "pedagogicalNote": "Đọc kĩ dữ kiện thực tế và quy các đại lượng về cùng dạng số hữu tỉ."
  },
  {
    "id": "c1-vd-b2-14",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-2",
    "lessonTitle": "Bài 2: Cộng, trừ, nhân, chia số hữu tỉ",
    "difficulty": "Vận dụng",
    "content": "Một người thợ cắt một thanh thép dài $4{,}5\\text{ m}$ thành các đoạn nhỏ dài $\\frac{3}{4}\\text{ m}$. Hỏi người thợ cắt được tất cả bao nhiêu đoạn như vậy?",
    "options": [
      "$5$ đoạn",
      "$6$ đoạn",
      "$7$ đoạn",
      "$8$ đoạn"
    ],
    "correctAnswer": 1,
    "explanation": "Ta có $4{,}5 : \\frac{3}{4} = \\frac{9}{2} \\cdot \\frac{4}{3} = 6$ đoạn.",
    "pedagogicalNote": "Đọc kĩ dữ kiện thực tế và quy các đại lượng về cùng dạng số hữu tỉ."
  },
  {
    "id": "c1-vd-b2-15",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-2",
    "lessonTitle": "Bài 2: Cộng, trừ, nhân, chia số hữu tỉ",
    "difficulty": "Vận dụng",
    "content": "Nhiệt độ buổi sáng ở đỉnh Mẫu Sơn là $-1{,}5^\\circ\\text{C}$. Đến trưa, nhiệt độ tăng thêm $4{,}8^\\circ\\text{C}$, nhưng đến tối lại giảm đi $5{,}2^\\circ\\text{C}$. Nhiệt độ buổi tối là:",
    "options": [
      "$-2{,}1^\\circ\\text{C}$",
      "$1{,}9^\\circ\\text{C}$",
      "$-1{,}9^\\circ\\text{C}$",
      "$-0{,}9^\\circ\\text{C}$"
    ],
    "correctAnswer": 2,
    "explanation": "Nhiệt độ buổi tối là $-1{,}5 + 4{,}8 - 5{,}2 = -1{,}9^\\circ\\text{C}$.",
    "pedagogicalNote": "Đọc kĩ dữ kiện thực tế và quy các đại lượng về cùng dạng số hữu tỉ."
  },
  {
    "id": "c1-nb-04",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-3",
    "lessonTitle": "Bài 3: Lũy thừa với số mũ tự nhiên của một số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Với $x \\in \\mathbb{Q}$ và $m, n \\in \\mathbb{N}$, công thức nhân hai lũy thừa cùng cơ số là:",
    "options": [
      "$x^m \\cdot x^n = x^{m+n}$",
      "$x^m \\cdot x^n = x^{m \\cdot n}$",
      "$x^m \\cdot x^n = (x \\cdot x)^{m+n}$",
      "$x^m \\cdot x^n = x^{m-n}$"
    ],
    "correctAnswer": 0,
    "explanation": "Khi nhân hai lũy thừa cùng cơ số, ta giữ nguyên cơ số và cộng các số mũ: $x^m \\cdot x^n = x^{m+n}$.",
    "pedagogicalNote": "Thầy Thái nhắc: Không nhầm lẫn giữa nhân hai lũy thừa cùng cơ số $x^{m+n}$ với lũy thừa của lũy thừa $(x^m)^n = x^{m \\cdot n}$."
  },
  {
    "id": "c1-nb-b3-2",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-3",
    "lessonTitle": "Bài 3: Lũy thừa với số mũ tự nhiên của một số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Với $x \\in \\mathbb{Q}$ ($x \\neq 0$), quy ước giá trị của $x^0$ bằng:",
    "options": [
      "$0$",
      "$1$",
      "$x$",
      "$-1$"
    ],
    "correctAnswer": 1,
    "explanation": "Với mọi số hữu tỉ $x \\neq 0$, ta luôn có $x^0 = 1$.",
    "pedagogicalNote": "Bất kì số khác $0$ nào mũ $0$ đều bằng $1$."
  },
  {
    "id": "c1-nb-b3-3",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-3",
    "lessonTitle": "Bài 3: Lũy thừa với số mũ tự nhiên của một số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Với $x \\in \\mathbb{Q}$ ($x \\neq 0$) và $m, n \\in \\mathbb{N}$ ($m \\ge n$), công thức chia hai lũy thừa cùng cơ số là:",
    "options": [
      "$x^m : x^n = x^{m+n}$",
      "$x^m : x^n = x^{m:n}$",
      "$x^m : x^n = x^{m-n}$",
      "$x^m : x^n = 1^{m-n}$"
    ],
    "correctAnswer": 2,
    "explanation": "Khi chia hai lũy thừa cùng cơ số khác $0$, ta giữ nguyên cơ số và lấy số mũ của số bị chia trừ đi số mũ của số chia: $x^m : x^n = x^{m-n}$.",
    "pedagogicalNote": "Điều kiện bắt buộc là cơ số $x \\neq 0$ và $m \\ge n$."
  },
  {
    "id": "c1-nb-b3-4",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-3",
    "lessonTitle": "Bài 3: Lũy thừa với số mũ tự nhiên của một số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Công thức lũy thừa của một lũy thừa $(x^m)^n$ với $x \\in \\mathbb{Q}$, $m, n \\in \\mathbb{N}$ là:",
    "options": [
      "$(x^m)^n = x^{m+n}$",
      "$(x^m)^n = x^{m-n}$",
      "$(x^m)^n = m \\cdot x^n$",
      "$(x^m)^n = x^{m \\cdot n}$"
    ],
    "correctAnswer": 3,
    "explanation": "Khi tính lũy thừa của một lũy thừa, ta giữ nguyên cơ số và nhân hai số mũ: $(x^m)^n = x^{m \\cdot n}$.",
    "pedagogicalNote": "Ví dụ: $(2^3)^4 = 2^{3 \\cdot 4} = 2^{12}$."
  },
  {
    "id": "c1-nb-b3-5",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-3",
    "lessonTitle": "Bài 3: Lũy thừa với số mũ tự nhiên của một số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Với $x, y \\in \\mathbb{Q}$ và $n \\in \\mathbb{N}$, lũy thừa của một tích $(x \\cdot y)^n$ bằng:",
    "options": [
      "$x^n \\cdot y^n$",
      "$x \\cdot y^n$",
      "$x^n + y^n$",
      "$(x + y)^n$"
    ],
    "correctAnswer": 0,
    "explanation": "Lũy thừa của một tích bằng tích các lũy thừa: $(x \\cdot y)^n = x^n \\cdot y^n$.",
    "pedagogicalNote": "Áp dụng chiều ngược lại $x^n \\cdot y^n = (x \\cdot y)^n$ giúp tính nhẩm rất nhanh."
  },
  {
    "id": "c1-nb-b3-6",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-3",
    "lessonTitle": "Bài 3: Lũy thừa với số mũ tự nhiên của một số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Với $a, b \\in \\mathbb{Z}$ ($b \\neq 0$) và $n \\in \\mathbb{N}^*$, $\\left(\\frac{a}{b}\\right)^n$ bằng:",
    "options": [
      "$\\frac{a^n}{b}$",
      "$\\frac{a^n}{b^n}$",
      "$\\frac{a}{b^n}$",
      "$\\frac{a \\cdot n}{b \\cdot n}$"
    ],
    "correctAnswer": 1,
    "explanation": "Lũy thừa của một thương bằng thương các lũy thừa: $\\left(\\frac{a}{b}\\right)^n = \\frac{a^n}{b^n}$.",
    "pedagogicalNote": "Phải nâng cả tử số và mẫu số lên lũy thừa bậc $n$."
  },
  {
    "id": "c1-nb-b3-7",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-3",
    "lessonTitle": "Bài 3: Lũy thừa với số mũ tự nhiên của một số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Giá trị của $(-3)^2$ và $-3^2$ lần lượt là:",
    "options": [
      "$9$ và $9$",
      "$-9$ và $-9$",
      "$9$ và $-9$",
      "$-9$ và $9$"
    ],
    "correctAnswer": 2,
    "explanation": "$(-3)^2 = (-3) \\cdot (-3) = 9$, còn $-3^2 = -(3 \\cdot 3) = -9$.",
    "pedagogicalNote": "Hãy xem dấu ngoặc có bao bọc dấu trừ hay không."
  },
  {
    "id": "c1-nb-b3-8",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-3",
    "lessonTitle": "Bài 3: Lũy thừa với số mũ tự nhiên của một số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Lũy thừa bậc lẻ của một số hữu tỉ âm luôn là:",
    "options": [
      "Một số hữu tỉ dương",
      "Số $0$",
      "Một số hữu tỉ âm",
      "Một số tự nhiên"
    ],
    "correctAnswer": 2,
    "explanation": "Tích của một số lẻ các số âm luôn cho kết quả là số âm. Ví dụ $(-2)^3 = -8 < 0$.",
    "pedagogicalNote": "Mũ chẵn của số âm cho kết quả dương; mũ lẻ của số âm cho kết quả âm."
  },
  {
    "id": "c1-nb-b3-9",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-3",
    "lessonTitle": "Bài 3: Lũy thừa với số mũ tự nhiên của một số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Kết quả của phép tính $\\left(-\\frac{2025}{2026}\\right)^0$ là:",
    "options": [
      "$1$",
      "$0$",
      "$-1$",
      "$-\\frac{2025}{2026}$"
    ],
    "correctAnswer": 0,
    "explanation": "Mọi số hữu tỉ khác $0$ khi nâng lên lũy thừa bậc $0$ đều bằng $1$.",
    "pedagogicalNote": "Không cần tính phần bên trong ngoặc khi thấy số mũ bằng $0$ (chỉ cần cơ số khác $0$)."
  },
  {
    "id": "c1-nb-b3-10",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-3",
    "lessonTitle": "Bài 3: Lũy thừa với số mũ tự nhiên của một số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Viết tích $2^4 \\cdot 2^5$ dưới dạng một lũy thừa của $2$:",
    "options": [
      "$2^{20}$",
      "$2^9$",
      "$4^9$",
      "$2^1$"
    ],
    "correctAnswer": 1,
    "explanation": "Áp dụng công thức nhân hai lũy thừa cùng cơ số: $2^4 \\cdot 2^5 = 2^{4+5} = 2^9$.",
    "pedagogicalNote": "Giữ nguyên cơ số $2$ và cộng hai số mũ."
  },
  {
    "id": "c1-nb-b3-11",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-3",
    "lessonTitle": "Bài 3: Lũy thừa với số mũ tự nhiên của một số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Giá trị của lũy thừa $\\left(-\\frac{1}{2}\\right)^{3}$ là:",
    "options": [
      "$-\\frac{1}{8}$",
      "$\\frac{1}{8}$",
      "$-\\frac{3}{2}$",
      "$-\\frac{1}{6}$"
    ],
    "correctAnswer": 0,
    "explanation": "Ta có $\\left(-\\frac{1}{2}\\right)^{3} = \\frac{(-1)^{3}}{2^{3}} = -\\frac{1}{8}$.",
    "pedagogicalNote": "Chú ý dấu: số âm mũ chẵn ra dương, mũ lẻ ra âm."
  },
  {
    "id": "c1-nb-b3-12",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-3",
    "lessonTitle": "Bài 3: Lũy thừa với số mũ tự nhiên của một số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Giá trị của lũy thừa $\\left(-\\frac{1}{3}\\right)^{2}$ là:",
    "options": [
      "$-\\frac{1}{9}$",
      "$\\frac{1}{9}$",
      "$-\\frac{2}{3}$",
      "$-\\frac{1}{6}$"
    ],
    "correctAnswer": 1,
    "explanation": "Ta có $\\left(-\\frac{1}{3}\\right)^{2} = \\frac{(-1)^{2}}{3^{2}} = \\frac{1}{9}$.",
    "pedagogicalNote": "Chú ý dấu: số âm mũ chẵn ra dương, mũ lẻ ra âm."
  },
  {
    "id": "c1-nb-b3-13",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-3",
    "lessonTitle": "Bài 3: Lũy thừa với số mũ tự nhiên của một số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Giá trị của lũy thừa $\\left(-\\frac{2}{3}\\right)^{2}$ là:",
    "options": [
      "$-\\frac{4}{9}$",
      "$-\\frac{4}{3}$",
      "$\\frac{4}{9}$",
      "$-\\frac{1}{3}$"
    ],
    "correctAnswer": 2,
    "explanation": "Ta có $\\left(-\\frac{2}{3}\\right)^{2} = \\frac{(-2)^{2}}{3^{2}} = \\frac{4}{9}$.",
    "pedagogicalNote": "Chú ý dấu: số âm mũ chẵn ra dương, mũ lẻ ra âm."
  },
  {
    "id": "c1-nb-b3-14",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-3",
    "lessonTitle": "Bài 3: Lũy thừa với số mũ tự nhiên của một số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Giá trị của lũy thừa $\\left(-\\frac{2}{3}\\right)^{3}$ là:",
    "options": [
      "$\\frac{8}{27}$",
      "$-2$",
      "$-\\frac{2}{9}$",
      "$-\\frac{8}{27}$"
    ],
    "correctAnswer": 3,
    "explanation": "Ta có $\\left(-\\frac{2}{3}\\right)^{3} = \\frac{(-2)^{3}}{3^{3}} = -\\frac{8}{27}$.",
    "pedagogicalNote": "Chú ý dấu: số âm mũ chẵn ra dương, mũ lẻ ra âm."
  },
  {
    "id": "c1-nb-b3-15",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-3",
    "lessonTitle": "Bài 3: Lũy thừa với số mũ tự nhiên của một số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Giá trị của lũy thừa $\\left(\\frac{3}{4}\\right)^{2}$ là:",
    "options": [
      "$\\frac{9}{16}$",
      "$-\\frac{9}{16}$",
      "$\\frac{3}{2}$",
      "$\\frac{3}{8}$"
    ],
    "correctAnswer": 0,
    "explanation": "Ta có $\\left(\\frac{3}{4}\\right)^{2} = \\frac{(3)^{2}}{4^{2}} = \\frac{9}{16}$.",
    "pedagogicalNote": "Chú ý dấu: số âm mũ chẵn ra dương, mũ lẻ ra âm."
  },
  {
    "id": "c1-nb-b3-16",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-3",
    "lessonTitle": "Bài 3: Lũy thừa với số mũ tự nhiên của một số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Giá trị của lũy thừa $\\left(-\\frac{1}{5}\\right)^{2}$ là:",
    "options": [
      "$-\\frac{1}{25}$",
      "$\\frac{1}{25}$",
      "$-\\frac{2}{5}$",
      "$-\\frac{1}{10}$"
    ],
    "correctAnswer": 1,
    "explanation": "Ta có $\\left(-\\frac{1}{5}\\right)^{2} = \\frac{(-1)^{2}}{5^{2}} = \\frac{1}{25}$.",
    "pedagogicalNote": "Chú ý dấu: số âm mũ chẵn ra dương, mũ lẻ ra âm."
  },
  {
    "id": "c1-nb-b3-17",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-3",
    "lessonTitle": "Bài 3: Lũy thừa với số mũ tự nhiên của một số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Giá trị của lũy thừa $\\left(-\\frac{3}{2}\\right)^{3}$ là:",
    "options": [
      "$\\frac{27}{8}$",
      "$-\\frac{9}{2}$",
      "$-\\frac{27}{8}$",
      "$-\\frac{1}{2}$"
    ],
    "correctAnswer": 2,
    "explanation": "Ta có $\\left(-\\frac{3}{2}\\right)^{3} = \\frac{(-3)^{3}}{2^{3}} = -\\frac{27}{8}$.",
    "pedagogicalNote": "Chú ý dấu: số âm mũ chẵn ra dương, mũ lẻ ra âm."
  },
  {
    "id": "c1-nb-b3-18",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-3",
    "lessonTitle": "Bài 3: Lũy thừa với số mũ tự nhiên của một số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Giá trị của lũy thừa $\\left(\\frac{2}{5}\\right)^{2}$ là:",
    "options": [
      "$-\\frac{4}{25}$",
      "$\\frac{4}{5}$",
      "$\\frac{1}{5}$",
      "$\\frac{4}{25}$"
    ],
    "correctAnswer": 3,
    "explanation": "Ta có $\\left(\\frac{2}{5}\\right)^{2} = \\frac{(2)^{2}}{5^{2}} = \\frac{4}{25}$.",
    "pedagogicalNote": "Chú ý dấu: số âm mũ chẵn ra dương, mũ lẻ ra âm."
  },
  {
    "id": "c1-nb-b3-19",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-3",
    "lessonTitle": "Bài 3: Lũy thừa với số mũ tự nhiên của một số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Giá trị của lũy thừa $\\left(-\\frac{1}{2}\\right)^{4}$ là:",
    "options": [
      "$\\frac{1}{16}$",
      "$-\\frac{1}{16}$",
      "$-2$",
      "$-\\frac{1}{8}$"
    ],
    "correctAnswer": 0,
    "explanation": "Ta có $\\left(-\\frac{1}{2}\\right)^{4} = \\frac{(-1)^{4}}{2^{4}} = \\frac{1}{16}$.",
    "pedagogicalNote": "Chú ý dấu: số âm mũ chẵn ra dương, mũ lẻ ra âm."
  },
  {
    "id": "c1-nb-b3-20",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-3",
    "lessonTitle": "Bài 3: Lũy thừa với số mũ tự nhiên của một số hữu tỉ",
    "difficulty": "Nhận biết",
    "content": "Giá trị của lũy thừa $\\left(-\\frac{2}{5}\\right)^{2}$ là:",
    "options": [
      "$-\\frac{4}{25}$",
      "$\\frac{4}{25}$",
      "$-\\frac{4}{5}$",
      "$-\\frac{1}{5}$"
    ],
    "correctAnswer": 1,
    "explanation": "Ta có $\\left(-\\frac{2}{5}\\right)^{2} = \\frac{(-2)^{2}}{5^{2}} = \\frac{4}{25}$.",
    "pedagogicalNote": "Chú ý dấu: số âm mũ chẵn ra dương, mũ lẻ ra âm."
  },
  {
    "id": "c1-th-03",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-3",
    "lessonTitle": "Bài 3: Lũy thừa với số mũ tự nhiên của một số hữu tỉ",
    "difficulty": "Thông hiểu",
    "content": "Tính giá trị của biểu thức $\\left[\\left(-\\frac{1}{2}\\right)^2\\right]^3$:",
    "options": [
      "$\\frac{1}{64}$",
      "$-\\frac{1}{64}$",
      "$\\frac{1}{32}$",
      "$\\frac{1}{16}$"
    ],
    "correctAnswer": 0,
    "explanation": "Áp dụng công thức $(x^m)^n = x^{m \\cdot n}$: $\\left[\\left(-\\frac{1}{2}\\right)^2\\right]^3 = \\left(-\\frac{1}{2}\\right)^6 = \\frac{1}{64}$.",
    "pedagogicalNote": "Số âm với số mũ chẵn luôn cho kết quả dương."
  },
  {
    "id": "c1-th-b3-2",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-3",
    "lessonTitle": "Bài 3: Lũy thừa với số mũ tự nhiên của một số hữu tỉ",
    "difficulty": "Thông hiểu",
    "content": "Viết biểu thức $3^7 : 3^2 \\cdot 3^4$ dưới dạng một lũy thừa của $3$:",
    "options": [
      "$3^9$",
      "$3^1$",
      "$3^{13}$",
      "$3^{14}$"
    ],
    "correctAnswer": 0,
    "explanation": "$3^7 : 3^2 \\cdot 3^4 = 3^{7 - 2 + 4} = 3^9$.",
    "pedagogicalNote": "Vận dụng linh hoạt các công thức lũy thừa cùng cơ số và cùng số mũ."
  },
  {
    "id": "c1-th-b3-3",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-3",
    "lessonTitle": "Bài 3: Lũy thừa với số mũ tự nhiên của một số hữu tỉ",
    "difficulty": "Thông hiểu",
    "content": "Viết biểu thức $\\left(5^2\\right)^4 \\cdot 5^3$ dưới dạng một lũy thừa của $5$:",
    "options": [
      "$5^9$",
      "$5^{11}$",
      "$5^{24}$",
      "$5^{14}$"
    ],
    "correctAnswer": 1,
    "explanation": "$\\left(5^2\\right)^4 \\cdot 5^3 = 5^{2 \\cdot 4} \\cdot 5^3 = 5^8 \\cdot 5^3 = 5^{11}$.",
    "pedagogicalNote": "Vận dụng linh hoạt các công thức lũy thừa cùng cơ số và cùng số mũ."
  },
  {
    "id": "c1-th-b3-4",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-3",
    "lessonTitle": "Bài 3: Lũy thừa với số mũ tự nhiên của một số hữu tỉ",
    "difficulty": "Thông hiểu",
    "content": "Giá trị của biểu thức $\\frac{10^4}{5^4}$ bằng:",
    "options": [
      "$2$",
      "$8$",
      "$16$",
      "$5^4$"
    ],
    "correctAnswer": 2,
    "explanation": "Áp dụng $\\frac{a^n}{b^n} = \\left(\\frac{a}{b}\\right)^n$: $\\frac{10^4}{5^4} = \\left(\\frac{10}{5}\\right)^4 = 2^4 = 16$.",
    "pedagogicalNote": "Vận dụng linh hoạt các công thức lũy thừa cùng cơ số và cùng số mũ."
  },
  {
    "id": "c1-th-b3-5",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-3",
    "lessonTitle": "Bài 3: Lũy thừa với số mũ tự nhiên của một số hữu tỉ",
    "difficulty": "Thông hiểu",
    "content": "Giá trị của biểu thức $0{,}25^3 \\cdot 4^3$ bằng:",
    "options": [
      "$64$",
      "$0{,}25$",
      "$4$",
      "$1$"
    ],
    "correctAnswer": 3,
    "explanation": "$0{,}25^3 \\cdot 4^3 = (0{,}25 \\cdot 4)^3 = 1^3 = 1$.",
    "pedagogicalNote": "Vận dụng linh hoạt các công thức lũy thừa cùng cơ số và cùng số mũ."
  },
  {
    "id": "c1-th-b3-6",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-3",
    "lessonTitle": "Bài 3: Lũy thừa với số mũ tự nhiên của một số hữu tỉ",
    "difficulty": "Thông hiểu",
    "content": "Tìm số tự nhiên $n$ biết $2^n = 32$:",
    "options": [
      "$n = 5$",
      "$n = 4$",
      "$n = 6$",
      "$n = 16$"
    ],
    "correctAnswer": 0,
    "explanation": "Vì $32 = 2^5$ nên $2^n = 2^5 \\Rightarrow n = 5$.",
    "pedagogicalNote": "Vận dụng linh hoạt các công thức lũy thừa cùng cơ số và cùng số mũ."
  },
  {
    "id": "c1-th-b3-7",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-3",
    "lessonTitle": "Bài 3: Lũy thừa với số mũ tự nhiên của một số hữu tỉ",
    "difficulty": "Thông hiểu",
    "content": "Tìm số tự nhiên $n$ biết $\\left(\\frac{2}{3}\\right)^n = \\frac{8}{27}$:",
    "options": [
      "$n = 2$",
      "$n = 3$",
      "$n = 4$",
      "$n = 9$"
    ],
    "correctAnswer": 1,
    "explanation": "Ta có $\\frac{8}{27} = \\frac{2^3}{3^3} = \\left(\\frac{2}{3}\\right)^3$, suy ra $n = 3$.",
    "pedagogicalNote": "Vận dụng linh hoạt các công thức lũy thừa cùng cơ số và cùng số mũ."
  },
  {
    "id": "c1-th-b3-8",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-3",
    "lessonTitle": "Bài 3: Lũy thừa với số mũ tự nhiên của một số hữu tỉ",
    "difficulty": "Thông hiểu",
    "content": "Kết quả của phép tính $\\left(-\\frac{1}{3}\\right)^5 : \\left(-\\frac{1}{3}\\right)^2$ là:",
    "options": [
      "$\\frac{1}{27}$",
      "$-\\frac{1}{9}$",
      "$-\\frac{1}{27}$",
      "$\\frac{1}{9}$"
    ],
    "correctAnswer": 2,
    "explanation": "$\\left(-\\frac{1}{3}\\right)^5 : \\left(-\\frac{1}{3}\\right)^2 = \\left(-\\frac{1}{3}\\right)^3 = -\\frac{1}{27}$.",
    "pedagogicalNote": "Vận dụng linh hoạt các công thức lũy thừa cùng cơ số và cùng số mũ."
  },
  {
    "id": "c1-th-b3-9",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-3",
    "lessonTitle": "Bài 3: Lũy thừa với số mũ tự nhiên của một số hữu tỉ",
    "difficulty": "Thông hiểu",
    "content": "Giá trị của biểu thức $\\left(-0{,}5\\right)^2 \\cdot 2^2$ là:",
    "options": [
      "$-1$",
      "$4$",
      "$0{,}25$",
      "$1$"
    ],
    "correctAnswer": 3,
    "explanation": "$(-0{,}5)^2 \\cdot 2^2 = (-0{,}5 \\cdot 2)^2 = (-1)^2 = 1$.",
    "pedagogicalNote": "Vận dụng linh hoạt các công thức lũy thừa cùng cơ số và cùng số mũ."
  },
  {
    "id": "c1-th-b3-10",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-3",
    "lessonTitle": "Bài 3: Lũy thừa với số mũ tự nhiên của một số hữu tỉ",
    "difficulty": "Thông hiểu",
    "content": "Biểu thức $9^3$ viết dưới dạng lũy thừa cơ số $3$ là:",
    "options": [
      "$3^6$",
      "$3^5$",
      "$3^9$",
      "$3^{27}$"
    ],
    "correctAnswer": 0,
    "explanation": "Vì $9 = 3^2$ nên $9^3 = (3^2)^3 = 3^6$.",
    "pedagogicalNote": "Vận dụng linh hoạt các công thức lũy thừa cùng cơ số và cùng số mũ."
  },
  {
    "id": "c1-th-b3-11",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-3",
    "lessonTitle": "Bài 3: Lũy thừa với số mũ tự nhiên của một số hữu tỉ",
    "difficulty": "Thông hiểu",
    "content": "Biểu thức $8^4$ viết dưới dạng lũy thừa cơ số $2$ là:",
    "options": [
      "$2^7$",
      "$2^{12}$",
      "$2^{16}$",
      "$2^8$"
    ],
    "correctAnswer": 1,
    "explanation": "Vì $8 = 2^3$ nên $8^4 = (2^3)^4 = 2^{12}$.",
    "pedagogicalNote": "Vận dụng linh hoạt các công thức lũy thừa cùng cơ số và cùng số mũ."
  },
  {
    "id": "c1-th-b3-12",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-3",
    "lessonTitle": "Bài 3: Lũy thừa với số mũ tự nhiên của một số hữu tỉ",
    "difficulty": "Thông hiểu",
    "content": "So sánh hai lũy thừa $(-2)^4$ và $-2^4$:",
    "options": [
      "$(-2)^4 = -2^4$",
      "$(-2)^4 < -2^4$",
      "$(-2)^4 > -2^4$",
      "Không so sánh được"
    ],
    "correctAnswer": 2,
    "explanation": "Ta có $(-2)^4 = 16$ còn $-2^4 = -16$, nên $(-2)^4 > -2^4$.",
    "pedagogicalNote": "Vận dụng linh hoạt các công thức lũy thừa cùng cơ số và cùng số mũ."
  },
  {
    "id": "c1-th-b3-13",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-3",
    "lessonTitle": "Bài 3: Lũy thừa với số mũ tự nhiên của một số hữu tỉ",
    "difficulty": "Thông hiểu",
    "content": "Giá trị của biểu thức $\\left(\\frac{3}{4}\\right)^3 \\cdot \\left(\\frac{4}{3}\\right)^3$ là:",
    "options": [
      "$\\frac{9}{16}$",
      "$\\frac{27}{64}$",
      "$3$",
      "$1$"
    ],
    "correctAnswer": 3,
    "explanation": "$\\left(\\frac{3}{4}\\right)^3 \\cdot \\left(\\frac{4}{3}\\right)^3 = \\left(\\frac{3}{4} \\cdot \\frac{4}{3}\\right)^3 = 1^3 = 1$.",
    "pedagogicalNote": "Vận dụng linh hoạt các công thức lũy thừa cùng cơ số và cùng số mũ."
  },
  {
    "id": "c1-th-b3-14",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-3",
    "lessonTitle": "Bài 3: Lũy thừa với số mũ tự nhiên của một số hữu tỉ",
    "difficulty": "Thông hiểu",
    "content": "Tìm số nguyên $x$ biết $x^3 = -27$:",
    "options": [
      "$x = -3$",
      "$x = 3$",
      "$x = -9$",
      "$x = \\pm 3$"
    ],
    "correctAnswer": 0,
    "explanation": "Vì $(-3)^3 = -27$ nên $x = -3$.",
    "pedagogicalNote": "Vận dụng linh hoạt các công thức lũy thừa cùng cơ số và cùng số mũ."
  },
  {
    "id": "c1-th-b3-15",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-3",
    "lessonTitle": "Bài 3: Lũy thừa với số mũ tự nhiên của một số hữu tỉ",
    "difficulty": "Thông hiểu",
    "content": "Tìm số tự nhiên $n$ biết $5^{n+1} = 125$:",
    "options": [
      "$n = 3$",
      "$n = 2$",
      "$n = 1$",
      "$n = 4$"
    ],
    "correctAnswer": 1,
    "explanation": "Ta có $125 = 5^3$, suy ra $5^{n+1} = 5^3 \\Rightarrow n + 1 = 3 \\Rightarrow n = 2$.",
    "pedagogicalNote": "Vận dụng linh hoạt các công thức lũy thừa cùng cơ số và cùng số mũ."
  },
  {
    "id": "c1-vd-b3-1",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-3",
    "lessonTitle": "Bài 3: Lũy thừa với số mũ tự nhiên của một số hữu tỉ",
    "difficulty": "Vận dụng",
    "content": "Rút gọn biểu thức $P = \\frac{4^5 \\cdot 9^4}{2^9 \\cdot 3^8}$ ta được kết quả:",
    "options": [
      "$2$",
      "$4$",
      "$6$",
      "$1$"
    ],
    "correctAnswer": 0,
    "explanation": "$P = \\frac{(2^2)^5 \\cdot (3^2)^4}{2^9 \\cdot 3^8} = \\frac{2^{10} \\cdot 3^8}{2^9 \\cdot 3^8} = 2$.",
    "pedagogicalNote": "Phân tích các số về lũy thừa cơ số nguyên tố hoặc đặt nhân tử chung."
  },
  {
    "id": "c1-vd-b3-2",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-3",
    "lessonTitle": "Bài 3: Lũy thừa với số mũ tự nhiên của một số hữu tỉ",
    "difficulty": "Vận dụng",
    "content": "Rút gọn biểu thức $Q = \\frac{8^3 \\cdot 25^2}{4^4 \\cdot 5^4}$ ta được:",
    "options": [
      "$4$",
      "$2$",
      "$5$",
      "$10$"
    ],
    "correctAnswer": 1,
    "explanation": "$Q = \\frac{(2^3)^3 \\cdot (5^2)^2}{(2^2)^4 \\cdot 5^4} = \\frac{2^9 \\cdot 5^4}{2^8 \\cdot 5^4} = 2$.",
    "pedagogicalNote": "Phân tích các số về lũy thừa cơ số nguyên tố hoặc đặt nhân tử chung."
  },
  {
    "id": "c1-vd-b3-3",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-3",
    "lessonTitle": "Bài 3: Lũy thừa với số mũ tự nhiên của một số hữu tỉ",
    "difficulty": "Vận dụng",
    "content": "Rút gọn biểu thức $M = \\frac{27^4 \\cdot 2^9}{9^6 \\cdot 8^2}$:",
    "options": [
      "$4$",
      "$2$",
      "$8$",
      "$24$"
    ],
    "correctAnswer": 2,
    "explanation": "$M = \\frac{(3^3)^4 \\cdot 2^9}{(3^2)^6 \\cdot (2^3)^2} = \\frac{3^{12} \\cdot 2^9}{3^{12} \\cdot 2^6} = 2^3 = 8$.",
    "pedagogicalNote": "Phân tích các số về lũy thừa cơ số nguyên tố hoặc đặt nhân tử chung."
  },
  {
    "id": "c1-vd-b3-4",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-3",
    "lessonTitle": "Bài 3: Lũy thừa với số mũ tự nhiên của một số hữu tỉ",
    "difficulty": "Vận dụng",
    "content": "So sánh hai số $A = 2^{300}$ và $B = 3^{200}$:",
    "options": [
      "$A > B$",
      "$A = B$",
      "$A = 2B$",
      "$A < B$"
    ],
    "correctAnswer": 3,
    "explanation": "$2^{300} = (2^3)^{100} = 8^{100}$ và $3^{200} = (3^2)^{100} = 9^{100}$. Vì $8 < 9$ nên $A < B$.",
    "pedagogicalNote": "Phân tích các số về lũy thừa cơ số nguyên tố hoặc đặt nhân tử chung."
  },
  {
    "id": "c1-vd-b3-5",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-3",
    "lessonTitle": "Bài 3: Lũy thừa với số mũ tự nhiên của một số hữu tỉ",
    "difficulty": "Vận dụng",
    "content": "So sánh hai số $X = 5^{200}$ và $Y = 2^{500}$:",
    "options": [
      "$X < Y$",
      "$X > Y$",
      "$X = Y$",
      "Không so sánh được"
    ],
    "correctAnswer": 0,
    "explanation": "$5^{200} = (5^2)^{100} = 25^{100}$ và $2^{500} = (2^5)^{100} = 32^{100}$. Vì $25 < 32$ nên $X < Y$.",
    "pedagogicalNote": "Phân tích các số về lũy thừa cơ số nguyên tố hoặc đặt nhân tử chung."
  },
  {
    "id": "c1-vd-b3-6",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-3",
    "lessonTitle": "Bài 3: Lũy thừa với số mũ tự nhiên của một số hữu tỉ",
    "difficulty": "Vận dụng",
    "content": "Khoảng cách từ Trái Đất đến Mặt Trời khoảng $1{,}5 \\cdot 10^8\\text{ km}$, từ Mộc Tinh đến Mặt Trời khoảng $7{,}8 \\cdot 10^8\\text{ km}$. Mộc Tinh cách Mặt Trời gấp bao nhiêu lần Trái Đất?",
    "options": [
      "$6{,}3$ lần",
      "$5{,}2$ lần",
      "$4{,}5$ lần",
      "$52$ lần"
    ],
    "correctAnswer": 1,
    "explanation": "Tỉ số là $\\frac{7{,}8 \\cdot 10^8}{1{,}5 \\cdot 10^8} = \\frac{7{,}8}{1{,}5} = 5{,}2$ lần.",
    "pedagogicalNote": "Phân tích các số về lũy thừa cơ số nguyên tố hoặc đặt nhân tử chung."
  },
  {
    "id": "c1-vd-b3-7",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-3",
    "lessonTitle": "Bài 3: Lũy thừa với số mũ tự nhiên của một số hữu tỉ",
    "difficulty": "Vận dụng",
    "content": "Ánh sáng đi với vận tốc khoảng $3 \\cdot 10^5\\text{ km/s}$. Trong $500$ giây, ánh sáng đi được quãng đường là:",
    "options": [
      "$1{,}5 \\cdot 10^7\\text{ km}$",
      "$15 \\cdot 10^8\\text{ km}$",
      "$1{,}5 \\cdot 10^8\\text{ km}$",
      "$1{,}5 \\cdot 10^6\\text{ km}$"
    ],
    "correctAnswer": 2,
    "explanation": "Quãng đường $= 3 \\cdot 10^5 \\cdot 500 = 15 \\cdot 10^7 = 1{,}5 \\cdot 10^8\\text{ km}$.",
    "pedagogicalNote": "Phân tích các số về lũy thừa cơ số nguyên tố hoặc đặt nhân tử chung."
  },
  {
    "id": "c1-vd-b3-8",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-3",
    "lessonTitle": "Bài 3: Lũy thừa với số mũ tự nhiên của một số hữu tỉ",
    "difficulty": "Vận dụng",
    "content": "Một bảng vuông $3 \\times 3$ là ma phương nhân với tích mỗi hàng, mỗi cột đều bằng $2^{12}$. Nếu một hàng đã có hai ô là $2^5$ và $2^3$, ô còn lại trên hàng đó là:",
    "options": [
      "$2^3$",
      "$2^6$",
      "$2^2$",
      "$2^4$"
    ],
    "correctAnswer": 3,
    "explanation": "Gọi ô còn lại là $2^k$. Ta có $2^5 \\cdot 2^3 \\cdot 2^k = 2^{12} \\Rightarrow 5 + 3 + k = 12 \\Rightarrow k = 4$.",
    "pedagogicalNote": "Phân tích các số về lũy thừa cơ số nguyên tố hoặc đặt nhân tử chung."
  },
  {
    "id": "c1-vd-b3-9",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-3",
    "lessonTitle": "Bài 3: Lũy thừa với số mũ tự nhiên của một số hữu tỉ",
    "difficulty": "Vận dụng",
    "content": "Tìm tất cả các số hữu tỉ $x$ thoả mãn $\\left(x - \\frac{1}{2}\\right)^2 = \\frac{1}{9}$:",
    "options": [
      "$x = \\frac{5}{6}$ hoặc $x = \\frac{1}{6}$",
      "$x = \\frac{5}{6}$",
      "$x = \\frac{1}{6}$",
      "$x = \\frac{7}{6}$ hoặc $x = -\\frac{1}{6}$"
    ],
    "correctAnswer": 0,
    "explanation": "Vì $\\frac{1}{9} = \\left(\\pm\\frac{1}{3}\\right)^2$ nên $x - \\frac{1}{2} = \\frac{1}{3} \\Rightarrow x = \\frac{5}{6}$ hoặc $x - \\frac{1}{2} = -\\frac{1}{3} \\Rightarrow x = \\frac{1}{6}$.",
    "pedagogicalNote": "Phân tích các số về lũy thừa cơ số nguyên tố hoặc đặt nhân tử chung."
  },
  {
    "id": "c1-vd-b3-10",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-3",
    "lessonTitle": "Bài 3: Lũy thừa với số mũ tự nhiên của một số hữu tỉ",
    "difficulty": "Vận dụng",
    "content": "Tìm tất cả các số hữu tỉ $x$ thoả mãn $(2x + 1)^3 = -8$:",
    "options": [
      "$x = \\frac{1}{2}$",
      "$x = -\\frac{3}{2}$",
      "$x = -\\frac{3}{2}$ hoặc $x = \\frac{1}{2}$",
      "$x = -\\frac{5}{2}$"
    ],
    "correctAnswer": 1,
    "explanation": "Ta có $(-2)^3 = -8 \\Rightarrow 2x + 1 = -2 \\Rightarrow x = -\\frac{3}{2}$.",
    "pedagogicalNote": "Phân tích các số về lũy thừa cơ số nguyên tố hoặc đặt nhân tử chung."
  },
  {
    "id": "c1-vd-b3-11",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-3",
    "lessonTitle": "Bài 3: Lũy thừa với số mũ tự nhiên của một số hữu tỉ",
    "difficulty": "Vận dụng",
    "content": "Tìm số tự nhiên $n$ biết $3^n + 3^{n+1} = 108$:",
    "options": [
      "$n = 2$",
      "$n = 4$",
      "$n = 3$",
      "$n = 1$"
    ],
    "correctAnswer": 2,
    "explanation": "$3^n(1 + 3) = 108 \\Rightarrow 4 \\cdot 3^n = 108 \\Rightarrow 3^n = 27 = 3^3 \\Rightarrow n = 3$.",
    "pedagogicalNote": "Phân tích các số về lũy thừa cơ số nguyên tố hoặc đặt nhân tử chung."
  },
  {
    "id": "c1-vd-b3-12",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-3",
    "lessonTitle": "Bài 3: Lũy thừa với số mũ tự nhiên của một số hữu tỉ",
    "difficulty": "Vận dụng",
    "content": "Tìm số tự nhiên $n$ biết $2^n + 2^{n+2} = 80$:",
    "options": [
      "$n = 3$",
      "$n = 5$",
      "$n = 2$",
      "$n = 4$"
    ],
    "correctAnswer": 3,
    "explanation": "$2^n(1 + 4) = 80 \\Rightarrow 5 \\cdot 2^n = 80 \\Rightarrow 2^n = 16 = 2^4 \\Rightarrow n = 4$.",
    "pedagogicalNote": "Phân tích các số về lũy thừa cơ số nguyên tố hoặc đặt nhân tử chung."
  },
  {
    "id": "c1-vd-b3-13",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-3",
    "lessonTitle": "Bài 3: Lũy thừa với số mũ tự nhiên của một số hữu tỉ",
    "difficulty": "Vận dụng",
    "content": "Tính giá trị của tổng $S = 1 + 2 + 2^2 + 2^3 + \\dots + 2^9$:",
    "options": [
      "$1023$",
      "$1024$",
      "$511$",
      "$512$"
    ],
    "correctAnswer": 0,
    "explanation": "$2S = 2 + 2^2 + \\dots + 2^{10} \\Rightarrow S = 2S - S = 2^{10} - 1 = 1023$.",
    "pedagogicalNote": "Phân tích các số về lũy thừa cơ số nguyên tố hoặc đặt nhân tử chung."
  },
  {
    "id": "c1-vd-b3-14",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-3",
    "lessonTitle": "Bài 3: Lũy thừa với số mũ tự nhiên của một số hữu tỉ",
    "difficulty": "Vận dụng",
    "content": "Cho dãy số viết theo quy luật lũy thừa của $3$: $3^0, 3^1, 3^1, 3^2, 3^3, 3^5, \\dots$ (số mũ sau bằng tổng hai số mũ liền trước). Số hạng thứ $7$ của dãy là:",
    "options": [
      "$3^7$",
      "$3^8$",
      "$3^6$",
      "$3^{13}$"
    ],
    "correctAnswer": 1,
    "explanation": "Các số mũ là dãy $0, 1, 1, 2, 3, 5, 8$. Vậy số hạng thứ $7$ là $3^8$.",
    "pedagogicalNote": "Phân tích các số về lũy thừa cơ số nguyên tố hoặc đặt nhân tử chung."
  },
  {
    "id": "c1-vd-b3-15",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-3",
    "lessonTitle": "Bài 3: Lũy thừa với số mũ tự nhiên của một số hữu tỉ",
    "difficulty": "Vận dụng",
    "content": "Một loại vi khuẩn cứ sau $20$ phút lại phân đôi một lần. Ban đầu có $10$ con vi khuẩn. Sau $2$ giờ có bao nhiêu con vi khuẩn?",
    "options": [
      "$120$ con",
      "$320$ con",
      "$640$ con",
      "$1280$ con"
    ],
    "correctAnswer": 2,
    "explanation": "$2$ giờ $= 120$ phút $= 6$ lần phân đôi. Số vi khuẩn sau $2$ giờ là $10 \\cdot 2^6 = 640$ con.",
    "pedagogicalNote": "Phân tích các số về lũy thừa cơ số nguyên tố hoặc đặt nhân tử chung."
  },
  {
    "id": "c1-nb-05",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-4",
    "lessonTitle": "Bài 4: Thứ tự thực hiện các phép tính. Quy tắc chuyển vế",
    "difficulty": "Nhận biết",
    "content": "Khi chuyển một số hạng từ vế này sang vế kia của một đẳng thức, ta phải làm gì?",
    "options": [
      "Giữ nguyên dấu số hạng đó",
      "Đổi dấu số hạng đó",
      "Đổi số hạng đó thành số nghịch đảo",
      "Nhân số hạng đó với $-1$ ở cả hai vế"
    ],
    "correctAnswer": 1,
    "explanation": "Quy tắc chuyển vế: Khi chuyển một số hạng từ vế này sang vế kia của một đẳng thức, ta phải đổi dấu số hạng đó.",
    "pedagogicalNote": "Quy tắc vàng: \"Chuyển vế thì phải đổi dấu\"."
  },
  {
    "id": "c1-nb-b4-2",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-4",
    "lessonTitle": "Bài 4: Thứ tự thực hiện các phép tính. Quy tắc chuyển vế",
    "difficulty": "Nhận biết",
    "content": "Đối với biểu thức KHÔNG có dấu ngoặc, thứ tự thực hiện các phép tính đúng là:",
    "options": [
      "Lũy thừa $\\rightarrow$ Nhân và chia $\\rightarrow$ Cộng và trừ",
      "Cộng và trừ $\\rightarrow$ Nhân và chia $\\rightarrow$ Lũy thừa",
      "Nhân và chia $\\rightarrow$ Lũy thừa $\\rightarrow$ Cộng và trừ",
      "Thực hiện tùy ý từ trái sang phải"
    ],
    "correctAnswer": 0,
    "explanation": "Với biểu thức không có ngoặc, ta thực hiện theo thứ tự: Lũy thừa $\\rightarrow$ Nhân và chia $\\rightarrow$ Cộng và trừ.",
    "pedagogicalNote": "Nhớ kĩ thứ tự thực hiện phép tính và quy tắc chuyển vế đổi dấu."
  },
  {
    "id": "c1-nb-b4-3",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-4",
    "lessonTitle": "Bài 4: Thứ tự thực hiện các phép tính. Quy tắc chuyển vế",
    "difficulty": "Nhận biết",
    "content": "Đối với biểu thức chỉ có phép cộng và phép trừ (không có ngoặc), ta thực hiện theo thứ tự:",
    "options": [
      "Từ phải sang trái",
      "Từ trái sang phải",
      "Phép cộng trước, phép trừ sau",
      "Phép trừ trước, phép cộng sau"
    ],
    "correctAnswer": 1,
    "explanation": "Nếu chỉ có phép cộng, trừ (hoặc chỉ có nhân, chia), ta thực hiện theo thứ tự từ trái sang phải.",
    "pedagogicalNote": "Nhớ kĩ thứ tự thực hiện phép tính và quy tắc chuyển vế đổi dấu."
  },
  {
    "id": "c1-nb-b4-4",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-4",
    "lessonTitle": "Bài 4: Thứ tự thực hiện các phép tính. Quy tắc chuyển vế",
    "difficulty": "Nhận biết",
    "content": "Đối với biểu thức có các loại dấu ngoặc tròn `()`, ngoặc vuông `[]`, ngoặc nhọn `{}`, thứ tự tính toán là:",
    "options": [
      "`{}` $\\rightarrow$ `[]` $\\rightarrow$ `()`",
      "`[]` $\\rightarrow$ `()` $\\rightarrow$ `{}`",
      "`()` $\\rightarrow$ `[]` $\\rightarrow$ `{}`",
      "`()` $\\rightarrow$ `{}` $\\rightarrow$ `[]`"
    ],
    "correctAnswer": 2,
    "explanation": "Thứ tự phá ngoặc trong biểu thức số học là từ trong ra ngoài: `()` $\\rightarrow$ `[]` $\\rightarrow$ `{}`.",
    "pedagogicalNote": "Nhớ kĩ thứ tự thực hiện phép tính và quy tắc chuyển vế đổi dấu."
  },
  {
    "id": "c1-nb-b4-5",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-4",
    "lessonTitle": "Bài 4: Thứ tự thực hiện các phép tính. Quy tắc chuyển vế",
    "difficulty": "Nhận biết",
    "content": "Cho đẳng thức $x + a = b$. Áp dụng quy tắc chuyển vế ta được:",
    "options": [
      "$x = b + a$",
      "$x = a - b$",
      "$x = -b - a$",
      "$x = b - a$"
    ],
    "correctAnswer": 3,
    "explanation": "Chuyển $+a$ từ vế trái sang vế phải và đổi dấu thành $-a$, ta được $x = b - a$.",
    "pedagogicalNote": "Nhớ kĩ thứ tự thực hiện phép tính và quy tắc chuyển vế đổi dấu."
  },
  {
    "id": "c1-nb-b4-6",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-4",
    "lessonTitle": "Bài 4: Thứ tự thực hiện các phép tính. Quy tắc chuyển vế",
    "difficulty": "Nhận biết",
    "content": "Cho đẳng thức $x - \\frac{3}{4} = \\frac{1}{2}$. Khi chuyển $-\\frac{3}{4}$ sang vế phải ta được:",
    "options": [
      "$x = \\frac{1}{2} + \\frac{3}{4}$",
      "$x = \\frac{1}{2} - \\frac{3}{4}$",
      "$x = -\\frac{1}{2} + \\frac{3}{4}$",
      "$x = \\frac{1}{2} \\cdot \\frac{4}{3}$"
    ],
    "correctAnswer": 0,
    "explanation": "Chuyển số hạng $-\\frac{3}{4}$ sang vế phải phải đổi dấu thành $+\\frac{3}{4}$.",
    "pedagogicalNote": "Nhớ kĩ thứ tự thực hiện phép tính và quy tắc chuyển vế đổi dấu."
  },
  {
    "id": "c1-nb-b4-7",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-4",
    "lessonTitle": "Bài 4: Thứ tự thực hiện các phép tính. Quy tắc chuyển vế",
    "difficulty": "Nhận biết",
    "content": "Giá trị của biểu thức $2 + 3 \\cdot 4^2$ là:",
    "options": [
      "$80$",
      "$50$",
      "$146$",
      "$26$"
    ],
    "correctAnswer": 1,
    "explanation": "Lũy thừa trước: $4^2 = 16$; nhân: $3 \\cdot 16 = 48$; cộng: $2 + 48 = 50$.",
    "pedagogicalNote": "Nhớ kĩ thứ tự thực hiện phép tính và quy tắc chuyển vế đổi dấu."
  },
  {
    "id": "c1-nb-b4-8",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-4",
    "lessonTitle": "Bài 4: Thứ tự thực hiện các phép tính. Quy tắc chuyển vế",
    "difficulty": "Nhận biết",
    "content": "Giá trị của biểu thức $24 : 6 \\cdot 2$ là:",
    "options": [
      "$2$",
      "$12$",
      "$8$",
      "$4$"
    ],
    "correctAnswer": 2,
    "explanation": "Thực hiện từ trái sang phải: $24 : 6 = 4$, rồi $4 \\cdot 2 = 8$.",
    "pedagogicalNote": "Nhớ kĩ thứ tự thực hiện phép tính và quy tắc chuyển vế đổi dấu."
  },
  {
    "id": "c1-nb-b4-9",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-4",
    "lessonTitle": "Bài 4: Thứ tự thực hiện các phép tính. Quy tắc chuyển vế",
    "difficulty": "Nhận biết",
    "content": "Trong biểu thức $10 - [5 + (3^2 - 1)]$, phép tính nào được thực hiện ĐẦU TIÊN?",
    "options": [
      "$10 - 5$",
      "$5 + 3$",
      "$9 - 1$",
      "$3^2$"
    ],
    "correctAnswer": 3,
    "explanation": "Thực hiện trong ngoặc tròn $(3^2 - 1)$ trước, trong đó phép nâng lên lũy thừa $3^2$ làm đầu tiên.",
    "pedagogicalNote": "Nhớ kĩ thứ tự thực hiện phép tính và quy tắc chuyển vế đổi dấu."
  },
  {
    "id": "c1-nb-b4-10",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-4",
    "lessonTitle": "Bài 4: Thứ tự thực hiện các phép tính. Quy tắc chuyển vế",
    "difficulty": "Nhận biết",
    "content": "Cho đẳng thức $a + b = c + d$. Cách biến đổi nào sau đây ĐÚNG theo quy tắc chuyển vế?",
    "options": [
      "$a - c = d - b$",
      "$a + c = d - b$",
      "$a - c = d + b$",
      "$a + b = c - d$"
    ],
    "correctAnswer": 0,
    "explanation": "Chuyển $+c$ sang vế trái thành $-c$, chuyển $+b$ sang vế phải thành $-b$: $a - c = d - b$.",
    "pedagogicalNote": "Nhớ kĩ thứ tự thực hiện phép tính và quy tắc chuyển vế đổi dấu."
  },
  {
    "id": "c1-nb-b4-11",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-4",
    "lessonTitle": "Bài 4: Thứ tự thực hiện các phép tính. Quy tắc chuyển vế",
    "difficulty": "Nhận biết",
    "content": "Giá trị của biểu thức $10 - 2 \\cdot 2$ là:",
    "options": [
      "$6$",
      "$16$",
      "$10$",
      "$14$"
    ],
    "correctAnswer": 0,
    "explanation": "Thực hiện phép nhân trước phép trừ: $10 - 2 \\cdot 2 = 10 - 4 = 6$.",
    "pedagogicalNote": "Nhân chia trước, cộng trừ sau."
  },
  {
    "id": "c1-nb-b4-12",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-4",
    "lessonTitle": "Bài 4: Thứ tự thực hiện các phép tính. Quy tắc chuyển vế",
    "difficulty": "Nhận biết",
    "content": "Tìm $x$ biết $x + \\frac{3}{7} = \\frac{5}{7}$:",
    "options": [
      "$x = \\frac{8}{7}$",
      "$x = \\frac{2}{7}$",
      "$x = -\\frac{2}{7}$",
      "$x = -\\frac{8}{7}$"
    ],
    "correctAnswer": 1,
    "explanation": "Áp dụng quy tắc chuyển vế: $x = \\frac{5}{7} - \\frac{3}{7} = \\frac{2}{7}$.",
    "pedagogicalNote": "Chuyển số hạng sang vế phải thì đổi dấu."
  },
  {
    "id": "c1-nb-b4-13",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-4",
    "lessonTitle": "Bài 4: Thứ tự thực hiện các phép tính. Quy tắc chuyển vế",
    "difficulty": "Nhận biết",
    "content": "Giá trị của biểu thức $16 - 4 \\cdot 2$ là:",
    "options": [
      "$24$",
      "$12$",
      "$8$",
      "$6$"
    ],
    "correctAnswer": 2,
    "explanation": "Thực hiện phép nhân trước phép trừ: $16 - 4 \\cdot 2 = 16 - 8 = 8$.",
    "pedagogicalNote": "Nhân chia trước, cộng trừ sau."
  },
  {
    "id": "c1-nb-b4-14",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-4",
    "lessonTitle": "Bài 4: Thứ tự thực hiện các phép tính. Quy tắc chuyển vế",
    "difficulty": "Nhận biết",
    "content": "Tìm $x$ biết $x + \\frac{5}{7} = \\frac{9}{7}$:",
    "options": [
      "$x = 2$",
      "$x = -\\frac{4}{7}$",
      "$x = -2$",
      "$x = \\frac{4}{7}$"
    ],
    "correctAnswer": 3,
    "explanation": "Áp dụng quy tắc chuyển vế: $x = \\frac{9}{7} - \\frac{5}{7} = \\frac{4}{7}$.",
    "pedagogicalNote": "Chuyển số hạng sang vế phải thì đổi dấu."
  },
  {
    "id": "c1-nb-b4-15",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-4",
    "lessonTitle": "Bài 4: Thứ tự thực hiện các phép tính. Quy tắc chuyển vế",
    "difficulty": "Nhận biết",
    "content": "Giá trị của biểu thức $22 - 6 \\cdot 2$ là:",
    "options": [
      "$10$",
      "$32$",
      "$14$",
      "$34$"
    ],
    "correctAnswer": 0,
    "explanation": "Thực hiện phép nhân trước phép trừ: $22 - 6 \\cdot 2 = 22 - 12 = 10$.",
    "pedagogicalNote": "Nhân chia trước, cộng trừ sau."
  },
  {
    "id": "c1-nb-b4-16",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-4",
    "lessonTitle": "Bài 4: Thứ tự thực hiện các phép tính. Quy tắc chuyển vế",
    "difficulty": "Nhận biết",
    "content": "Tìm $x$ biết $x + 1 = \\frac{13}{7}$:",
    "options": [
      "$x = \\frac{20}{7}$",
      "$x = \\frac{6}{7}$",
      "$x = -\\frac{6}{7}$",
      "$x = -\\frac{20}{7}$"
    ],
    "correctAnswer": 1,
    "explanation": "Áp dụng quy tắc chuyển vế: $x = \\frac{13}{7} - 1 = \\frac{6}{7}$.",
    "pedagogicalNote": "Chuyển số hạng sang vế phải thì đổi dấu."
  },
  {
    "id": "c1-nb-b4-17",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-4",
    "lessonTitle": "Bài 4: Thứ tự thực hiện các phép tính. Quy tắc chuyển vế",
    "difficulty": "Nhận biết",
    "content": "Giá trị của biểu thức $28 - 8 \\cdot 2$ là:",
    "options": [
      "$40$",
      "$16$",
      "$12$",
      "$44$"
    ],
    "correctAnswer": 2,
    "explanation": "Thực hiện phép nhân trước phép trừ: $28 - 8 \\cdot 2 = 28 - 16 = 12$.",
    "pedagogicalNote": "Nhân chia trước, cộng trừ sau."
  },
  {
    "id": "c1-nb-b4-18",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-4",
    "lessonTitle": "Bài 4: Thứ tự thực hiện các phép tính. Quy tắc chuyển vế",
    "difficulty": "Nhận biết",
    "content": "Tìm $x$ biết $x + \\frac{9}{7} = \\frac{17}{7}$:",
    "options": [
      "$x = \\frac{26}{7}$",
      "$x = -\\frac{8}{7}$",
      "$x = -\\frac{26}{7}$",
      "$x = \\frac{8}{7}$"
    ],
    "correctAnswer": 3,
    "explanation": "Áp dụng quy tắc chuyển vế: $x = \\frac{17}{7} - \\frac{9}{7} = \\frac{8}{7}$.",
    "pedagogicalNote": "Chuyển số hạng sang vế phải thì đổi dấu."
  },
  {
    "id": "c1-nb-b4-19",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-4",
    "lessonTitle": "Bài 4: Thứ tự thực hiện các phép tính. Quy tắc chuyển vế",
    "difficulty": "Nhận biết",
    "content": "Giá trị của biểu thức $34 - 10 \\cdot 2$ là:",
    "options": [
      "$14$",
      "$48$",
      "$18$",
      "$54$"
    ],
    "correctAnswer": 0,
    "explanation": "Thực hiện phép nhân trước phép trừ: $34 - 10 \\cdot 2 = 34 - 20 = 14$.",
    "pedagogicalNote": "Nhân chia trước, cộng trừ sau."
  },
  {
    "id": "c1-nb-b4-20",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-4",
    "lessonTitle": "Bài 4: Thứ tự thực hiện các phép tính. Quy tắc chuyển vế",
    "difficulty": "Nhận biết",
    "content": "Tìm $x$ biết $x + \\frac{11}{7} = 3$:",
    "options": [
      "$x = \\frac{32}{7}$",
      "$x = \\frac{10}{7}$",
      "$x = -\\frac{10}{7}$",
      "$x = -\\frac{32}{7}$"
    ],
    "correctAnswer": 1,
    "explanation": "Áp dụng quy tắc chuyển vế: $x = 3 - \\frac{11}{7} = \\frac{10}{7}$.",
    "pedagogicalNote": "Chuyển số hạng sang vế phải thì đổi dấu."
  },
  {
    "id": "c1-th-04",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-4",
    "lessonTitle": "Bài 4: Thứ tự thực hiện các phép tính. Quy tắc chuyển vế",
    "difficulty": "Thông hiểu",
    "content": "Tìm $x$ biết $x - \\frac{1}{3} = -\\frac{2}{5}$:",
    "options": [
      "$x = \\frac{1}{15}$",
      "$x = -\\frac{1}{15}$",
      "$x = -\\frac{11}{15}$",
      "$x = \\frac{11}{15}$"
    ],
    "correctAnswer": 1,
    "explanation": "Áp dụng quy tắc chuyển vế: $x = -\\frac{2}{5} + \\frac{1}{3} = -\\frac{6}{15} + \\frac{5}{15} = -\\frac{1}{15}$.",
    "pedagogicalNote": "Chuyển $-\\frac{1}{3}$ từ vế trái sang vế phải thành $+\\frac{1}{3}$."
  },
  {
    "id": "c1-th-b4-2",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-4",
    "lessonTitle": "Bài 4: Thứ tự thực hiện các phép tính. Quy tắc chuyển vế",
    "difficulty": "Thông hiểu",
    "content": "Tìm $x$ biết $\\frac{1}{2}$ $x + \\frac{3}{4} = \\frac{5}{4}$:",
    "options": [
      "$x = 1$",
      "$x = -1$",
      "$x = 2$",
      "$x = 3$"
    ],
    "correctAnswer": 0,
    "explanation": "Chuyển vế ta được $\\frac{1}{2}$ $x = \\frac{5}{4} - \\frac{3}{4} = \\frac{1}{2} \\Rightarrow x = 1$.",
    "pedagogicalNote": "Chuyển hạng tử tự do sang vế phải (nhớ đổi dấu) trước rồi chia cho hệ số của $x$."
  },
  {
    "id": "c1-th-b4-3",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-4",
    "lessonTitle": "Bài 4: Thứ tự thực hiện các phép tính. Quy tắc chuyển vế",
    "difficulty": "Thông hiểu",
    "content": "Tìm $x$ biết $\\frac{2}{3}$ $x - \\frac{1}{6} = \\frac{5}{6}$:",
    "options": [
      "$x = -\\frac{3}{2}$",
      "$x = \\frac{3}{2}$",
      "$x = 2$",
      "$x = \\frac{2}{3}$"
    ],
    "correctAnswer": 1,
    "explanation": "Chuyển vế ta được $\\frac{2}{3}$ $x = \\frac{5}{6} + \\frac{1}{6} = 1 \\Rightarrow x = \\frac{3}{2}$.",
    "pedagogicalNote": "Chuyển hạng tử tự do sang vế phải (nhớ đổi dấu) trước rồi chia cho hệ số của $x$."
  },
  {
    "id": "c1-th-b4-4",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-4",
    "lessonTitle": "Bài 4: Thứ tự thực hiện các phép tính. Quy tắc chuyển vế",
    "difficulty": "Thông hiểu",
    "content": "Tìm $x$ biết $\\frac{3}{4}$ $x + \\frac{1}{2} = -\\frac{1}{4}$:",
    "options": [
      "$x = 1$",
      "$x = 0$",
      "$x = -1$",
      "$x = -2$"
    ],
    "correctAnswer": 2,
    "explanation": "Chuyển vế ta được $\\frac{3}{4}$ $x = -\\frac{1}{4} - \\frac{1}{2} = -\\frac{3}{4} \\Rightarrow x = -1$.",
    "pedagogicalNote": "Chuyển hạng tử tự do sang vế phải (nhớ đổi dấu) trước rồi chia cho hệ số của $x$."
  },
  {
    "id": "c1-th-b4-5",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-4",
    "lessonTitle": "Bài 4: Thứ tự thực hiện các phép tính. Quy tắc chuyển vế",
    "difficulty": "Thông hiểu",
    "content": "Tìm $x$ biết $\\frac{5}{6}$ $x - \\frac{1}{3} = \\frac{1}{6}$:",
    "options": [
      "$x = -\\frac{3}{5}$",
      "$x = \\frac{4}{5}$",
      "$x = \\frac{5}{3}$",
      "$x = \\frac{3}{5}$"
    ],
    "correctAnswer": 3,
    "explanation": "Chuyển vế ta được $\\frac{5}{6}$ $x = \\frac{1}{6} + \\frac{1}{3} = \\frac{1}{2} \\Rightarrow x = \\frac{3}{5}$.",
    "pedagogicalNote": "Chuyển hạng tử tự do sang vế phải (nhớ đổi dấu) trước rồi chia cho hệ số của $x$."
  },
  {
    "id": "c1-th-b4-6",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-4",
    "lessonTitle": "Bài 4: Thứ tự thực hiện các phép tính. Quy tắc chuyển vế",
    "difficulty": "Thông hiểu",
    "content": "Tìm $x$ biết $\\frac{2}{5}$ $x + \\frac{3}{10} = \\frac{1}{10}$:",
    "options": [
      "$x = -\\frac{1}{2}$",
      "$x = \\frac{1}{2}$",
      "$x = 0$",
      "$x = -2$"
    ],
    "correctAnswer": 0,
    "explanation": "Chuyển vế ta được $\\frac{2}{5}$ $x = \\frac{1}{10} - \\frac{3}{10} = -\\frac{1}{5} \\Rightarrow x = -\\frac{1}{2}$.",
    "pedagogicalNote": "Chuyển hạng tử tự do sang vế phải (nhớ đổi dấu) trước rồi chia cho hệ số của $x$."
  },
  {
    "id": "c1-th-b4-7",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-4",
    "lessonTitle": "Bài 4: Thứ tự thực hiện các phép tính. Quy tắc chuyển vế",
    "difficulty": "Thông hiểu",
    "content": "Tìm $x$ biết $\\frac{3}{5}$ $x - \\frac{1}{2} = \\frac{7}{10}$:",
    "options": [
      "$x = -2$",
      "$x = 2$",
      "$x = 3$",
      "$x = \\frac{1}{2}$"
    ],
    "correctAnswer": 1,
    "explanation": "Chuyển vế ta được $\\frac{3}{5}$ $x = \\frac{7}{10} + \\frac{1}{2} = \\frac{6}{5} \\Rightarrow x = 2$.",
    "pedagogicalNote": "Chuyển hạng tử tự do sang vế phải (nhớ đổi dấu) trước rồi chia cho hệ số của $x$."
  },
  {
    "id": "c1-th-b4-8",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-4",
    "lessonTitle": "Bài 4: Thứ tự thực hiện các phép tính. Quy tắc chuyển vế",
    "difficulty": "Thông hiểu",
    "content": "Tìm $x$ biết $\\frac{4}{7}$ $x + \\frac{1}{7} = \\frac{3}{7}$:",
    "options": [
      "$x = -\\frac{1}{2}$",
      "$x = 1$",
      "$x = \\frac{1}{2}$",
      "$x = 2$"
    ],
    "correctAnswer": 2,
    "explanation": "Chuyển vế ta được $\\frac{4}{7}$ $x = \\frac{3}{7} - \\frac{1}{7} = \\frac{2}{7} \\Rightarrow x = \\frac{1}{2}$.",
    "pedagogicalNote": "Chuyển hạng tử tự do sang vế phải (nhớ đổi dấu) trước rồi chia cho hệ số của $x$."
  },
  {
    "id": "c1-th-b4-9",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-4",
    "lessonTitle": "Bài 4: Thứ tự thực hiện các phép tính. Quy tắc chuyển vế",
    "difficulty": "Thông hiểu",
    "content": "Tìm $x$ biết $\\frac{3}{2}$ $x - \\frac{1}{4} = \\frac{7}{4}$:",
    "options": [
      "$x = -\\frac{4}{3}$",
      "$x = \\frac{5}{3}$",
      "$x = \\frac{3}{4}$",
      "$x = \\frac{4}{3}$"
    ],
    "correctAnswer": 3,
    "explanation": "Chuyển vế ta được $\\frac{3}{2}$ $x = \\frac{7}{4} + \\frac{1}{4} = 2 \\Rightarrow x = \\frac{4}{3}$.",
    "pedagogicalNote": "Chuyển hạng tử tự do sang vế phải (nhớ đổi dấu) trước rồi chia cho hệ số của $x$."
  },
  {
    "id": "c1-th-b4-10",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-4",
    "lessonTitle": "Bài 4: Thứ tự thực hiện các phép tính. Quy tắc chuyển vế",
    "difficulty": "Thông hiểu",
    "content": "Tìm $x$ biết $\\frac{5}{4}$ $x + \\frac{1}{2} = -\\frac{3}{4}$:",
    "options": [
      "$x = -1$",
      "$x = 1$",
      "$x = 0$",
      "$x = -2$"
    ],
    "correctAnswer": 0,
    "explanation": "Chuyển vế ta được $\\frac{5}{4}$ $x = -\\frac{3}{4} - \\frac{1}{2} = -\\frac{5}{4} \\Rightarrow x = -1$.",
    "pedagogicalNote": "Chuyển hạng tử tự do sang vế phải (nhớ đổi dấu) trước rồi chia cho hệ số của $x$."
  },
  {
    "id": "c1-th-b4-11",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-4",
    "lessonTitle": "Bài 4: Thứ tự thực hiện các phép tính. Quy tắc chuyển vế",
    "difficulty": "Thông hiểu",
    "content": "Tìm $x$ biết $\\frac{2}{3}$ $x + \\frac{5}{6} = -\\frac{1}{2}$:",
    "options": [
      "$x = 2$",
      "$x = -2$",
      "$x = -1$",
      "$x = -\\frac{1}{2}$"
    ],
    "correctAnswer": 1,
    "explanation": "Chuyển vế ta được $\\frac{2}{3}$ $x = -\\frac{1}{2} - \\frac{5}{6} = -\\frac{4}{3} \\Rightarrow x = -2$.",
    "pedagogicalNote": "Chuyển hạng tử tự do sang vế phải (nhớ đổi dấu) trước rồi chia cho hệ số của $x$."
  },
  {
    "id": "c1-th-b4-12",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-4",
    "lessonTitle": "Bài 4: Thứ tự thực hiện các phép tính. Quy tắc chuyển vế",
    "difficulty": "Thông hiểu",
    "content": "Tìm $x$ biết $\\frac{1}{3}$ $x - \\frac{1}{4} = \\frac{1}{12}$:",
    "options": [
      "$x = -1$",
      "$x = 2$",
      "$x = 1$",
      "$x = 3$"
    ],
    "correctAnswer": 2,
    "explanation": "Chuyển vế ta được $\\frac{1}{3}$ $x = \\frac{1}{12} + \\frac{1}{4} = \\frac{1}{3} \\Rightarrow x = 1$.",
    "pedagogicalNote": "Chuyển hạng tử tự do sang vế phải (nhớ đổi dấu) trước rồi chia cho hệ số của $x$."
  },
  {
    "id": "c1-th-b4-13",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-4",
    "lessonTitle": "Bài 4: Thứ tự thực hiện các phép tính. Quy tắc chuyển vế",
    "difficulty": "Thông hiểu",
    "content": "Tìm $x$ biết $\\frac{4}{5}$ $x + \\frac{2}{5} = -\\frac{2}{5}$:",
    "options": [
      "$x = 1$",
      "$x = 0$",
      "$x = -2$",
      "$x = -1$"
    ],
    "correctAnswer": 3,
    "explanation": "Chuyển vế ta được $\\frac{4}{5}$ $x = -\\frac{2}{5} - \\frac{2}{5} = -\\frac{4}{5} \\Rightarrow x = -1$.",
    "pedagogicalNote": "Chuyển hạng tử tự do sang vế phải (nhớ đổi dấu) trước rồi chia cho hệ số của $x$."
  },
  {
    "id": "c1-th-b4-14",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-4",
    "lessonTitle": "Bài 4: Thứ tự thực hiện các phép tính. Quy tắc chuyển vế",
    "difficulty": "Thông hiểu",
    "content": "Tìm $x$ biết $\\frac{3}{8}$ $x - \\frac{1}{4} = \\frac{1}{2}$:",
    "options": [
      "$x = 2$",
      "$x = -2$",
      "$x = 3$",
      "$x = \\frac{1}{2}$"
    ],
    "correctAnswer": 0,
    "explanation": "Chuyển vế ta được $\\frac{3}{8}$ $x = \\frac{1}{2} + \\frac{1}{4} = \\frac{3}{4} \\Rightarrow x = 2$.",
    "pedagogicalNote": "Chuyển hạng tử tự do sang vế phải (nhớ đổi dấu) trước rồi chia cho hệ số của $x$."
  },
  {
    "id": "c1-th-b4-15",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-4",
    "lessonTitle": "Bài 4: Thứ tự thực hiện các phép tính. Quy tắc chuyển vế",
    "difficulty": "Thông hiểu",
    "content": "Tìm $x$ biết $\\frac{5}{3}$ $x + \\frac{1}{6} = -\\frac{3}{2}$:",
    "options": [
      "$x = 1$",
      "$x = -1$",
      "$x = 0$",
      "$x = -2$"
    ],
    "correctAnswer": 1,
    "explanation": "Chuyển vế ta được $\\frac{5}{3}$ $x = -\\frac{3}{2} - \\frac{1}{6} = -\\frac{5}{3} \\Rightarrow x = -1$.",
    "pedagogicalNote": "Chuyển hạng tử tự do sang vế phải (nhớ đổi dấu) trước rồi chia cho hệ số của $x$."
  },
  {
    "id": "c1-vd-01",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-4",
    "lessonTitle": "Bài 4: Thứ tự thực hiện các phép tính. Quy tắc chuyển vế",
    "difficulty": "Vận dụng",
    "content": "Tính giá trị biểu thức hợp lí nhất: $A = \\frac{3}{7} \\cdot \\left(-\\frac{2}{5}\\right) + \\frac{3}{7} \\cdot \\left(-\\frac{3}{5}\\right)$",
    "options": [
      "$\\frac{3}{7}$",
      "$-1$",
      "$-\\frac{3}{7}$",
      "$-\\frac{6}{35}$"
    ],
    "correctAnswer": 2,
    "explanation": "Đặt $\\frac{3}{7}$ làm thừa số chung: $A = \\frac{3}{7} \\cdot \\left(-\\frac{2}{5} - \\frac{3}{5}\\right) = \\frac{3}{7} \\cdot (-1) = -\\frac{3}{7}$.",
    "pedagogicalNote": "Thầy Thái lưu ý: Vận dụng tính chất phân phối $a \\cdot b + a \\cdot c = a \\cdot (b + c)$ giúp tính nhanh."
  },
  {
    "id": "c1-vd-b4-2",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-4",
    "lessonTitle": "Bài 4: Thứ tự thực hiện các phép tính. Quy tắc chuyển vế",
    "difficulty": "Vận dụng",
    "content": "Tính giá trị biểu thức $M = \\left(\\frac{1}{2} - \\frac{1}{3}\\right) \\cdot 6^2 + \\left(-\\frac{1}{2}\\right)^3 : \\frac{1}{8}$:",
    "options": [
      "$5$",
      "$7$",
      "$6$",
      "$4$"
    ],
    "correctAnswer": 0,
    "explanation": "$M = \\frac{1}{6} \\cdot 36 + \\left(-\\frac{1}{8}\\right) \\cdot 8 = 6 + (-1) = 5$.",
    "pedagogicalNote": "Thực hiện đúng thứ tự phép tính, đặt nhân tử chung hoặc chuyển vế cẩn thận."
  },
  {
    "id": "c1-vd-b4-3",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-4",
    "lessonTitle": "Bài 4: Thứ tự thực hiện các phép tính. Quy tắc chuyển vế",
    "difficulty": "Vận dụng",
    "content": "Tính giá trị biểu thức $N = \\frac{3}{4} - \\left[\\frac{5}{6} - \\left(\\frac{1}{3} - \\frac{1}{2}\\right)^2\\right]$:",
    "options": [
      "$\\frac{1}{18}$",
      "$-\\frac{1}{18}$",
      "$-\\frac{1}{9}$",
      "$-\\frac{5}{36}$"
    ],
    "correctAnswer": 1,
    "explanation": "Tính trong ngoặc tròn: $\\left(-\\frac{1}{6}\\right)^2 = \\frac{1}{36}$. Ngoặc vuông: $\\frac{5}{6} - \\frac{1}{36} = \\frac{29}{36}$. Suy ra $N = \\frac{3}{4} - \\frac{29}{36} = \\frac{27 - 29}{36} = -\\frac{1}{18}$.",
    "pedagogicalNote": "Thực hiện đúng thứ tự phép tính, đặt nhân tử chung hoặc chuyển vế cẩn thận."
  },
  {
    "id": "c1-vd-b4-4",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-4",
    "lessonTitle": "Bài 4: Thứ tự thực hiện các phép tính. Quy tắc chuyển vế",
    "difficulty": "Vận dụng",
    "content": "Biết một chiếc cân thăng bằng: đĩa trái đặt một quả bưởi và quả cân $5{,}1\\text{ kg}$; đĩa phải đặt quả cân $7\\text{ kg}$. Khối lượng quả bưởi là:",
    "options": [
      "$2{,}1\\text{ kg}$",
      "$1{,}8\\text{ kg}$",
      "$1{,}9\\text{ kg}$",
      "$12{,}1\\text{ kg}$"
    ],
    "correctAnswer": 2,
    "explanation": "Gọi khối lượng quả bưởi là $x\\text{ (kg)}$. Ta có $x + 5{,}1 = 7 \\Rightarrow x = 7 - 5{,}1 = 1{,}9\\text{ kg}$.",
    "pedagogicalNote": "Thực hiện đúng thứ tự phép tính, đặt nhân tử chung hoặc chuyển vế cẩn thận."
  },
  {
    "id": "c1-vd-b4-5",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-4",
    "lessonTitle": "Bài 4: Thứ tự thực hiện các phép tính. Quy tắc chuyển vế",
    "difficulty": "Vận dụng",
    "content": "Để làm một mẻ bánh, cần $2\\frac{3}{4}$ cốc bột mì. Bạn Lan hiện có $1\\frac{1}{2}$ cốc bột mì. Bạn Lan cần mua thêm bao nhiêu cốc bột mì nữa?",
    "options": [
      "$1\\frac{1}{2}$ cốc",
      "$\\frac{3}{4}$ cốc",
      "$1\\frac{3}{4}$ cốc",
      "$1\\frac{1}{4}$ cốc"
    ],
    "correctAnswer": 3,
    "explanation": "Số cốc bột cần thêm là $2\\frac{3}{4} - 1\\frac{1}{2} = \\frac{11}{4} - \\frac{6}{4} = \\frac{5}{4} = 1\\frac{1}{4}$ cốc.",
    "pedagogicalNote": "Thực hiện đúng thứ tự phép tính, đặt nhân tử chung hoặc chuyển vế cẩn thận."
  },
  {
    "id": "c1-vd-b4-6",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-4",
    "lessonTitle": "Bài 4: Thứ tự thực hiện các phép tính. Quy tắc chuyển vế",
    "difficulty": "Vận dụng",
    "content": "Tìm $x$ biết $\\left(x - \\frac{1}{2}\\right) \\cdot 2^3 = 16$:",
    "options": [
      "$x = 2{,}5$",
      "$x = 1{,}5$",
      "$x = 3$",
      "$x = 0{,}5$"
    ],
    "correctAnswer": 0,
    "explanation": "Chia hai vế cho $2^3 = 8$: $x - \\frac{1}{2} = 16 : 8 = 2 \\Rightarrow x = 2 + 0{,}5 = 2{,}5$.",
    "pedagogicalNote": "Thực hiện đúng thứ tự phép tính, đặt nhân tử chung hoặc chuyển vế cẩn thận."
  },
  {
    "id": "c1-vd-b4-7",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-4",
    "lessonTitle": "Bài 4: Thứ tự thực hiện các phép tính. Quy tắc chuyển vế",
    "difficulty": "Vận dụng",
    "content": "Tìm $x$ biết $\\left(2x - \\frac{1}{3}\\right) \\cdot \\left(\\frac{3}{4} x + \\frac{1}{2}\\right) = 0$:",
    "options": [
      "$x = \\frac{1}{6}$ hoặc $x = \\frac{2}{3}$",
      "$x = \\frac{1}{6}$ hoặc $x = -\\frac{2}{3}$",
      "$x = -\\frac{1}{6}$ hoặc $x = -\\frac{2}{3}$",
      "$x = \\frac{1}{3}$ hoặc $x = -\\frac{1}{2}$"
    ],
    "correctAnswer": 1,
    "explanation": "Tích bằng $0$ khi $2x - \\frac{1}{3} = 0 \\Rightarrow x = \\frac{1}{6}$ hoặc $\\frac{3}{4}x + \\frac{1}{2} = 0 \\Rightarrow x = -\\frac{2}{3}$.",
    "pedagogicalNote": "Thực hiện đúng thứ tự phép tính, đặt nhân tử chung hoặc chuyển vế cẩn thận."
  },
  {
    "id": "c1-vd-b4-8",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-4",
    "lessonTitle": "Bài 4: Thứ tự thực hiện các phép tính. Quy tắc chuyển vế",
    "difficulty": "Vận dụng",
    "content": "Tính tổng $S = \\frac{1}{1 \\cdot 2} + \\frac{1}{2 \\cdot 3} + \\frac{1}{3 \\cdot 4} + \\dots + \\frac{1}{9 \\cdot 10}$:",
    "options": [
      "$\\frac{10}{11}$",
      "$\\frac{8}{9}$",
      "$\\frac{9}{10}$",
      "$1$"
    ],
    "correctAnswer": 2,
    "explanation": "Tách $\\frac{1}{k(k+1)} = \\frac{1}{k} - \\frac{1}{k+1}$, triệt tiêu các số hạng đối nhau còn lại $S = 1 - \\frac{1}{10} = \\frac{9}{10}$.",
    "pedagogicalNote": "Thực hiện đúng thứ tự phép tính, đặt nhân tử chung hoặc chuyển vế cẩn thận."
  },
  {
    "id": "c1-vd-b4-9",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-4",
    "lessonTitle": "Bài 4: Thứ tự thực hiện các phép tính. Quy tắc chuyển vế",
    "difficulty": "Vận dụng",
    "content": "Tính tổng $T = \\frac{1}{2 \\cdot 3} + \\frac{1}{3 \\cdot 4} + \\dots + \\frac{1}{19 \\cdot 20}$:",
    "options": [
      "$\\frac{19}{20}$",
      "$\\frac{11}{20}$",
      "$\\frac{7}{20}$",
      "$\\frac{9}{20}$"
    ],
    "correctAnswer": 3,
    "explanation": "$T = \\frac{1}{2} - \\frac{1}{3} + \\frac{1}{3} - \\frac{1}{4} + \\dots + \\frac{1}{19} - \\frac{1}{20} = \\frac{1}{2} - \\frac{1}{20} = \\frac{9}{20}$.",
    "pedagogicalNote": "Thực hiện đúng thứ tự phép tính, đặt nhân tử chung hoặc chuyển vế cẩn thận."
  },
  {
    "id": "c1-vd-b4-10",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-4",
    "lessonTitle": "Bài 4: Thứ tự thực hiện các phép tính. Quy tắc chuyển vế",
    "difficulty": "Vận dụng",
    "content": "Tìm $x$ biết $\\frac{3}{4} - \\left(x + \\frac{1}{2}\\right) = \\frac{1}{8}$:",
    "options": [
      "$x = \\frac{1}{8}$",
      "$x = \\frac{3}{8}$",
      "$x = -\\frac{1}{8}$",
      "$x = \\frac{5}{8}$"
    ],
    "correctAnswer": 0,
    "explanation": "$x + \\frac{1}{2} = \\frac{3}{4} - \\frac{1}{8} = \\frac{5}{8} \\Rightarrow x = \\frac{5}{8} - \\frac{4}{8} = \\frac{1}{8}$.",
    "pedagogicalNote": "Thực hiện đúng thứ tự phép tính, đặt nhân tử chung hoặc chuyển vế cẩn thận."
  },
  {
    "id": "c1-vd-b4-11",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-4",
    "lessonTitle": "Bài 4: Thứ tự thực hiện các phép tính. Quy tắc chuyển vế",
    "difficulty": "Vận dụng",
    "content": "Tìm $x$ biết $\\frac{2}{3}x - \\frac{1}{2}x = \\frac{5}{12}$:",
    "options": [
      "$x = 1{,}5$",
      "$x = 2{,}5$",
      "$x = 5$",
      "$x = \\frac{5}{6}$"
    ],
    "correctAnswer": 1,
    "explanation": "Thu gọn vế trái: $\\left(\\frac{2}{3} - \\frac{1}{2}\\right)x = \\frac{1}{6}x = \\frac{5}{12} \\Rightarrow x = \\frac{5}{12} \\cdot 6 = \\frac{5}{2} = 2{,}5$.",
    "pedagogicalNote": "Thực hiện đúng thứ tự phép tính, đặt nhân tử chung hoặc chuyển vế cẩn thận."
  },
  {
    "id": "c1-vd-b4-12",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-4",
    "lessonTitle": "Bài 4: Thứ tự thực hiện các phép tính. Quy tắc chuyển vế",
    "difficulty": "Vận dụng",
    "content": "Tính giá trị biểu thức $C = \\left(-\\frac{1}{2}\\right)^2 : \\frac{1}{4} - 2 \\cdot \\left(-\\frac{1}{2}\\right)^3$:",
    "options": [
      "$\\frac{3}{4}$",
      "$\\frac{7}{4}$",
      "$\\frac{5}{4}$",
      "$-\\frac{3}{4}$"
    ],
    "correctAnswer": 2,
    "explanation": "$C = \\frac{1}{4} : \\frac{1}{4} - 2 \\cdot \\left(-\\frac{1}{8}\\right) = 1 + \\frac{1}{4} = \\frac{5}{4}$.",
    "pedagogicalNote": "Thực hiện đúng thứ tự phép tính, đặt nhân tử chung hoặc chuyển vế cẩn thận."
  },
  {
    "id": "c1-vd-b4-13",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-4",
    "lessonTitle": "Bài 4: Thứ tự thực hiện các phép tính. Quy tắc chuyển vế",
    "difficulty": "Vận dụng",
    "content": "Tìm $x$ biết $3\\left(x - \\frac{1}{6}\\right) - 2\\left(x + \\frac{1}{4}\\right) = 1$:",
    "options": [
      "$x = 1$",
      "$x = 0$",
      "$x = \\frac{3}{2}$",
      "$x = 2$"
    ],
    "correctAnswer": 3,
    "explanation": "Phá ngoặc: $3x - \\frac{1}{2} - 2x - \\frac{1}{2} = 1 \\Rightarrow x - 1 = 1 \\Rightarrow x = 2$.",
    "pedagogicalNote": "Thực hiện đúng thứ tự phép tính, đặt nhân tử chung hoặc chuyển vế cẩn thận."
  },
  {
    "id": "c1-vd-b4-14",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-4",
    "lessonTitle": "Bài 4: Thứ tự thực hiện các phép tính. Quy tắc chuyển vế",
    "difficulty": "Vận dụng",
    "content": "Tìm $x$ biết $\\frac{x + 1}{10} + \\frac{x + 1}{11} + \\frac{x + 1}{12} = 0$:",
    "options": [
      "$x = -1$",
      "$x = 0$",
      "$x = 1$",
      "$x = -33$"
    ],
    "correctAnswer": 0,
    "explanation": "Đặt $(x + 1)$ làm nhân tử chung: $(x + 1)\\left(\\frac{1}{10} + \\frac{1}{11} + \\frac{1}{12}\\right) = 0$. Vì tổng trong ngoặc khác $0$ nên $x + 1 = 0 \\Rightarrow x = -1$.",
    "pedagogicalNote": "Thực hiện đúng thứ tự phép tính, đặt nhân tử chung hoặc chuyển vế cẩn thận."
  },
  {
    "id": "c1-vd-b4-15",
    "chapterId": "chuong-1",
    "chapterTitle": "Chương I: Tập hợp các số hữu tỉ",
    "lessonId": "bai-4",
    "lessonTitle": "Bài 4: Thứ tự thực hiện các phép tính. Quy tắc chuyển vế",
    "difficulty": "Vận dụng",
    "content": "Một ô tô đi từ A đến B với vận tốc $50\\text{ km/h}$, lúc về từ B về A đi với vận tốc $40\\text{ km/h}$. Biết tổng thời gian cả đi lẫn về là $4{,}5$ giờ. Độ dài quãng đường AB là:",
    "options": [
      "$90\\text{ km}$",
      "$100\\text{ km}$",
      "$120\\text{ km}$",
      "$110\\text{ km}$"
    ],
    "correctAnswer": 1,
    "explanation": "Gọi quãng đường AB là $x\\text{ (km)}$. Ta có $\\frac{x}{50} + \\frac{x}{40} = 4{,}5 \\Rightarrow \\frac{9x}{200} = \\frac{9}{2} \\Rightarrow x = 100\\text{ km}$.",
    "pedagogicalNote": "Thực hiện đúng thứ tự phép tính, đặt nhân tử chung hoặc chuyển vế cẩn thận."
  }
];
