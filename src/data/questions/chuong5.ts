import { Question } from '../../types';

export const CHUONG_5_QUESTIONS: Question[] = [
  {
    "id": "c5-nb-01",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Nhận biết",
    "content": "Dữ liệu nào sau đây là dữ liệu số (số liệu)?",
    "options": [
      "Tên các môn thể thao yêu thích của học sinh",
      "Chiều cao của các bạn trong lớp (tính bằng cm)",
      "Xếp loại học lực (Tốt, Khá, Đạt, Chưa đạt)",
      "Nơi sinh của các thành viên trong tổ"
    ],
    "correctAnswer": 1,
    "explanation": "Dữ liệu số (số liệu) là dữ liệu nhận giá trị là các số đo hoặc số đếm có ý nghĩa định lượng, chẳng hạn như chiều cao (cm), cân nặng, điểm số.",
    "pedagogicalNote": "Tên môn thể thao, nơi sinh, xếp loại học lực là dữ liệu không phải là số."
  },
  {
    "id": "c5-nb-02",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Nhận biết",
    "content": "Biểu đồ hình quạt tròn thường được dùng để:",
    "options": [
      "Biểu diễn sự thay đổi liên tục của một đại lượng theo thời gian",
      "Sắp xếp thứ tự bảng chữ cái tên học sinh",
      "So sánh các phần so với toàn thể (tỉ lệ phần trăm %)",
      "Đo trực tiếp chiều dài các đoạn thẳng trong tam giác"
    ],
    "correctAnswer": 2,
    "explanation": "Biểu đồ hình quạt tròn dùng để biểu thị tỉ lệ phần trăm của từng thành phần so với toàn thể (tổng toàn phần là $100\\%$).",
    "pedagogicalNote": "Để biểu diễn xu hướng thay đổi theo thời gian, ta dùng biểu đồ đoạn thẳng."
  },
  {
    "id": "c5-nb-03",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Nhận biết",
    "content": "Biểu đồ đoạn thẳng thích hợp nhất để biểu diễn dữ liệu nào sau đây?",
    "options": [
      "Tỉ lệ phần trăm xếp loại học lực của khối 7",
      "Cơ cấu chi tiêu trong một tháng của gia đình theo phần trăm",
      "Danh sách các quốc gia tham dự đại hội thể thao",
      "Nhiệt độ trung bình các tháng trong năm tại Hà Nội"
    ],
    "correctAnswer": 3,
    "explanation": "Nhiệt độ thay đổi theo thời gian (các tháng), biểu đồ đoạn thẳng giúp quan sát rõ xu hướng tăng hoặc giảm qua từng mốc thời gian.",
    "pedagogicalNote": "Biểu đồ đoạn thẳng có trục ngang biểu diễn thời gian và trục đứng biểu diễn đại lượng theo dõi."
  },
  {
    "id": "c5-th-01",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Thông hiểu",
    "content": "Trong biểu đồ hình quạt tròn, một hình quạt biểu diễn tỉ lệ $25\\%$ thì góc ở tâm của hình quạt đó có số đo là:",
    "options": [
      "$90^\\circ$",
      "$45^\\circ$",
      "$180^\\circ$",
      "$25^\\circ$"
    ],
    "correctAnswer": 0,
    "explanation": "Cả hình tròn tương ứng với $100\\%$ và góc ở tâm là $360^\\circ$. Tỉ lệ $25\\%$ ứng với góc: $360^\\circ \\cdot 25\\% = 360^\\circ \\cdot \\frac{1}{4} = 90^\\circ$.",
    "pedagogicalNote": "Công thức: Số đo góc ở tâm $= 3{,}6^\\circ \\cdot p$ với $p\\%$ là tỉ lệ phần trăm của hình quạt."
  },
  {
    "id": "c5-th-02",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Thông hiểu",
    "content": "Một bạn học sinh ghi lại số ngày trong các tháng năm $2024$ như sau: Tháng $1$ có $31$ ngày; Tháng $2$ có $32$ ngày; Tháng $3$ có $31$ ngày. Dữ liệu nào là KHÔNG hợp lí?",
    "options": [
      "Tháng $1$ có $31$ ngày",
      "Tháng $2$ có $32$ ngày",
      "Tháng $3$ có $31$ ngày",
      "Cả ba dữ liệu đều hợp lí"
    ],
    "correctAnswer": 1,
    "explanation": "Tháng $2$ chỉ có $28$ ngày (năm thường) hoặc $29$ ngày (năm nhuận). Dữ liệu tháng $2$ có $32$ ngày là không hợp lí.",
    "pedagogicalNote": "Cần kiểm tra tính hợp lí của dữ liệu dựa vào quy luật tự nhiên và kiến thức thực tế."
  },
  {
    "id": "c5-vd-01",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Vận dụng",
    "content": "Một lớp học có $40$ học sinh. Biểu đồ hình quạt tròn biểu diễn kết quả học tập cho thấy có $45\\%$ học sinh xếp loại Tốt, $35\\%$ xếp loại Khá, còn lại là loại Đạt. Số học sinh xếp loại Đạt của lớp là:",
    "options": [
      "$10$ học sinh",
      "$12$ học sinh",
      "$8$ học sinh",
      "$6$ học sinh"
    ],
    "correctAnswer": 2,
    "explanation": "Tỉ lệ học sinh loại Đạt là $100\\% - (45\\% + 35\\%) = 20\\%$. Số học sinh loại Đạt là $40 \\cdot 20\\% = 8$ học sinh.",
    "pedagogicalNote": "Tính tỉ lệ phần trăm còn lại trước khi nhân với tổng số học sinh."
  },
  {
    "id": "c5-vd-02",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Vận dụng",
    "content": "Doanh thu một cửa hàng trong $4$ tháng đầu năm lần lượt là: Tháng $1$: $50$ triệu đồng; Tháng $2$: $60$ triệu đồng; Tháng $3$: $55$ triệu đồng; Tháng $4$: $75$ triệu đồng. Tỉ lệ tăng trưởng doanh thu từ Tháng $3$ đến Tháng $4$ (làm tròn đến hàng phần mười) là:",
    "options": [
      "Tăng $20\\%$",
      "Tăng khoảng $26{,}7\\%$",
      "Tăng khoảng $25{,}0\\%$",
      "Tăng khoảng $36{,}4\\%$"
    ],
    "correctAnswer": 3,
    "explanation": "Số tiền tăng từ Tháng $3$ sang Tháng $4$ là $75 - 55 = 20$ triệu đồng. Tỉ lệ tăng trưởng tính theo Tháng $3$ là $\\frac{20}{55} \\cdot 100\\% \\approx 36{,}36\\% \\approx 36{,}4\\%$.",
    "pedagogicalNote": "Tỉ lệ tăng trưởng tính trên giá trị tại mốc xuất phát liền trước (ở đây là $55$ triệu đồng)."
  },
  {
    "id": "c5-nb-001",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Nhận biết",
    "content": "Theo SGK Toán 7, dữ liệu được phân làm hai nhóm lớn là:",
    "options": [
      "Dữ liệu là số (số liệu) và dữ liệu không là số",
      "Dữ liệu đúng và dữ liệu sai",
      "Dữ liệu lớn và dữ liệu nhỏ",
      "Dữ liệu âm và dữ liệu dương"
    ],
    "correctAnswer": 0,
    "explanation": "Dữ liệu thu thập được chia thành dữ liệu là số (số liệu) và dữ liệu không là số.",
    "pedagogicalNote": "Phân biệt rõ dữ liệu là số (số liệu) với dữ liệu không là số (sắp thứ tự được / không sắp thứ tự được)."
  },
  {
    "id": "c5-nb-002",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Nhận biết",
    "content": "Dữ liệu không là số được chia nhỏ thành hai loại nào?",
    "options": [
      "Chẵn và lẻ",
      "Hữu hạn và vô hạn",
      "Có thể sắp thứ tự và không thể sắp thứ tự",
      "Âm và dương"
    ],
    "correctAnswer": 2,
    "explanation": "Ví dụ loại có thể sắp thứ tự là mức độ hài lòng (Tốt, Khá, Trung bình); loại không thể sắp thứ tự là tên màu sắc, tên tỉnh thành.",
    "pedagogicalNote": "Phân biệt rõ dữ liệu là số (số liệu) với dữ liệu không là số (sắp thứ tự được / không sắp thứ tự được)."
  },
  {
    "id": "c5-nb-003",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Nhận biết",
    "content": "Dữ liệu nào sau đây là dữ liệu KHÔNG phải là số nhưng có thể sắp thứ tự?",
    "options": [
      "Mức độ đánh giá: Rất hài lòng, Hài lòng, Bình thường, Không hài lòng",
      "Tên các loại hoa: Hồng, Cúc, Mai, Đào",
      "Nơi sinh: Hà Nội, Huế, Cần Thơ",
      "Số lượng quyển sách đọc trong tháng: $2; 5; 3; 7$"
    ],
    "correctAnswer": 0,
    "explanation": "Các mức đánh giá không phải là số nhưng sắp xếp được thứ tự từ tích cực nhất đến kém nhất.",
    "pedagogicalNote": "Phân biệt rõ dữ liệu là số (số liệu) với dữ liệu không là số (sắp thứ tự được / không sắp thứ tự được)."
  },
  {
    "id": "c5-nb-004",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Nhận biết",
    "content": "Dữ liệu nào sau đây là dữ liệu KHÔNG phải là số và KHÔNG thể sắp thứ tự?",
    "options": [
      "Cân nặng của các bạn trong tổ (kg)",
      "Xếp loại rèn luyện: Tốt, Khá, Đạt, Chưa đạt",
      "Các môn nghệ thuật yêu thích: Âm nhạc, Hội họa, Múa, Kịch",
      "Điểm kiểm tra Toán: $7; 8; 9; 10$"
    ],
    "correctAnswer": 2,
    "explanation": "Tên các môn nghệ thuật là dữ liệu định tính không có thứ tự hơn kém tự nhiên.",
    "pedagogicalNote": "Phân biệt rõ dữ liệu là số (số liệu) với dữ liệu không là số (sắp thứ tự được / không sắp thứ tự được)."
  },
  {
    "id": "c5-nb-005",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Nhận biết",
    "content": "An ghi lại số hiệu các tuyến xe buýt đi qua cổng trường: $01; 02; 15; 28$. Dãy dữ liệu này thuộc loại nào?",
    "options": [
      "Dữ liệu không là số (dù được viết bằng các chữ số)",
      "Dữ liệu là số (số liệu)",
      "Dữ liệu đo độ dài",
      "Dữ liệu tỉ lệ phần trăm"
    ],
    "correctAnswer": 0,
    "explanation": "Số hiệu tuyến xe buýt chỉ dùng làm tên gọi/mã phân biệt, không mang ý nghĩa độ lớn số lượng để cộng trừ hay so sánh hơn kém.",
    "pedagogicalNote": "Phân biệt rõ dữ liệu là số (số liệu) với dữ liệu không là số (sắp thứ tự được / không sắp thứ tự được)."
  },
  {
    "id": "c5-nb-006",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Nhận biết",
    "content": "Trong các cách thu thập dữ liệu sau, cách nào thường dùng để tìm hiểu ý kiến của nhiều người về một vấn đề?",
    "options": [
      "Đo nhiệt độ bằng nhiệt kế",
      "Cân bằng cân đồng hồ",
      "Lập bảng hỏi (phiếu khảo sát) hoặc phỏng vấn",
      "Đo chiều dài bằng thước cuộn"
    ],
    "correctAnswer": 2,
    "explanation": "Phỏng vấn hoặc phát phiếu khảo sát giúp thu thập ý kiến, sở thích, đánh giá của nhiều người.",
    "pedagogicalNote": "Phân biệt rõ dữ liệu là số (số liệu) với dữ liệu không là số (sắp thứ tự được / không sắp thứ tự được)."
  },
  {
    "id": "c5-nb-007",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Nhận biết",
    "content": "Để thu thập dữ liệu về nhiệt độ ngoài trời tại sân trường lúc $7$ giờ sáng mỗi ngày trong một tuần, phương pháp phù hợp nhất là:",
    "options": [
      "Quan sát và đo đạc trực tiếp bằng nhiệt kế rồi ghi chép",
      "Phát phiếu hỏi bạn cùng lớp đoán nhiệt độ",
      "Tìm công thức hình học",
      "Lập biểu đồ quạt tròn trước khi đo"
    ],
    "correctAnswer": 0,
    "explanation": "Nhiệt độ là đại lượng vật lí nên phương pháp phù hợp nhất là đo trực tiếp bằng nhiệt kế và ghi chép.",
    "pedagogicalNote": "Phân biệt rõ dữ liệu là số (số liệu) với dữ liệu không là số (sắp thứ tự được / không sắp thứ tự được)."
  },
  {
    "id": "c5-nb-008",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Nhận biết",
    "content": "Để đảm bảo kết quả khảo sát toàn bộ học sinh khối 7 phản ánh đúng thực tế, mẫu được chọn phải có tính chất gì?",
    "options": [
      "Chỉ chọn học sinh lớp có điểm cao nhất",
      "Chỉ hỏi một nhóm bạn thân",
      "Tính đại diện cho toàn bộ khối 7",
      "Tự bịa thêm số liệu cho đẹp"
    ],
    "correctAnswer": 2,
    "explanation": "Mẫu khảo sát cần mang tính đại diện, tránh chọn thiên lệch về một nhóm đối tượng đặc thù.",
    "pedagogicalNote": "Phân biệt rõ dữ liệu là số (số liệu) với dữ liệu không là số (sắp thứ tự được / không sắp thứ tự được)."
  },
  {
    "id": "c5-nb-009",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Nhận biết",
    "content": "Dữ liệu nào sau đây là số liệu (dữ liệu là số)?",
    "options": [
      "Số buổi đi học đúng giờ của các tổ trong tuần",
      "Tên các câu lạc bộ trong trường",
      "Màu sắc đồng phục các khối lớp",
      "Cảm nhận về bài học (Rất thích, Thích, Bình thường)"
    ],
    "correctAnswer": 0,
    "explanation": "Số buổi đi học đúng giờ nhận giá trị là các con số đếm cụ thể nên là số liệu.",
    "pedagogicalNote": "Phân biệt rõ dữ liệu là số (số liệu) với dữ liệu không là số (sắp thứ tự được / không sắp thứ tự được)."
  },
  {
    "id": "c5-nb-010",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Nhận biết",
    "content": "Dữ liệu nào sau đây KHÔNG phải là số liệu?",
    "options": [
      "Diện tích đất trồng lúa của các tỉnh (ha)",
      "Sản lượng thóc thu hoạch (tấn)",
      "Tên các tỉnh, thành phố trực thuộc trung ương của Việt Nam",
      "Số học sinh giỏi của mỗi lớp"
    ],
    "correctAnswer": 2,
    "explanation": "Tên các tỉnh, thành phố là dữ liệu dạng chữ, không phải số liệu.",
    "pedagogicalNote": "Phân biệt rõ dữ liệu là số (số liệu) với dữ liệu không là số (sắp thứ tự được / không sắp thứ tự được)."
  },
  {
    "id": "c5-nb-011",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Nhận biết",
    "content": "Khi thu thập dữ liệu về chiều cao (cm) của $10$ học sinh, kết quả nào sau đây là KHÔNG hợp lí?",
    "options": [
      "$1550\\text{ cm}$",
      "$152\\text{ cm}$",
      "$148\\text{ cm}$",
      "$160\\text{ cm}$"
    ],
    "correctAnswer": 0,
    "explanation": "Chiều cao học sinh lớp 7 khoảng $130\\text{ cm}$ đến $175\\text{ cm}$; số $1550\\text{ cm}$ ($15{,}5\\text{ m}$) là phi lí (có thể do ghi nhầm đơn vị mm).",
    "pedagogicalNote": "Phân biệt rõ dữ liệu là số (số liệu) với dữ liệu không là số (sắp thứ tự được / không sắp thứ tự được)."
  },
  {
    "id": "c5-nb-012",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Nhận biết",
    "content": "Để biết cân nặng trung bình của các bạn trong lớp 7A, dữ liệu thu thập được thuộc loại:",
    "options": [
      "Dữ liệu không là số, có thể sắp thứ tự",
      "Dữ liệu không là số, không thể sắp thứ tự",
      "Dữ liệu là số (số liệu)",
      "Dữ liệu danh mục tên gọi"
    ],
    "correctAnswer": 2,
    "explanation": "Cân nặng đo bằng kilôgam là đại lượng định lượng (số liệu).",
    "pedagogicalNote": "Phân biệt rõ dữ liệu là số (số liệu) với dữ liệu không là số (sắp thứ tự được / không sắp thứ tự được)."
  },
  {
    "id": "c5-nb-013",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Nhận biết",
    "content": "Phát biểu nào sau đây ĐÚNG về mã số định danh cá nhân (số căn cước công dân) hoặc số báo danh?",
    "options": [
      "Tuy viết bằng chữ số nhưng đây không phải số liệu toán học",
      "Là số liệu dùng để tính trung bình cộng",
      "Có thể cộng các số báo danh để ra tổng điểm",
      "Luôn biểu diễn bằng biểu đồ quạt tròn"
    ],
    "correctAnswer": 0,
    "explanation": "Mã số, số báo danh, số điện thoại chỉ là kí hiệu nhận diện, thuộc nhóm dữ liệu không phải số liệu.",
    "pedagogicalNote": "Phân biệt rõ dữ liệu là số (số liệu) với dữ liệu không là số (sắp thứ tự được / không sắp thứ tự được)."
  },
  {
    "id": "c5-nb-014",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Nhận biết",
    "content": "Trong một cuộc khảo sát về thời gian tự học mỗi tối (đơn vị: giờ) của học sinh lớp 7, dữ liệu nào bị xem là vô lí?",
    "options": [
      "$1{,}5$ giờ",
      "$2$ giờ",
      "$30$ giờ mỗi tối",
      "$0{,}5$ giờ"
    ],
    "correctAnswer": 2,
    "explanation": "Một ngày chỉ có $24$ giờ nên thời gian tự học $30$ giờ mỗi tối là không thể xảy ra.",
    "pedagogicalNote": "Phân biệt rõ dữ liệu là số (số liệu) với dữ liệu không là số (sắp thứ tự được / không sắp thứ tự được)."
  },
  {
    "id": "c5-nb-015",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Nhận biết",
    "content": "Trong các dữ liệu sau về kết quả thi chạy $100\\text{ m}$ (đơn vị: giây) của học sinh lớp 7, giá trị nào bất hợp lí?",
    "options": [
      "$-14{,}5$ giây",
      "$14{,}5$ giây",
      "$15{,}2$ giây",
      "$16{,}0$ giây"
    ],
    "correctAnswer": 0,
    "explanation": "Thời gian chạy không thể nhận giá trị âm ($-14{,}5$ giây).",
    "pedagogicalNote": "Phân biệt rõ dữ liệu là số (số liệu) với dữ liệu không là số (sắp thứ tự được / không sắp thứ tự được)."
  },
  {
    "id": "c5-nb-016",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Nhận biết",
    "content": "Muốn điều tra tỉ lệ học sinh toàn trường thích chơi bóng đá, cách chọn mẫu nào sau đây đảm bảo tính đại diện tốt nhất?",
    "options": [
      "Chỉ hỏi các bạn đang đá bóng trên sân trường",
      "Chỉ hỏi học sinh nữ của một lớp 7A",
      "Chọn ngẫu nhiên một số học sinh ở tất cả các lớp trong trường để hỏi",
      "Chỉ hỏi các thành viên câu lạc bộ bóng đá"
    ],
    "correctAnswer": 2,
    "explanation": "Nếu chỉ hỏi ở sân bóng hoặc CLB bóng đá thì mẫu bị thiên lệch (gần như 100% trả lời thích).",
    "pedagogicalNote": "Phân biệt rõ dữ liệu là số (số liệu) với dữ liệu không là số (sắp thứ tự được / không sắp thứ tự được)."
  },
  {
    "id": "c5-nb-017",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Nhận biết",
    "content": "Cỡ giày của một nhóm học sinh ghi lại gồm: $36, 37, 38, 39, 40$. Nếu xét theo tính chất kích thước từ nhỏ đến lớn, hoặc tên cỡ áo $S, M, L, XL$, nhóm dữ liệu $S, M, L, XL$ thuộc loại:",
    "options": [
      "Dữ liệu không là số, có thể sắp thứ tự",
      "Dữ liệu không là số, không thể sắp thứ tự",
      "Số thập phân vô hạn tuần hoàn",
      "Số vô tỉ"
    ],
    "correctAnswer": 0,
    "explanation": "Cỡ áo $S, M, L, XL$ không phải là số nhưng có thứ tự tăng dần rõ ràng ($S < M < L < XL$).",
    "pedagogicalNote": "Phân biệt rõ dữ liệu là số (số liệu) với dữ liệu không là số (sắp thứ tự được / không sắp thứ tự được)."
  },
  {
    "id": "c5-nb-018",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Nhận biết",
    "content": "Số liệu thống kê về dân số Việt Nam qua các năm trên cổng thông tin Tổng cục Thống kê thường được thu thập bằng hình thức nào?",
    "options": [
      "Tự đo bằng thước dây",
      "Phỏng vấn $5$ bạn cùng bàn",
      "Khai thác từ nguồn dữ liệu sẵn có (tài liệu thống kê chính thức)",
      "Ước lượng ngẫu nhiên"
    ],
    "correctAnswer": 2,
    "explanation": "Đây là hình thức thu thập dữ liệu từ nguồn có sẵn uy tín (sách, báo, cổng thông tin điện tử chính thức).",
    "pedagogicalNote": "Phân biệt rõ dữ liệu là số (số liệu) với dữ liệu không là số (sắp thứ tự được / không sắp thứ tự được)."
  },
  {
    "id": "c5-nb-019",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Nhận biết",
    "content": "Dữ liệu \"Xếp loại thi đua: Xuất sắc, Tốt, Khá, Trung bình\" thuộc loại:",
    "options": [
      "Dữ liệu không là số, có thể sắp thứ tự",
      "Dữ liệu là số",
      "Dữ liệu không là số, không thể sắp thứ tự",
      "Số liệu liên tục"
    ],
    "correctAnswer": 0,
    "explanation": "Các mức xếp loại có thứ tự cao thấp rõ ràng nhưng không viết dưới dạng số đo.",
    "pedagogicalNote": "Phân biệt rõ dữ liệu là số (số liệu) với dữ liệu không là số (sắp thứ tự được / không sắp thứ tự được)."
  },
  {
    "id": "c5-nb-020",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Nhận biết",
    "content": "Dữ liệu \"Các loài động vật nuôi trong nhà: Chó, Mèo, Chim, Cá\" thuộc loại:",
    "options": [
      "Dữ liệu là số",
      "Dữ liệu không là số, có thể sắp thứ tự",
      "Dữ liệu không là số, không thể sắp thứ tự",
      "Số liệu thống kê liên tục"
    ],
    "correctAnswer": 2,
    "explanation": "Tên các loài vật nuôi không phải là số và không có quy chuẩn sắp thứ tự hơn kém.",
    "pedagogicalNote": "Phân biệt rõ dữ liệu là số (số liệu) với dữ liệu không là số (sắp thứ tự được / không sắp thứ tự được)."
  },
  {
    "id": "c5-nb-021",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Nhận biết",
    "content": "Khi kiểm tra bảng số liệu tỉ lệ phần trăm các loại phương tiện đến trường của học sinh lớp 7B (mỗi em chỉ chọn một loại), tổng các tỉ lệ phần trăm hợp lí phải bằng:",
    "options": [
      "$100\\%$",
      "$50\\%$",
      "$360\\%$",
      "$120\\%$"
    ],
    "correctAnswer": 0,
    "explanation": "Tổng tất cả các phần trong một tổng thể duy nhất phải đúng bằng $100\\%$.",
    "pedagogicalNote": "Phân biệt rõ dữ liệu là số (số liệu) với dữ liệu không là số (sắp thứ tự được / không sắp thứ tự được)."
  },
  {
    "id": "c5-nb-022",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Nhận biết",
    "content": "Nếu bảng thống kê sĩ số các lớp khối 7 ghi: 7A có $42$ học sinh, 7B có $40$ học sinh, 7C có $38{,}5$ học sinh, 7D có $41$ học sinh. Số liệu nào không hợp lí?",
    "options": [
      "7A có $42$ học sinh",
      "7B có $40$ học sinh",
      "7C có $38{,}5$ học sinh",
      "7D có $41$ học sinh"
    ],
    "correctAnswer": 2,
    "explanation": "Số học sinh phải là số tự nhiên (nguyên dương), không thể có $38{,}5$ học sinh.",
    "pedagogicalNote": "Phân biệt rõ dữ liệu là số (số liệu) với dữ liệu không là số (sắp thứ tự được / không sắp thứ tự được)."
  },
  {
    "id": "c5-nb-023",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Nhận biết",
    "content": "Việc phân loại dữ liệu giúp ích gì trong thống kê?",
    "options": [
      "Giúp lựa chọn phương pháp biểu diễn và xử lí dữ liệu phù hợp",
      "Làm thay đổi kết quả khảo sát ban đầu",
      "Biến dữ liệu chữ thành phép cộng trừ",
      "Loại bỏ hoàn toàn dữ liệu đúng"
    ],
    "correctAnswer": 0,
    "explanation": "Mỗi loại dữ liệu (số liệu, định tính có thứ tự/không thứ tự) có cách lập bảng và vẽ biểu đồ tương ứng phù hợp.",
    "pedagogicalNote": "Phân biệt rõ dữ liệu là số (số liệu) với dữ liệu không là số (sắp thứ tự được / không sắp thứ tự được)."
  },
  {
    "id": "c5-nb-024",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Nhận biết",
    "content": "Trong bảng danh sách học sinh, cột \"Số thứ tự: $1, 2, 3, \\dots, 40$\" có ý nghĩa là số đếm vị trí trong danh sách chứ không dùng để tính trung bình chiều cao. Khi hỏi về đặc điểm nào sau đây thì nhận được dữ liệu là số liệu đo đạc?",
    "options": [
      "Quê quán của từng học sinh",
      "Giới tính (Nam/Nữ) của từng học sinh",
      "Điểm trung bình môn Toán học kì I của từng học sinh",
      "Màu áo yêu thích của từng học sinh"
    ],
    "correctAnswer": 2,
    "explanation": "Điểm trung bình là số liệu thực sự phản ánh kết quả học tập, có thể tính trung bình và so sánh định lượng.",
    "pedagogicalNote": "Phân biệt rõ dữ liệu là số (số liệu) với dữ liệu không là số (sắp thứ tự được / không sắp thứ tự được)."
  },
  {
    "id": "c5-nb-025",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Nhận biết",
    "content": "Khẳng định nào sau đây SAI khi nói về thu thập dữ liệu?",
    "options": [
      "Mẫu khảo sát càng nhỏ và càng thiên vị thì độ tin cậy càng cao",
      "Cần kiểm tra tính hợp lí của dữ liệu trước khi phân tích",
      "Số điện thoại không phải là số liệu định lượng",
      "Có thể thu thập dữ liệu bằng quan sát, lập bảng hỏi hoặc từ nguồn sẵn có"
    ],
    "correctAnswer": 0,
    "explanation": "Mẫu khảo sát cần đủ lớn và mang tính đại diện, không thiên vị thì mới đảm bảo độ tin cậy.",
    "pedagogicalNote": "Phân biệt rõ dữ liệu là số (số liệu) với dữ liệu không là số (sắp thứ tự được / không sắp thứ tự được)."
  },
  {
    "id": "c5-nb-026",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Nhận biết",
    "content": "Một cửa hàng muốn biết cỡ áo nào bán chạy nhất để nhập hàng. Dữ liệu cần thu thập về cỡ áo ($S, M, L, XL$) là:",
    "options": [
      "Dữ liệu không là số, không thể sắp thứ tự",
      "Số đo nhiệt độ",
      "Dữ liệu không là số, có thể sắp thứ tự",
      "Tỉ lệ góc ở tâm"
    ],
    "correctAnswer": 2,
    "explanation": "Cỡ áo $S, M, L, XL$ là dữ liệu không phải là số và sắp xếp được theo kích cỡ tăng dần.",
    "pedagogicalNote": "Phân biệt rõ dữ liệu là số (số liệu) với dữ liệu không là số (sắp thứ tự được / không sắp thứ tự được)."
  },
  {
    "id": "c5-th-027",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Thông hiểu",
    "content": "Cho $4$ câu hỏi khảo sát sau:\n(1) Bạn nặng bao nhiêu kilôgam?\n(2) Bạn thích môn học nào nhất?\n(3) Mỗi ngày bạn ngủ khoảng mấy giờ?\n(4) Nhà bạn có bao nhiêu người?\nCó bao nhiêu câu hỏi thu được dữ liệu là số (số liệu)?",
    "options": [
      "$3$ câu hỏi ((1), (3), (4))",
      "$1$ câu hỏi",
      "$2$ câu hỏi",
      "$4$ câu hỏi"
    ],
    "correctAnswer": 0,
    "explanation": "Cân nặng (kg), số giờ ngủ và số người trong gia đình đều thu được số liệu; chỉ có câu (2) thu được tên môn học (không phải số).",
    "pedagogicalNote": "Kiểm tra tính hợp lí theo ngữ cảnh thực tế (thang điểm, đơn vị, tổng %, tính tự nhiên) và tính đại diện của mẫu."
  },
  {
    "id": "c5-th-028",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Thông hiểu",
    "content": "Cho các dữ liệu: (a) Năm sinh; (b) Số nhà trên một con phố; (c) Mã bưu chính; (d) Số sách đọc được trong năm. Dữ liệu nào thực sự là số liệu dùng để tính toán thống kê số lượng?",
    "options": [
      "(b) Số nhà trên một con phố",
      "(c) Mã bưu chính",
      "(d) Số sách đọc được trong năm",
      "Cả (b) và (c)"
    ],
    "correctAnswer": 2,
    "explanation": "Số nhà và mã bưu chính chỉ là mã định danh địa chỉ; số sách đọc được phản ánh số lượng cụ thể.",
    "pedagogicalNote": "Kiểm tra tính hợp lí theo ngữ cảnh thực tế (thang điểm, đơn vị, tổng %, tính tự nhiên) và tính đại diện của mẫu."
  },
  {
    "id": "c5-th-029",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Thông hiểu",
    "content": "Một học sinh thống kê tỉ lệ phần trăm các bạn tham gia 4 câu lạc bộ (mỗi bạn tham gia đúng 1 CLB): Bóng đá $35\\%$, Cầu lông $25\\%$, Văn nghệ $20\\%$, Mỹ thuật $30\\%$. Nhận xét nào ĐÚNG?",
    "options": [
      "Số liệu không hợp lí vì tổng các tỉ lệ bằng $110\\% \\neq 100\\%$",
      "Số liệu hoàn toàn hợp lí vì mỗi tỉ lệ đều nhỏ hơn $100\\%$",
      "Số liệu không hợp lí vì không có CLB Bơi lội",
      "Chỉ cần bỏ bớt $10\\%$ ở CLB Mỹ thuật là được"
    ],
    "correctAnswer": 0,
    "explanation": "Tổng tỉ lệ phần trăm phải đúng bằng $100\\%$, ở đây $35\\% + 25\\% + 20\\% + 30\\% = 110\\%$ nên có sai sót.",
    "pedagogicalNote": "Kiểm tra tính hợp lí theo ngữ cảnh thực tế (thang điểm, đơn vị, tổng %, tính tự nhiên) và tính đại diện của mẫu."
  },
  {
    "id": "c5-th-030",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Thông hiểu",
    "content": "Trong bảng thống kê số lượng thành viên của $4$ tổ lớp 7A: Tổ 1 có $10$ bạn, Tổ 2 có $9$ bạn, Tổ 3 có $-2$ bạn, Tổ 4 có $11$ bạn. Lỗi sai trong bảng dữ liệu là:",
    "options": [
      "Tổ 1 và Tổ 4 không bằng nhau",
      "Số lượng thành viên quá ít",
      "Tổ 3 ghi $-2$ bạn (số lượng không thể âm)",
      "Không có lỗi sai nào"
    ],
    "correctAnswer": 2,
    "explanation": "Số lượng học sinh phải là số tự nhiên dương, không thể là số âm $-2$.",
    "pedagogicalNote": "Kiểm tra tính hợp lí theo ngữ cảnh thực tế (thang điểm, đơn vị, tổng %, tính tự nhiên) và tính đại diện của mẫu."
  },
  {
    "id": "c5-th-031",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Thông hiểu",
    "content": "Để khảo sát mức độ hài lòng của học sinh toàn trường về chất lượng đồ ăn ở căng-tin, bạn Mai chỉ đứng trước cổng căng-tin vào giờ ra chơi và hỏi $20$ bạn vừa mua bánh mì. Cách khảo sát này:",
    "options": [
      "Chưa đảm bảo tính đại diện vì bỏ sót những học sinh không sử dụng hoặc không thích căng-tin",
      "Đảm bảo tính đại diện tuyệt đối cho toàn trường",
      "Chỉ sai vì hỏi vào giờ ra chơi",
      "Sai vì không hỏi giáo viên"
    ],
    "correctAnswer": 0,
    "explanation": "Những học sinh không hài lòng có thể đã không đến căng-tin mua đồ, nên chỉ hỏi người đang mua tại căng-tin sẽ gây thiên lệch.",
    "pedagogicalNote": "Kiểm tra tính hợp lí theo ngữ cảnh thực tế (thang điểm, đơn vị, tổng %, tính tự nhiên) và tính đại diện của mẫu."
  },
  {
    "id": "c5-th-032",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Thông hiểu",
    "content": "Trong một cuộc điều tra về thời gian sử dụng điện thoại trung bình mỗi ngày của học sinh lớp 7B, bạn An ghi kết quả của $5$ bạn: $1{,}5$ giờ; $2$ giờ; $25$ giờ; $1$ giờ; $0{,}5$ giờ. Số liệu nào không hợp lí?",
    "options": [
      "$0{,}5$ giờ",
      "$1{,}5$ giờ",
      "$25$ giờ",
      "$2$ giờ"
    ],
    "correctAnswer": 2,
    "explanation": "Một ngày chỉ có $24$ giờ nên thời gian dùng điện thoại $25$ giờ/ngày là không hợp lí.",
    "pedagogicalNote": "Kiểm tra tính hợp lí theo ngữ cảnh thực tế (thang điểm, đơn vị, tổng %, tính tự nhiên) và tính đại diện của mẫu."
  },
  {
    "id": "c5-th-033",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Thông hiểu",
    "content": "Cho hai dãy dữ liệu:\nDãy 1: Điểm kiểm tra 15 phút môn Toán của tổ 1: $7; 8; 9; 6; 10; 8$.\nDãy 2: Xếp loại kiểm tra của tổ 1: Khá, Tốt, Tốt, Đạt, Tốt, Khá.\nPhát biểu nào ĐÚNG?",
    "options": [
      "Dãy 1 là dữ liệu số; Dãy 2 là dữ liệu không là số nhưng có thể sắp thứ tự",
      "Cả hai dãy đều là dữ liệu số",
      "Dãy 2 không thể sắp thứ tự",
      "Dãy 1 không phải số liệu"
    ],
    "correctAnswer": 0,
    "explanation": "Điểm số là số liệu (định lượng); xếp loại Tốt/Khá/Đạt không phải số nhưng có thứ tự cao thấp.",
    "pedagogicalNote": "Kiểm tra tính hợp lí theo ngữ cảnh thực tế (thang điểm, đơn vị, tổng %, tính tự nhiên) và tính đại diện của mẫu."
  },
  {
    "id": "c5-th-034",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Thông hiểu",
    "content": "Khu dân cư có $1\\,000$ hộ gia đình được đánh số từ $1$ đến $1\\,000$. Để khảo sát ý kiến về vệ sinh môi trường, ban quản lí chọn phỏng vấn các hộ có số thứ tự $5; 15; 25; \\dots; 995$. Cách chọn mẫu này:",
    "options": [
      "Không có tính đại diện vì chỉ hỏi số lẻ",
      "Không có tính đại diện vì không hỏi hết $1\\,000$ hộ",
      "Có tính đại diện vì chọn đều đặn trên toàn bộ danh sách các hộ",
      "Sai vì thiếu hộ số $1$"
    ],
    "correctAnswer": 2,
    "explanation": "Chọn cách đều mỗi $10$ hộ một hộ trên toàn bộ $1\\,000$ hộ (đủ $100$ hộ rải đều) là cách chọn mẫu hệ thống có tính đại diện tốt.",
    "pedagogicalNote": "Kiểm tra tính hợp lí theo ngữ cảnh thực tế (thang điểm, đơn vị, tổng %, tính tự nhiên) và tính đại diện của mẫu."
  },
  {
    "id": "c5-th-035",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Thông hiểu",
    "content": "Bạn Nam khảo sát nhiệt độ ngoài trời lúc $12$ giờ trưa tại Hà Nội trong 4 ngày mùa hè và ghi được: $34^\\circ\\text{C}$; $36^\\circ\\text{C}$; $-15^\\circ\\text{C}$; $35^\\circ\\text{C}$. Dữ liệu nào bất thường?",
    "options": [
      "$-15^\\circ\\text{C}$",
      "$34^\\circ\\text{C}$",
      "$36^\\circ\\text{C}$",
      "$35^\\circ\\text{C}$"
    ],
    "correctAnswer": 0,
    "explanation": "Nhiệt độ mùa hè ở Hà Nội không thể xuống tới $-15^\\circ\\text{C}$ (có thể ghi nhầm dấu trừ hoặc hỏng thiết bị đo).",
    "pedagogicalNote": "Kiểm tra tính hợp lí theo ngữ cảnh thực tế (thang điểm, đơn vị, tổng %, tính tự nhiên) và tính đại diện của mẫu."
  },
  {
    "id": "c5-th-036",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Thông hiểu",
    "content": "Một bài khảo sát hỏi: \"Bạn thích màu sắc nào nhất trong các màu: Đỏ, Xanh dương, Vàng, Tím?\". Dữ liệu thu được thuộc loại nào?",
    "options": [
      "Dữ liệu không là số, có thể sắp thứ tự",
      "Dữ liệu là số rời rạc",
      "Dữ liệu không là số, không thể sắp thứ tự",
      "Dữ liệu là số liên tục"
    ],
    "correctAnswer": 2,
    "explanation": "Tên các màu sắc không phải số và không có thứ tự lớn nhỏ.",
    "pedagogicalNote": "Kiểm tra tính hợp lí theo ngữ cảnh thực tế (thang điểm, đơn vị, tổng %, tính tự nhiên) và tính đại diện của mẫu."
  },
  {
    "id": "c5-th-037",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Thông hiểu",
    "content": "Một bài khảo sát hỏi: \"Em có đồng ý với quy định mới của trường không?\" với các lựa chọn: \"Hoàn toàn đồng ý\", \"Đồng ý\", \"Không đồng ý\", \"Hoàn toàn không đồng ý\". Dữ liệu thu được là:",
    "options": [
      "Dữ liệu không là số, có thể sắp thứ tự",
      "Dữ liệu không là số, không thể sắp thứ tự",
      "Dữ liệu là số nguyên",
      "Dữ liệu góc đo"
    ],
    "correctAnswer": 0,
    "explanation": "Các mức độ đồng thuận sắp xếp được theo thang giảm dần hoặc tăng dần.",
    "pedagogicalNote": "Kiểm tra tính hợp lí theo ngữ cảnh thực tế (thang điểm, đơn vị, tổng %, tính tự nhiên) và tính đại diện của mẫu."
  },
  {
    "id": "c5-th-038",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Thông hiểu",
    "content": "Trong một cuộc điều tra về cân nặng (đơn vị: kg) của $4$ chú voi trưởng thành ở vườn quốc gia, kết quả nào sau đây là KHÔNG hợp lí?",
    "options": [
      "$3\\,500\\text{ kg}$",
      "$4\\,200\\text{ kg}$",
      "$3{,}5\\text{ kg}$",
      "$3\\,800\\text{ kg}$"
    ],
    "correctAnswer": 2,
    "explanation": "Voi trưởng thành nặng hàng tấn ($3\\,000$–$5\\,000\\text{ kg}$), không thể nặng $3{,}5\\text{ kg}$ (nhầm đơn vị tấn sang kg).",
    "pedagogicalNote": "Kiểm tra tính hợp lí theo ngữ cảnh thực tế (thang điểm, đơn vị, tổng %, tính tự nhiên) và tính đại diện của mẫu."
  },
  {
    "id": "c5-th-039",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Thông hiểu",
    "content": "Bảng thống kê số đo cỡ giày của $8$ học sinh lớp 7A ghi lại như sau: $37; 38; 38; 39; 37; 40; 39; 38$. Cỡ giày xuất hiện nhiều nhất trong nhóm này là:",
    "options": [
      "Cỡ $38$ ($3$ lần)",
      "Cỡ $37$ ($3$ lần)",
      "Cỡ $39$ ($3$ lần)",
      "Cỡ $40$ ($2$ lần)"
    ],
    "correctAnswer": 0,
    "explanation": "Đếm tần số: cỡ $37$ có $2$, cỡ $38$ có $3$, cỡ $39$ có $2$, cỡ $40$ có $1$. Vậy cỡ $38$ nhiều nhất.",
    "pedagogicalNote": "Kiểm tra tính hợp lí theo ngữ cảnh thực tế (thang điểm, đơn vị, tổng %, tính tự nhiên) và tính đại diện của mẫu."
  },
  {
    "id": "c5-th-040",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Thông hiểu",
    "content": "Để tìm hiểu số giờ tự học mỗi tuần của học sinh khối 7 ở một trường có $4$ lớp (7A, 7B, 7C, 7D), cách nào sau đây cho mẫu thiếu tính đại diện nhất?",
    "options": [
      "Chọn ngẫu nhiên mỗi lớp $10$ học sinh theo danh sách lớp",
      "Chọn tất cả học sinh có số thứ tự chẵn ở mỗi lớp",
      "Chỉ phát phiếu hỏi $10$ bạn thuộc đội tuyển học sinh giỏi Toán của lớp 7A",
      "Khảo sát toàn bộ học sinh của cả $4$ lớp"
    ],
    "correctAnswer": 2,
    "explanation": "Học sinh đội tuyển thường tự học nhiều hơn mặt bằng chung, nên chọn chỉ nhóm này sẽ làm lệch kết quả của cả khối.",
    "pedagogicalNote": "Kiểm tra tính hợp lí theo ngữ cảnh thực tế (thang điểm, đơn vị, tổng %, tính tự nhiên) và tính đại diện của mẫu."
  },
  {
    "id": "c5-th-041",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Thông hiểu",
    "content": "Cho bảng điểm môn Toán của tổ 2 gồm $6$ bạn: $8; 9; 7; 15; 8; 10$ (chấm theo thang điểm $10$). Giá trị không hợp lí là:",
    "options": [
      "$15$",
      "$7$",
      "$10$",
      "$8$"
    ],
    "correctAnswer": 0,
    "explanation": "Theo thang điểm $10$, điểm số tối đa là $10$, nên giá trị $15$ không hợp lí.",
    "pedagogicalNote": "Kiểm tra tính hợp lí theo ngữ cảnh thực tế (thang điểm, đơn vị, tổng %, tính tự nhiên) và tính đại diện của mẫu."
  },
  {
    "id": "c5-th-042",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Thông hiểu",
    "content": "Khi khảo sát năm sinh của $6$ học sinh lớp 7 trong năm học $2024$–$2025$ (học đúng độ tuổi khoảng $12$–$13$ tuổi, sinh năm $2012$), kết quả ghi được: $2012; 2012; 2011; 2026; 2012; 2012$. Số liệu bất hợp lí là:",
    "options": [
      "$2011$",
      "$2012$",
      "$2026$",
      "Không có số liệu nào bất hợp lí"
    ],
    "correctAnswer": 2,
    "explanation": "Năm $2026$ không thể là năm sinh của học sinh đang học lớp 7 trong năm học $2024$–$2025$.",
    "pedagogicalNote": "Kiểm tra tính hợp lí theo ngữ cảnh thực tế (thang điểm, đơn vị, tổng %, tính tự nhiên) và tính đại diện của mẫu."
  },
  {
    "id": "c5-th-043",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Thông hiểu",
    "content": "Trong các dãy dữ liệu sau, dãy nào tất cả các giá trị đều là dữ liệu số?",
    "options": [
      "Số lượng học sinh tham gia câu lạc bộ của 4 lớp: $12; 15; 10; 14$",
      "Tên 4 câu lạc bộ: Toán, Văn, Anh, Tin",
      "Biển số xe của 4 người: 29A-12345, 30E-67890, 15A-11122, 43A-33344",
      "Kết quả xếp loại: Tốt, Khá, Đạt, Tốt"
    ],
    "correctAnswer": 0,
    "explanation": "Chỉ số lượng học sinh ($12; 15; 10; 14$) mới là dữ liệu số.",
    "pedagogicalNote": "Kiểm tra tính hợp lí theo ngữ cảnh thực tế (thang điểm, đơn vị, tổng %, tính tự nhiên) và tính đại diện của mẫu."
  },
  {
    "id": "c5-th-044",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Thông hiểu",
    "content": "Một bạn ghi lại độ dài bước chân (đơn vị: cm) của $5$ bạn học sinh lớp 7: $55\\text{ cm}; 60\\text{ cm}; 58\\text{ cm}; 62\\text{ cm}; 5{,}9\\text{ cm}$. Giá trị nào bất hợp lí (nhiều khả năng do ghi nhầm đơn vị)?",
    "options": [
      "$55\\text{ cm}$",
      "$60\\text{ cm}$",
      "$5{,}9\\text{ cm}$",
      "$62\\text{ cm}$"
    ],
    "correctAnswer": 2,
    "explanation": "Bước chân bình thường khoảng $50\\text{ cm}$–$65\\text{ cm}$; số $5{,}9\\text{ cm}$ quá nhỏ (nhầm từ $59\\text{ cm}$ hoặc $5{,}9\\text{ dm}$).",
    "pedagogicalNote": "Kiểm tra tính hợp lí theo ngữ cảnh thực tế (thang điểm, đơn vị, tổng %, tính tự nhiên) và tính đại diện của mẫu."
  },
  {
    "id": "c5-th-045",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Thông hiểu",
    "content": "Một trang báo điện tử mở mục bình chọn: \"Bạn có thích bộ phim này không?\". Kết quả chỉ dựa trên những độc giả tự nguyện bấm vào bình chọn trên mạng. Hạn chế về tính đại diện của dữ liệu này là:",
    "options": [
      "Chỉ phản ánh ý kiến của nhóm người quan tâm và có thói quen bình chọn trực tuyến, chưa đại diện cho toàn bộ khán giả",
      "Không thể đếm được số lượt bình chọn",
      "Dữ liệu thu được là số thập phân vô hạn",
      "Không có bất kì hạn chế nào"
    ],
    "correctAnswer": 0,
    "explanation": "Khảo sát tự nguyện trực tuyến thường bỏ qua những người không dùng mạng hoặc ít quan tâm bày tỏ ý kiến.",
    "pedagogicalNote": "Kiểm tra tính hợp lí theo ngữ cảnh thực tế (thang điểm, đơn vị, tổng %, tính tự nhiên) và tính đại diện của mẫu."
  },
  {
    "id": "c5-vd-046",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Vận dụng",
    "content": "Lớp 7A có $40$ học sinh gồm $22$ nam và $18$ nữ. Để khảo sát sở thích đọc sách của cả lớp 7A bằng một mẫu gồm $20$ học sinh chọn theo tỉ lệ tương ứng nam/nữ của lớp, số bạn nam và số bạn nữ cần chọn lần lượt là:",
    "options": [
      "$10$ bạn nam và $10$ bạn nữ",
      "$12$ bạn nam và $8$ bạn nữ",
      "$11$ bạn nam và $9$ bạn nữ",
      "$20$ bạn nam và $0$ bạn nữ"
    ],
    "correctAnswer": 2,
    "explanation": "Mẫu $20$ học sinh bằng một nửa sĩ số lớp ($40 : 2 = 20$), nên chọn theo tỉ lệ tương ứng được $22 : 2 = 11$ nam và $18 : 2 = 9$ nữ.",
    "pedagogicalNote": "Tính tỉ lệ phần trăm, chọn mẫu tỉ lệ và phát hiện dữ liệu phi logic từ số liệu tổng hợp."
  },
  {
    "id": "c5-vd-047",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Vận dụng",
    "content": "Khối 7 của một trường THCS có $200$ học sinh, gồm: 7A có $40$ em, 7B có $50$ em, 7C có $60$ em, 7D có $50$ em. Nhà trường muốn lập một nhóm khảo sát gồm $40$ học sinh có cơ cấu tỉ lệ giống hệt tỉ lệ sĩ số từng lớp. Số học sinh lớp 7C được chọn là:",
    "options": [
      "$12$ học sinh",
      "$8$ học sinh",
      "$10$ học sinh",
      "$15$ học sinh"
    ],
    "correctAnswer": 0,
    "explanation": "Lớp 7C chiếm tỉ lệ $\\frac{60}{200} = 30\\%$. Số học sinh 7C cần chọn trong $40$ em là $40 \\cdot 30\\% = 12$ học sinh.",
    "pedagogicalNote": "Tính tỉ lệ phần trăm, chọn mẫu tỉ lệ và phát hiện dữ liệu phi logic từ số liệu tổng hợp."
  },
  {
    "id": "c5-vd-048",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Vận dụng",
    "content": "Một cuộc khảo sát về phương tiện đi học của $50$ học sinh lớp 7 thu được kết quả: $22$ em đi xe đạp, $15$ em đi bộ, $10$ em được bố mẹ chở bằng xe máy, $3$ em đi xe buýt. Tỉ lệ phần trăm học sinh đi xe đạp là:",
    "options": [
      "$22\\%$",
      "$30\\%$",
      "$44\\%$",
      "$50\\%$"
    ],
    "correctAnswer": 2,
    "explanation": "Tỉ lệ học sinh đi xe đạp là $\\frac{22}{50} \\cdot 100\\% = 44\\%$.",
    "pedagogicalNote": "Tính tỉ lệ phần trăm, chọn mẫu tỉ lệ và phát hiện dữ liệu phi logic từ số liệu tổng hợp."
  },
  {
    "id": "c5-vd-049",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Vận dụng",
    "content": "Một hộp điều tra về thời gian đọc sách mỗi ngày của $25$ bạn tổ 1 và tổ 2 cho số liệu (đơn vị: phút): có $5$ bạn đọc $15$ phút, $10$ bạn đọc $30$ phút, $7$ bạn đọc $45$ phút và số bạn còn lại đọc $60$ phút. Tỉ lệ phần trăm số bạn đọc từ $45$ phút trở lên là:",
    "options": [
      "$40\\%$",
      "$28\\%$",
      "$12\\%$",
      "$60\\%$"
    ],
    "correctAnswer": 0,
    "explanation": "Số bạn đọc $60$ phút là $25 - (5 + 10 + 7) = 3$ bạn. Số bạn đọc từ $45$ phút trở lên là $7 + 3 = 10$ bạn, chiếm $\\frac{10}{25} \\cdot 100\\% = 40\\%$.",
    "pedagogicalNote": "Tính tỉ lệ phần trăm, chọn mẫu tỉ lệ và phát hiện dữ liệu phi logic từ số liệu tổng hợp."
  },
  {
    "id": "c5-vd-050",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Vận dụng",
    "content": "Trong một bảng thống kê chiều cao (cm) của $6$ vận động viên bóng rổ thiếu niên: $168; 172; 17{,}5; 170; 175; 169$. Phát hiện thấy một số liệu ghi nhầm dấu phẩy thập phân (lẽ ra là một số nguyên cm). Chiều cao thực tế đúng của vận động viên bị ghi nhầm đó là:",
    "options": [
      "$17{,}5\\text{ m}$",
      "$1750\\text{ cm}$",
      "$175\\text{ cm}$",
      "$17{,}5\\text{ cm}$"
    ],
    "correctAnswer": 2,
    "explanation": "Các số đo còn lại quanh mức $168$–$175\\text{ cm}$, nên $17{,}5$ chính là do viết nhầm dấu phẩy từ $175\\text{ cm}$ (hoặc ghi đơn vị dm).",
    "pedagogicalNote": "Tính tỉ lệ phần trăm, chọn mẫu tỉ lệ và phát hiện dữ liệu phi logic từ số liệu tổng hợp."
  },
  {
    "id": "c5-vd-051",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Vận dụng",
    "content": "Kết quả khảo sát loại quả yêu thích của $40$ học sinh lớp 7B (mỗi em chọn $1$ loại): Xoài $12$ em, Cam $10$ em, Dưa hấu $8$ em, Nho $x$ em, Ổi $4$ em. Giá trị $x$ hợp lí và tỉ lệ phần trăm học sinh thích Nho lần lượt là:",
    "options": [
      "$x = 6$ và $15\\%$",
      "$x = 8$ và $20\\%$",
      "$x = 5$ và $12{,}5\\%$",
      "$x = 4$ và $10\\%$"
    ],
    "correctAnswer": 0,
    "explanation": "Tổng số học sinh là $40 \\Rightarrow x = 40 - (12 + 10 + 8 + 4) = 6$ em. Tỉ lệ thích Nho là $\\frac{6}{40} \\cdot 100\\% = 15\\%$.",
    "pedagogicalNote": "Tính tỉ lệ phần trăm, chọn mẫu tỉ lệ và phát hiện dữ liệu phi logic từ số liệu tổng hợp."
  },
  {
    "id": "c5-vd-052",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Vận dụng",
    "content": "Khảo sát mức độ yêu thích môn Toán của $80$ học sinh khối 7 gồm $4$ mức theo thứ tự: Rất thích ($24$ em), Thích ($36$ em), Bình thường ($12$ em), Không thích (còn lại). Tổng tỉ lệ phần trăm học sinh ở mức \"Thích\" hoặc \"Rất thích\" là:",
    "options": [
      "$45\\%$",
      "$60\\%$",
      "$75\\%$",
      "$85\\%$"
    ],
    "correctAnswer": 2,
    "explanation": "Số học sinh mức Thích và Rất thích là $24 + 36 = 60$ em, chiếm $\\frac{60}{80} \\cdot 100\\% = 75\\%$.",
    "pedagogicalNote": "Tính tỉ lệ phần trăm, chọn mẫu tỉ lệ và phát hiện dữ liệu phi logic từ số liệu tổng hợp."
  },
  {
    "id": "c5-vd-053",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Vận dụng",
    "content": "Một công ty khảo sát mức độ hài lòng của $200$ khách hàng về sản phẩm mới theo $4$ mức độ. Kết quả ghi trên báo cáo là: Rất hài lòng $42\\%$, Hài lòng $38\\%$, Bình thường $14\\%$, Không hài lòng $9\\%$. Phát hiện sai sót nào sau đây?",
    "options": [
      "Tổng các tỉ lệ phần trăm bằng $103\\%$, vượt quá $100\\%$",
      "Tỉ lệ Rất hài lòng lớn hơn Hài lòng là sai",
      "Khách hàng Không hài lòng không thể nhỏ hơn $10\\%$",
      "Không có sai sót nào"
    ],
    "correctAnswer": 0,
    "explanation": "Ta có $42\\% + 38\\% + 14\\% + 9\\% = 103\\% \\neq 100\\%$, chứng tỏ việc tổng hợp hoặc làm tròn số liệu có sai sót.",
    "pedagogicalNote": "Tính tỉ lệ phần trăm, chọn mẫu tỉ lệ và phát hiện dữ liệu phi logic từ số liệu tổng hợp."
  },
  {
    "id": "c5-vd-054",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Vận dụng",
    "content": "Một nông trại thu hoạch $5$ tấn cam và phân loại thành $3$ loại: Loại 1 chiếm $40\\%$, Loại 2 chiếm $45\\%$, còn lại là Loại 3. Khối lượng cam Loại 3 thu hoạch được là:",
    "options": [
      "$500\\text{ kg}$",
      "$1\\,000\\text{ kg}$",
      "$750\\text{ kg}$",
      "$150\\text{ kg}$"
    ],
    "correctAnswer": 2,
    "explanation": "Loại 3 chiếm $100\\% - (40\\% + 45\\%) = 15\\%$. Đổi $5$ tấn $ = 5\\,000\\text{ kg}$. Khối lượng Loại 3 là $5\\,000 \\cdot 15\\% = 750\\text{ kg}$.",
    "pedagogicalNote": "Tính tỉ lệ phần trăm, chọn mẫu tỉ lệ và phát hiện dữ liệu phi logic từ số liệu tổng hợp."
  },
  {
    "id": "c5-vd-055",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Vận dụng",
    "content": "Bảng thống kê số học sinh đạt giải Olympic Toán cấp trường của khối 7 trong $4$ lớp: 7A đạt $6$ giải, 7B đạt $8$ giải, 7C đạt $5$ giải, 7D đạt $6$ giải. Tỉ lệ phần trăm số giải của lớp 7B so với toàn khối 7 là:",
    "options": [
      "$32\\%$",
      "$25\\%$",
      "$24\\%$",
      "$40\\%$"
    ],
    "correctAnswer": 0,
    "explanation": "Tổng số giải cả khối: $6 + 8 + 5 + 6 = 25$ giải. Lớp 7B chiếm $\\frac{8}{25} \\cdot 100\\% = 32\\%$.",
    "pedagogicalNote": "Tính tỉ lệ phần trăm, chọn mẫu tỉ lệ và phát hiện dữ liệu phi logic từ số liệu tổng hợp."
  },
  {
    "id": "c5-vd-056",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Vận dụng",
    "content": "Một trường học có $600$ học sinh, trong đó khối 7 chiếm $25\\%$ tổng số học sinh toàn trường. Trong một đợt khảo sát sức khỏe của riêng khối 7, ban tổ chức ghi nhận có $162$ học sinh khối 7 đạt chuẩn chiều cao. Nhận xét nào ĐÚNG?",
    "options": [
      "Dữ liệu hợp lí vì $162 < 600$",
      "Dữ liệu hợp lí vì tỉ lệ đạt chuẩn là $27\\%$",
      "Dữ liệu $162$ học sinh khối 7 là không hợp lí vì cả khối 7 chỉ có $150$ học sinh",
      "Không đủ dữ kiện kiểm tra tính hợp lí"
    ],
    "correctAnswer": 2,
    "explanation": "Tổng số học sinh khối 7 là $600 \\cdot 25\\% = 150$ em. Số học sinh khối 7 đạt chuẩn không thể lớn hơn $150$.",
    "pedagogicalNote": "Tính tỉ lệ phần trăm, chọn mẫu tỉ lệ và phát hiện dữ liệu phi logic từ số liệu tổng hợp."
  },
  {
    "id": "c5-vd-057",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Vận dụng",
    "content": "Trong buổi kiểm tra thể lực chạy $500\\text{ m}$ của $5$ bạn học sinh nam lớp 7, thời gian chạy (tính theo giây) ghi lại là: $105\\text{ s}; 112\\text{ s}; 18\\text{ s}; 108\\text{ s}; 115\\text{ s}$. Nếu loại bỏ dữ liệu phi thực tế thì thời gian trung bình của $4$ bạn còn lại là:",
    "options": [
      "$110$ giây",
      "$91{,}6$ giây",
      "$112$ giây",
      "$108$ giây"
    ],
    "correctAnswer": 0,
    "explanation": "Kỉ lục thế giới chạy $400\\text{ m}$ đã hơn $43$ giây, nên chạy $500\\text{ m}$ hết $18$ giây là phi thực tế. Trung bình $4$ số hợp lí: $\\frac{105 + 112 + 108 + 115}{4} = \\frac{440}{4} = 110$ giây.",
    "pedagogicalNote": "Tính tỉ lệ phần trăm, chọn mẫu tỉ lệ và phát hiện dữ liệu phi logic từ số liệu tổng hợp."
  },
  {
    "id": "c5-vd-058",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Vận dụng",
    "content": "Một cửa hàng bán sách thống kê số lượng sách bán trong tuần theo $4$ thể loại: Truyện tranh $120$ cuốn, Sách tham khảo $90$ cuốn, Tiểu thuyết thiếu nhi $60$ cuốn, Sách khoa học $30$ cuốn. Thể loại chiếm đúng $30\\%$ tổng số sách bán ra là:",
    "options": [
      "Truyện tranh",
      "Tiểu thuyết thiếu nhi",
      "Sách tham khảo",
      "Sách khoa học"
    ],
    "correctAnswer": 2,
    "explanation": "Tổng số sách bán ra là $120 + 90 + 60 + 30 = 300$ cuốn. Sách tham khảo chiếm $\\frac{90}{300} \\cdot 100\\% = 30\\%$.",
    "pedagogicalNote": "Tính tỉ lệ phần trăm, chọn mẫu tỉ lệ và phát hiện dữ liệu phi logic từ số liệu tổng hợp."
  },
  {
    "id": "c5-vd-059",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Vận dụng",
    "content": "Một khu dân cư có $4\\,000$ hộ gia đình, chia thành $4$ cụm dân cư đều nhau (mỗi cụm $1\\,000$ hộ). Để khảo sát tỉ lệ sử dụng nước sạch đảm bảo tính đại diện bằng $200$ phiếu hỏi, phương án hợp lí nhất là:",
    "options": [
      "Chọn ngẫu nhiên ở mỗi cụm đúng $50$ hộ gia đình để phát phiếu",
      "Phát cả $200$ phiếu cho $200$ hộ ở mặt đường cụm 1",
      "Chỉ phát cho các hộ chưa lắp đồng hồ nước",
      "Phát $180$ phiếu cho cụm 1 và $20$ phiếu chia cho $3$ cụm còn lại"
    ],
    "correctAnswer": 0,
    "explanation": "Vì $4$ cụm dân cư đều nhau ($1\\,000$ hộ/cụm) nên lấy ngẫu nhiên mỗi cụm $50$ hộ giúp đảm bảo phân bổ đồng đều và đại diện.",
    "pedagogicalNote": "Tính tỉ lệ phần trăm, chọn mẫu tỉ lệ và phát hiện dữ liệu phi logic từ số liệu tổng hợp."
  },
  {
    "id": "c5-vd-060",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Vận dụng",
    "content": "Kết quả khảo sát số quyển vở mỗi học sinh tổ 1 sử dụng trong học kì I gồm $10$ bạn như sau: $8; 10; 9; 8; 11; 10; 9; 12; 10; 13$. Tổng số vở tổ 1 dùng và tỉ lệ bạn dùng từ $10$ quyển trở lên lần lượt là:",
    "options": [
      "$100$ quyển và $50\\%$",
      "$90$ quyển và $60\\%$",
      "$100$ quyển và $60\\%$",
      "$100$ quyển và $40\\%$"
    ],
    "correctAnswer": 2,
    "explanation": "Tổng số vở: $8 + 10 + 9 + 8 + 11 + 10 + 9 + 12 + 10 + 13 = 100$ quyển. Có $6$ giá trị $\\ge 10$ ($10, 11, 10, 12, 10, 13$), chiếm $\\frac{6}{10} \\cdot 100\\% = 60\\%$.",
    "pedagogicalNote": "Tính tỉ lệ phần trăm, chọn mẫu tỉ lệ và phát hiện dữ liệu phi logic từ số liệu tổng hợp."
  },
  {
    "id": "c5-vd-061",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Vận dụng",
    "content": "Lớp 7C tổ chức bình chọn địa điểm dã ngoại cho $45$ học sinh: Vườn quốc gia được $18$ phiếu, Bảo tàng được $9$ phiếu, Làng gốm được $15$ phiếu, số phiếu còn lại không hợp lệ. Tỉ lệ phiếu không hợp lệ là khoảng:",
    "options": [
      "$6{,}7\\%$",
      "$10{,}0\\%$",
      "$15{,}0\\%$",
      "$33{,}3\\%$"
    ],
    "correctAnswer": 0,
    "explanation": "Số phiếu không hợp lệ là $45 - (18 + 9 + 15) = 3$ phiếu. Tỉ lệ: $\\frac{3}{45} \\cdot 100\\% = \\frac{100}{15}\\% \\approx 6{,}67\\% \\approx 6{,}7\\%$.",
    "pedagogicalNote": "Tính tỉ lệ phần trăm, chọn mẫu tỉ lệ và phát hiện dữ liệu phi logic từ số liệu tổng hợp."
  },
  {
    "id": "c5-vd-062",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Vận dụng",
    "content": "Một doanh nghiệp thống kê lượng điện tiêu thụ trong $4$ quý của năm 2024: Quý I là $12\\,000\\text{ kWh}$, Quý II là $18\\,000\\text{ kWh}$, Quý III là $20\\,000\\text{ kWh}$, Quý IV là $10\\,000\\text{ kWh}$. Quý III tiêu thụ chiếm bao nhiêu phần trăm tổng điện năng cả năm?",
    "options": [
      "$30{,}0\\%$",
      "$25{,}0\\%$",
      "Khoảng $33{,}3\\%$",
      "$40{,}0\\%$"
    ],
    "correctAnswer": 2,
    "explanation": "Tổng cả năm: $12\\,000 + 18\\,000 + 20\\,000 + 10\\,000 = 60\\,000\\text{ kWh}$. Quý III chiếm $\\frac{20\\,000}{60\\,000} \\cdot 100\\% = \\frac{100}{3}\\% \\approx 33{,}3\\%$.",
    "pedagogicalNote": "Tính tỉ lệ phần trăm, chọn mẫu tỉ lệ và phát hiện dữ liệu phi logic từ số liệu tổng hợp."
  },
  {
    "id": "c5-vd-063",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Vận dụng",
    "content": "Để kiểm tra tỉ lệ nảy mầm của một lô $10\\,000$ hạt giống, kĩ sư chọn ngẫu nhiên $200$ hạt đem ươm và thấy có $184$ hạt nảy mầm. Dựa vào mẫu đại diện đó, số hạt giống của cả lô dự kiến nảy mầm khoảng:",
    "options": [
      "$9\\,200$ hạt",
      "$8\\,400$ hạt",
      "$9\\,600$ hạt",
      "$9\\,000$ hạt"
    ],
    "correctAnswer": 0,
    "explanation": "Tỉ lệ nảy mầm trên mẫu là $\\frac{184}{200} = 92\\%$. Dự kiến số hạt nảy mầm trong $10\\,000$ hạt là $10\\,000 \\cdot 92\\% = 9\\,200$ hạt.",
    "pedagogicalNote": "Tính tỉ lệ phần trăm, chọn mẫu tỉ lệ và phát hiện dữ liệu phi logic từ số liệu tổng hợp."
  },
  {
    "id": "c5-vd-064",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Vận dụng",
    "content": "Một bảng khảo sát môn thể thao yêu thích của $60$ học sinh khối 7 cho thấy: Bóng đá có $24$ em, Bơi lội có $15$ em, Cầu lông có $12$ em, Bóng rổ có $9$ em. Nếu chỉ được chọn $2$ môn để lập câu lạc bộ mới thu hút đông học sinh nhất thì hai môn đó chiếm tổng cộng bao nhiêu phần trăm?",
    "options": [
      "$50\\%$",
      "$75\\%$",
      "$65\\%$",
      "$60\\%$"
    ],
    "correctAnswer": 2,
    "explanation": "Hai môn đông nhất là Bóng đá ($24$) và Bơi lội ($15$), tổng $39$ em, chiếm $\\frac{39}{60} \\cdot 100\\% = 65\\%$.",
    "pedagogicalNote": "Tính tỉ lệ phần trăm, chọn mẫu tỉ lệ và phát hiện dữ liệu phi logic từ số liệu tổng hợp."
  },
  {
    "id": "c5-vd-065",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-17",
    "lessonTitle": "Bài 17: Thu thập và phân loại dữ liệu",
    "difficulty": "Vận dụng",
    "content": "Dữ liệu dân số Việt Nam năm $2020$ là $97{,}58$ triệu người, trong đó dân số thành thị chiếm $36{,}8\\%$. Số dân Việt Nam sống ở nông thôn năm $2020$ (làm tròn đến hàng phần trăm của triệu người) là:",
    "options": [
      "$61{,}67$ triệu người",
      "$35{,}91$ triệu người",
      "$63{,}20$ triệu người",
      "$58{,}42$ triệu người"
    ],
    "correctAnswer": 0,
    "explanation": "Tỉ lệ dân số nông thôn là $100\\% - 36{,}8\\% = 63{,}2\\%$. Số dân nông thôn là $97{,}58 \\cdot 63{,}2\\% = 61{,}67056 \\approx 61{,}67$ triệu người.",
    "pedagogicalNote": "Tính tỉ lệ phần trăm, chọn mẫu tỉ lệ và phát hiện dữ liệu phi logic từ số liệu tổng hợp."
  },
  {
    "id": "c5-nb-066",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Nhận biết",
    "content": "Tổng các tỉ lệ phần trăm ghi trên tất cả các hình quạt của một biểu đồ hình quạt tròn luôn bằng:",
    "options": [
      "$360\\%$",
      "$50\\%$",
      "$100\\%$",
      "$180\\%$"
    ],
    "correctAnswer": 2,
    "explanation": "Toàn bộ hình tròn biểu diễn tổng thể nên tổng tất cả các phần luôn bằng $100\\%$.",
    "pedagogicalNote": "Nhớ công thức chuyển đổi giữa tỉ lệ phần trăm $p\\%$ và góc ở tâm: $\\alpha = 3{,}6^\\circ \\cdot p$."
  },
  {
    "id": "c5-nb-067",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Nhận biết",
    "content": "Góc ở tâm của cả hình tròn trong biểu đồ hình quạt tròn có số đo bằng:",
    "options": [
      "$360^\\circ$",
      "$180^\\circ$",
      "$100^\\circ$",
      "$90^\\circ$"
    ],
    "correctAnswer": 0,
    "explanation": "Một vòng tròn đầy đủ có góc ở tâm bằng $360^\\circ$.",
    "pedagogicalNote": "Nhớ công thức chuyển đổi giữa tỉ lệ phần trăm $p\\%$ và góc ở tâm: $\\alpha = 3{,}6^\\circ \\cdot p$."
  },
  {
    "id": "c5-nb-068",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Nhận biết",
    "content": "Trong biểu đồ hình quạt tròn, một nửa hình tròn (góc ở tâm $180^\\circ$) biểu diễn tỉ lệ bao nhiêu phần trăm?",
    "options": [
      "$25\\%$",
      "$100\\%$",
      "$50\\%$",
      "$75\\%$"
    ],
    "correctAnswer": 2,
    "explanation": "Một nửa tổng thể ứng với $\\frac{1}{2} = 50\\%$.",
    "pedagogicalNote": "Nhớ công thức chuyển đổi giữa tỉ lệ phần trăm $p\\%$ và góc ở tâm: $\\alpha = 3{,}6^\\circ \\cdot p$."
  },
  {
    "id": "c5-nb-069",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Nhận biết",
    "content": "Trong biểu đồ hình quạt tròn, phần tư hình tròn (góc ở tâm $90^\\circ$) biểu diễn tỉ lệ:",
    "options": [
      "$25\\%$",
      "$50\\%$",
      "$10\\%$",
      "$40\\%$"
    ],
    "correctAnswer": 0,
    "explanation": "Một phần tư tổng thể ứng với $\\frac{1}{4} = 25\\%$.",
    "pedagogicalNote": "Nhớ công thức chuyển đổi giữa tỉ lệ phần trăm $p\\%$ và góc ở tâm: $\\alpha = 3{,}6^\\circ \\cdot p$."
  },
  {
    "id": "c5-nb-070",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Nhận biết",
    "content": "Các thành phần cơ bản thường có trên một biểu đồ hình quạt tròn gồm:",
    "options": [
      "Hai trục tọa độ vuông góc và các đoạn thẳng gấp khúc",
      "Chỉ có các con số không có chú giải",
      "Tiêu đề, hình tròn chia các hình quạt, chú giải và số liệu tỉ lệ phần trăm",
      "Các thanh hình chữ nhật nằm ngang"
    ],
    "correctAnswer": 2,
    "explanation": "Biểu đồ hình quạt tròn gồm tiêu đề, hình tròn chia quạt tô màu, bảng chú giải và các tỉ lệ %.",
    "pedagogicalNote": "Nhớ công thức chuyển đổi giữa tỉ lệ phần trăm $p\\%$ và góc ở tâm: $\\alpha = 3{,}6^\\circ \\cdot p$."
  },
  {
    "id": "c5-nb-071",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Nhận biết",
    "content": "Trong biểu đồ hình quạt tròn, hai hình quạt nào biểu diễn đối tượng có tỉ lệ lớn hơn thì:",
    "options": [
      "Có diện tích hình quạt và góc ở tâm lớn hơn",
      "Có bán kính lớn hơn",
      "Nằm ở phía trên",
      "Có màu đậm hơn"
    ],
    "correctAnswer": 0,
    "explanation": "Tất cả các hình quạt đều có cùng bán kính của hình tròn; hình quạt nào biểu diễn tỉ lệ lớn hơn thì góc ở tâm và diện tích lớn hơn.",
    "pedagogicalNote": "Nhớ công thức chuyển đổi giữa tỉ lệ phần trăm $p\\%$ và góc ở tâm: $\\alpha = 3{,}6^\\circ \\cdot p$."
  },
  {
    "id": "c5-nb-072",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Nhận biết",
    "content": "Nếu chia một hình tròn thành $10$ hình quạt bằng nhau thì mỗi hình quạt biểu diễn tỉ lệ bao nhiêu phần trăm?",
    "options": [
      "$5\\%$",
      "$20\\%$",
      "$10\\%$",
      "$36\\%$"
    ],
    "correctAnswer": 2,
    "explanation": "Mỗi phần là $\\frac{100\\%}{10} = 10\\%$.",
    "pedagogicalNote": "Nhớ công thức chuyển đổi giữa tỉ lệ phần trăm $p\\%$ và góc ở tâm: $\\alpha = 3{,}6^\\circ \\cdot p$."
  },
  {
    "id": "c5-nb-073",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Nhận biết",
    "content": "Nếu chia một hình tròn thành $20$ hình quạt bằng nhau (như mẫu chia nan quạt ở SGK) thì mỗi nan quạt biểu diễn:",
    "options": [
      "$5\\%$",
      "$10\\%$",
      "$20\\%$",
      "$2{,}5\\%$"
    ],
    "correctAnswer": 0,
    "explanation": "Mỗi nan quạt bằng nhau ứng với $\\frac{100\\%}{20} = 5\\%$.",
    "pedagogicalNote": "Nhớ công thức chuyển đổi giữa tỉ lệ phần trăm $p\\%$ và góc ở tâm: $\\alpha = 3{,}6^\\circ \\cdot p$."
  },
  {
    "id": "c5-nb-074",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Nhận biết",
    "content": "Trên biểu đồ hình quạt tròn, mỗi $1\\%$ của tổng thể tương ứng với góc ở tâm bằng bao nhiêu độ?",
    "options": [
      "$1^\\circ$",
      "$36^\\circ$",
      "$3{,}6^\\circ$",
      "$0{,}36^\\circ$"
    ],
    "correctAnswer": 2,
    "explanation": "Vì $100\\%$ ứng với $360^\\circ$ nên $1\\%$ ứng với $\\frac{360^\\circ}{100} = 3{,}6^\\circ$.",
    "pedagogicalNote": "Nhớ công thức chuyển đổi giữa tỉ lệ phần trăm $p\\%$ và góc ở tâm: $\\alpha = 3{,}6^\\circ \\cdot p$."
  },
  {
    "id": "c5-nb-075",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Nhận biết",
    "content": "Loại biểu đồ nào dưới đây KHÔNG phù hợp để biểu diễn tỉ lệ phần trăm cơ cấu dân số theo nhóm tuổi tại một thời điểm?",
    "options": [
      "Biểu đồ đoạn thẳng theo dõi năm này sang năm khác (khi chỉ xét $1$ thời điểm)",
      "Biểu đồ hình quạt tròn",
      "Bảng thống kê tỉ lệ phần trăm",
      "Cả biểu đồ quạt tròn và bảng thống kê"
    ],
    "correctAnswer": 0,
    "explanation": "Tại một thời điểm cố định, muốn thấy cơ cấu tỉ lệ phần trăm các nhóm tuổi so với tổng thể, ta dùng biểu đồ hình quạt tròn, không dùng biểu đồ đoạn thẳng.",
    "pedagogicalNote": "Nhớ công thức chuyển đổi giữa tỉ lệ phần trăm $p\\%$ và góc ở tâm: $\\alpha = 3{,}6^\\circ \\cdot p$."
  },
  {
    "id": "c5-nb-076",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Nhận biết",
    "content": "Một biểu đồ hình quạt tròn biểu diễn kết quả khảo sát món ăn sáng ưa thích: Phở $40\\%$, Bánh mì $30\\%$, Xôi $20\\%$, Khác $10\\%$. Món ăn sáng được nhiều người chọn nhất là:",
    "options": [
      "Bánh mì",
      "Xôi",
      "Phở",
      "Khác"
    ],
    "correctAnswer": 2,
    "explanation": "Phở chiếm tỉ lệ cao nhất ($40\\%$) nên được nhiều người chọn nhất.",
    "pedagogicalNote": "Nhớ công thức chuyển đổi giữa tỉ lệ phần trăm $p\\%$ và góc ở tâm: $\\alpha = 3{,}6^\\circ \\cdot p$."
  },
  {
    "id": "c5-nb-077",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Nhận biết",
    "content": "Biểu đồ hình quạt tròn biểu diễn cơ cấu chi tiêu tháng của gia đình: Ăn uống $45\\%$, Học tập $25\\%$, Đi lại $10\\%$, Tiết kiệm $20\\%$. Khoản chi nào chiếm ít tỉ lệ nhất?",
    "options": [
      "Đi lại",
      "Ăn uống",
      "Học tập",
      "Tiết kiệm"
    ],
    "correctAnswer": 0,
    "explanation": "Khoản Đi lại chiếm $10\\%$, thấp nhất trong $4$ khoản.",
    "pedagogicalNote": "Nhớ công thức chuyển đổi giữa tỉ lệ phần trăm $p\\%$ và góc ở tâm: $\\alpha = 3{,}6^\\circ \\cdot p$."
  },
  {
    "id": "c5-nb-078",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Nhận biết",
    "content": "Khi đọc biểu đồ hình quạt tròn, phần \"Chú giải\" có tác dụng gì?",
    "options": [
      "Cho biết tên người vẽ biểu đồ",
      "Dùng để tính tổng góc tam giác",
      "Cho biết mỗi màu sắc (hoặc họa tiết) của hình quạt tương ứng với đối tượng nào",
      "Thay thế hoàn toàn các tỉ lệ phần trăm"
    ],
    "correctAnswer": 2,
    "explanation": "Chú giải giúp đối chiếu màu sắc từng hình quạt với tên đối tượng thống kê.",
    "pedagogicalNote": "Nhớ công thức chuyển đổi giữa tỉ lệ phần trăm $p\\%$ và góc ở tâm: $\\alpha = 3{,}6^\\circ \\cdot p$."
  },
  {
    "id": "c5-nb-079",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Nhận biết",
    "content": "Một hình quạt tròn có góc ở tâm bằng $36^\\circ$ thì biểu diễn tỉ lệ bao nhiêu phần trăm?",
    "options": [
      "$10\\%$",
      "$36\\%$",
      "$5\\%$",
      "$20\\%$"
    ],
    "correctAnswer": 0,
    "explanation": "Tỉ lệ phần trăm bằng $\\frac{36^\\circ}{360^\\circ} \\cdot 100\\% = 10\\%$.",
    "pedagogicalNote": "Nhớ công thức chuyển đổi giữa tỉ lệ phần trăm $p\\%$ và góc ở tâm: $\\alpha = 3{,}6^\\circ \\cdot p$."
  },
  {
    "id": "c5-nb-080",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Nhận biết",
    "content": "Một hình quạt tròn có góc ở tâm bằng $72^\\circ$ thì biểu diễn tỉ lệ bao nhiêu phần trăm?",
    "options": [
      "$15\\%$",
      "$25\\%$",
      "$20\\%$",
      "$72\\%$"
    ],
    "correctAnswer": 2,
    "explanation": "Tỉ lệ phần trăm bằng $\\frac{72^\\circ}{360^\\circ} \\cdot 100\\% = 20\\%$.",
    "pedagogicalNote": "Nhớ công thức chuyển đổi giữa tỉ lệ phần trăm $p\\%$ và góc ở tâm: $\\alpha = 3{,}6^\\circ \\cdot p$."
  },
  {
    "id": "c5-nb-081",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Nhận biết",
    "content": "Trong biểu đồ hình quạt tròn biểu diễn $3$ loại học lực của lớp 7A: Tốt $30\\%$, Khá $50\\%$, Đạt $x\\%$. Giá trị của $x$ là:",
    "options": [
      "$20$",
      "$30$",
      "$10$",
      "$80$"
    ],
    "correctAnswer": 0,
    "explanation": "Vì tổng bằng $100\\%$ nên $x = 100 - (30 + 50) = 20$.",
    "pedagogicalNote": "Nhớ công thức chuyển đổi giữa tỉ lệ phần trăm $p\\%$ và góc ở tâm: $\\alpha = 3{,}6^\\circ \\cdot p$."
  },
  {
    "id": "c5-nb-082",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Nhận biết",
    "content": "Để biểu diễn tỉ lệ $35\\%$ trên hình tròn đã chia sẵn $20$ nan quạt bằng nhau (mỗi nan $5\\%$), ta cần tô màu bao nhiêu nan quạt?",
    "options": [
      "$5$ nan quạt",
      "$3{,}5$ nan quạt",
      "$7$ nan quạt",
      "$35$ nan quạt"
    ],
    "correctAnswer": 2,
    "explanation": "Số nan quạt cần tô màu là $35\\% : 5\\% = 7$ nan quạt.",
    "pedagogicalNote": "Nhớ công thức chuyển đổi giữa tỉ lệ phần trăm $p\\%$ và góc ở tâm: $\\alpha = 3{,}6^\\circ \\cdot p$."
  },
  {
    "id": "c5-nb-083",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Nhận biết",
    "content": "Nếu hai hình quạt trên cùng một biểu đồ hình quạt tròn có diện tích bằng nhau thì:",
    "options": [
      "Hai đối tượng đó có tỉ lệ phần trăm bằng nhau",
      "Hai đối tượng đó luôn có tỉ lệ $50\\%$",
      "Biểu đồ bị vẽ sai",
      "Tổng hai góc ở tâm bằng $180^\\circ$"
    ],
    "correctAnswer": 0,
    "explanation": "Hai hình quạt có diện tích bằng nhau thì có góc ở tâm bằng nhau và biểu diễn cùng một tỉ lệ phần trăm.",
    "pedagogicalNote": "Nhớ công thức chuyển đổi giữa tỉ lệ phần trăm $p\\%$ và góc ở tâm: $\\alpha = 3{,}6^\\circ \\cdot p$."
  },
  {
    "id": "c5-nb-084",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Nhận biết",
    "content": "Biểu đồ hình quạt tròn về nguồn năng lượng điện: Thủy điện $32\\%$, Nhiệt điện $48\\%$, Năng lượng tái tạo $20\\%$. Hai nguồn điện chiếm tổng cộng $80\\%$ là:",
    "options": [
      "Thủy điện và Năng lượng tái tạo",
      "Nhiệt điện và Năng lượng tái tạo",
      "Thủy điện và Nhiệt điện",
      "Chỉ có Nhiệt điện"
    ],
    "correctAnswer": 2,
    "explanation": "Ta có $32\\% + 48\\% = 80\\%$.",
    "pedagogicalNote": "Nhớ công thức chuyển đổi giữa tỉ lệ phần trăm $p\\%$ và góc ở tâm: $\\alpha = 3{,}6^\\circ \\cdot p$."
  },
  {
    "id": "c5-nb-085",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Nhận biết",
    "content": "Cho biểu đồ hình quạt tròn có $4$ hình quạt biểu diễn $4$ phần: $15\\%, 25\\%, 35\\%, 25\\%$. Có mấy hình quạt có góc ở tâm bằng $90^\\circ$?",
    "options": [
      "$2$ hình quạt",
      "$1$ hình quạt",
      "$3$ hình quạt",
      "$0$ hình quạt"
    ],
    "correctAnswer": 0,
    "explanation": "Mỗi hình quạt chiếm $25\\%$ có góc ở tâm $90^\\circ$; trong dữ liệu có hai phần đều bằng $25\\%$.",
    "pedagogicalNote": "Nhớ công thức chuyển đổi giữa tỉ lệ phần trăm $p\\%$ và góc ở tâm: $\\alpha = 3{,}6^\\circ \\cdot p$."
  },
  {
    "id": "c5-nb-086",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Nhận biết",
    "content": "Phát biểu nào sau đây SAI khi nói về biểu đồ hình quạt tròn?",
    "options": [
      "Tổng các góc ở tâm bằng $360^\\circ$",
      "Dùng để so sánh tỉ lệ các phần với toàn thể",
      "Có thể vẽ các hình quạt mà tổng phần trăm bằng $120\\%$",
      "Phần trăm lớn hơn thì góc ở tâm lớn hơn"
    ],
    "correctAnswer": 2,
    "explanation": "Tổng các tỉ lệ phần trăm trên biểu đồ hình quạt tròn luôn phải bằng $100\\%$.",
    "pedagogicalNote": "Nhớ công thức chuyển đổi giữa tỉ lệ phần trăm $p\\%$ và góc ở tâm: $\\alpha = 3{,}6^\\circ \\cdot p$."
  },
  {
    "id": "c5-nb-087",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Nhận biết",
    "content": "Một hình quạt tròn biểu diễn tỉ lệ $75\\%$ (chiếm $\\frac{3}{4}$ hình tròn) có góc ở tâm là:",
    "options": [
      "$270^\\circ$",
      "$180^\\circ$",
      "$90^\\circ$",
      "$240^\\circ$"
    ],
    "correctAnswer": 0,
    "explanation": "Số đo góc ở tâm là $360^\\circ \\cdot 75\\% = 270^\\circ$.",
    "pedagogicalNote": "Nhớ công thức chuyển đổi giữa tỉ lệ phần trăm $p\\%$ và góc ở tâm: $\\alpha = 3{,}6^\\circ \\cdot p$."
  },
  {
    "id": "c5-nb-088",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Nhận biết",
    "content": "Biểu đồ hình quạt tròn cho biết tỉ lệ các loại kem bán trong ngày: Sôcôla $35\\%$, Vani $25\\%$, Dâu $25\\%$, Dừa $15\\%$. Nhận xét nào ĐÚNG?",
    "options": [
      "Kem Dừa bán được nhiều nhất",
      "Kem Sôcôla chiếm một nửa tổng số kem",
      "Kem Vani và kem Dâu bán được bằng nhau",
      "Tổng kem Vani và Dừa lớn hơn $50\\%$"
    ],
    "correctAnswer": 2,
    "explanation": "Kem Vani và kem Dâu đều chiếm $25\\%$ nên số lượng bán được bằng nhau.",
    "pedagogicalNote": "Nhớ công thức chuyển đổi giữa tỉ lệ phần trăm $p\\%$ và góc ở tâm: $\\alpha = 3{,}6^\\circ \\cdot p$."
  },
  {
    "id": "c5-nb-089",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Nhận biết",
    "content": "Khi muốn vẽ biểu đồ hình quạt tròn từ bảng số liệu tuyệt đối (ví dụ số lượng học sinh từng loại), bước đầu tiên ta cần làm là gì?",
    "options": [
      "Tính tỉ lệ phần trăm của từng thành phần so với tổng số",
      "Lấy ngay số lượng học sinh làm số đo độ",
      "Vẽ hai trục hoành và trục tung",
      "Bỏ qua số liệu nhỏ nhất"
    ],
    "correctAnswer": 0,
    "explanation": "Phải quy đổi số liệu từng phần ra tỉ lệ phần trăm (và góc ở tâm tương ứng) trước khi vẽ hình quạt.",
    "pedagogicalNote": "Nhớ công thức chuyển đổi giữa tỉ lệ phần trăm $p\\%$ và góc ở tâm: $\\alpha = 3{,}6^\\circ \\cdot p$."
  },
  {
    "id": "c5-nb-090",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Nhận biết",
    "content": "Nếu tổng giá trị dữ liệu thay đổi từ $100$ lên $200$, nhưng tỉ lệ phần trăm của các thành phần giữ nguyên, thì góc ở tâm các hình quạt trên biểu đồ quạt tròn:",
    "options": [
      "Tăng gấp đôi",
      "Giảm một nửa",
      "Không thay đổi",
      "Tăng thêm $100^\\circ$"
    ],
    "correctAnswer": 2,
    "explanation": "Biểu đồ quạt tròn biểu diễn tỉ lệ phần trăm, nếu tỉ lệ phần trăm không đổi thì các góc ở tâm giữ nguyên.",
    "pedagogicalNote": "Nhớ công thức chuyển đổi giữa tỉ lệ phần trăm $p\\%$ và góc ở tâm: $\\alpha = 3{,}6^\\circ \\cdot p$."
  },
  {
    "id": "c5-nb-091",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Nhận biết",
    "content": "Trên biểu đồ hình quạt tròn, hình quạt biểu diễn tỉ lệ $5\\%$ có góc ở tâm bằng:",
    "options": [
      "$18^\\circ$",
      "$5^\\circ$",
      "$36^\\circ$",
      "$9^\\circ$"
    ],
    "correctAnswer": 0,
    "explanation": "Góc ở tâm bằng $360^\\circ \\cdot 5\\% = 18^\\circ$.",
    "pedagogicalNote": "Nhớ công thức chuyển đổi giữa tỉ lệ phần trăm $p\\%$ và góc ở tâm: $\\alpha = 3{,}6^\\circ \\cdot p$."
  },
  {
    "id": "c5-th-092",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Thông hiểu",
    "content": "Trên biểu đồ hình quạt tròn, một hình quạt biểu diễn tỉ lệ $15\\%$ tổng thể. Số đo góc ở tâm của hình quạt đó là:",
    "options": [
      " $15^\\circ$",
      " $72^\\circ$",
      " $54^\\circ$",
      " $306^\\circ$"
    ],
    "correctAnswer": 2,
    "explanation": "Số đo góc ở tâm tương ứng là $360^\\circ \\cdot 15\\% = 3{,}6^\\circ \\cdot 15 = 54^\\circ$.",
    "pedagogicalNote": "Nhân tỉ lệ phần trăm với $3{,}6^\\circ$ (vì $100\\%$ là $360^\\circ$)."
  },
  {
    "id": "c5-th-093",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Thông hiểu",
    "content": "Trên biểu đồ hình quạt tròn, một hình quạt biểu diễn tỉ lệ $20\\%$ tổng thể. Số đo góc ở tâm của hình quạt đó là:",
    "options": [
      " $72^\\circ$",
      " $20^\\circ$",
      " $90^\\circ$",
      " $288^\\circ$"
    ],
    "correctAnswer": 0,
    "explanation": "Số đo góc ở tâm tương ứng là $360^\\circ \\cdot 20\\% = 3{,}6^\\circ \\cdot 20 = 72^\\circ$.",
    "pedagogicalNote": "Nhân tỉ lệ phần trăm với $3{,}6^\\circ$ (vì $100\\%$ là $360^\\circ$)."
  },
  {
    "id": "c5-th-094",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Thông hiểu",
    "content": "Trên biểu đồ hình quạt tròn, một hình quạt biểu diễn tỉ lệ $30\\%$ tổng thể. Số đo góc ở tâm của hình quạt đó là:",
    "options": [
      " $30^\\circ$",
      " $126^\\circ$",
      " $108^\\circ$",
      " $252^\\circ$"
    ],
    "correctAnswer": 2,
    "explanation": "Số đo góc ở tâm tương ứng là $360^\\circ \\cdot 30\\% = 3{,}6^\\circ \\cdot 30 = 108^\\circ$.",
    "pedagogicalNote": "Nhân tỉ lệ phần trăm với $3{,}6^\\circ$ (vì $100\\%$ là $360^\\circ$)."
  },
  {
    "id": "c5-th-095",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Thông hiểu",
    "content": "Trên biểu đồ hình quạt tròn, một hình quạt biểu diễn tỉ lệ $35\\%$ tổng thể. Số đo góc ở tâm của hình quạt đó là:",
    "options": [
      " $126^\\circ$",
      " $35^\\circ$",
      " $144^\\circ$",
      " $234^\\circ$"
    ],
    "correctAnswer": 0,
    "explanation": "Số đo góc ở tâm tương ứng là $360^\\circ \\cdot 35\\% = 3{,}6^\\circ \\cdot 35 = 126^\\circ$.",
    "pedagogicalNote": "Nhân tỉ lệ phần trăm với $3{,}6^\\circ$ (vì $100\\%$ là $360^\\circ$)."
  },
  {
    "id": "c5-th-096",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Thông hiểu",
    "content": "Trên biểu đồ hình quạt tròn, một hình quạt biểu diễn tỉ lệ $40\\%$ tổng thể. Số đo góc ở tâm của hình quạt đó là:",
    "options": [
      " $40^\\circ$",
      " $162^\\circ$",
      " $144^\\circ$",
      " $216^\\circ$"
    ],
    "correctAnswer": 2,
    "explanation": "Số đo góc ở tâm tương ứng là $360^\\circ \\cdot 40\\% = 3{,}6^\\circ \\cdot 40 = 144^\\circ$.",
    "pedagogicalNote": "Nhân tỉ lệ phần trăm với $3{,}6^\\circ$ (vì $100\\%$ là $360^\\circ$)."
  },
  {
    "id": "c5-th-097",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Thông hiểu",
    "content": "Trên biểu đồ hình quạt tròn, một hình quạt biểu diễn tỉ lệ $45\\%$ tổng thể. Số đo góc ở tâm của hình quạt đó là:",
    "options": [
      " $162^\\circ$",
      " $45^\\circ$",
      " $180^\\circ$",
      " $198^\\circ$"
    ],
    "correctAnswer": 0,
    "explanation": "Số đo góc ở tâm tương ứng là $360^\\circ \\cdot 45\\% = 3{,}6^\\circ \\cdot 45 = 162^\\circ$.",
    "pedagogicalNote": "Nhân tỉ lệ phần trăm với $3{,}6^\\circ$ (vì $100\\%$ là $360^\\circ$)."
  },
  {
    "id": "c5-th-098",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Thông hiểu",
    "content": "Một hình quạt trong biểu đồ hình quạt tròn có góc ở tâm bằng $54^\\circ$. Tỉ lệ phần trăm mà hình quạt đó biểu diễn là:",
    "options": [
      " $20\\%$",
      " $85\\%$",
      " $15\\%$",
      " $27\\%$"
    ],
    "correctAnswer": 2,
    "explanation": "Tỉ lệ phần trăm tương ứng là $\\frac{54^\\circ}{360^\\circ} \\cdot 100\\% = 15\\%$.",
    "pedagogicalNote": "Lấy số đo góc chia cho $360^\\circ$ rồi nhân với $100\\%$ (hoặc chia cho $3{,}6$)."
  },
  {
    "id": "c5-th-099",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Thông hiểu",
    "content": "Một hình quạt trong biểu đồ hình quạt tròn có góc ở tâm bằng $108^\\circ$. Tỉ lệ phần trăm mà hình quạt đó biểu diễn là:",
    "options": [
      " $30\\%$",
      " $35\\%$",
      " $70\\%$",
      " $54\\%$"
    ],
    "correctAnswer": 0,
    "explanation": "Tỉ lệ phần trăm tương ứng là $\\frac{108^\\circ}{360^\\circ} \\cdot 100\\% = 30\\%$.",
    "pedagogicalNote": "Lấy số đo góc chia cho $360^\\circ$ rồi nhân với $100\\%$ (hoặc chia cho $3{,}6$)."
  },
  {
    "id": "c5-th-100",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Thông hiểu",
    "content": "Một hình quạt trong biểu đồ hình quạt tròn có góc ở tâm bằng $126^\\circ$. Tỉ lệ phần trăm mà hình quạt đó biểu diễn là:",
    "options": [
      " $40\\%$",
      " $65\\%$",
      " $35\\%$",
      " $63\\%$"
    ],
    "correctAnswer": 2,
    "explanation": "Tỉ lệ phần trăm tương ứng là $\\frac{126^\\circ}{360^\\circ} \\cdot 100\\% = 35\\%$.",
    "pedagogicalNote": "Lấy số đo góc chia cho $360^\\circ$ rồi nhân với $100\\%$ (hoặc chia cho $3{,}6$)."
  },
  {
    "id": "c5-th-101",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Thông hiểu",
    "content": "Một hình quạt trong biểu đồ hình quạt tròn có góc ở tâm bằng $144^\\circ$. Tỉ lệ phần trăm mà hình quạt đó biểu diễn là:",
    "options": [
      " $40\\%$",
      " $45\\%$",
      " $60\\%$",
      " $72\\%$"
    ],
    "correctAnswer": 0,
    "explanation": "Tỉ lệ phần trăm tương ứng là $\\frac{144^\\circ}{360^\\circ} \\cdot 100\\% = 40\\%$.",
    "pedagogicalNote": "Lấy số đo góc chia cho $360^\\circ$ rồi nhân với $100\\%$ (hoặc chia cho $3{,}6$)."
  },
  {
    "id": "c5-th-102",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Thông hiểu",
    "content": "Một hình quạt trong biểu đồ hình quạt tròn có góc ở tâm bằng $162^\\circ$. Tỉ lệ phần trăm mà hình quạt đó biểu diễn là:",
    "options": [
      " $50\\%$",
      " $55\\%$",
      " $45\\%$",
      " $81\\%$"
    ],
    "correctAnswer": 2,
    "explanation": "Tỉ lệ phần trăm tương ứng là $\\frac{162^\\circ}{360^\\circ} \\cdot 100\\% = 45\\%$.",
    "pedagogicalNote": "Lấy số đo góc chia cho $360^\\circ$ rồi nhân với $100\\%$ (hoặc chia cho $3{,}6$)."
  },
  {
    "id": "c5-th-103",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Thông hiểu",
    "content": "Một hình quạt trong biểu đồ hình quạt tròn có góc ở tâm bằng $216^\\circ$. Tỉ lệ phần trăm mà hình quạt đó biểu diễn là:",
    "options": [
      " $60\\%$",
      " $65\\%$",
      " $40\\%$",
      " $108\\%$"
    ],
    "correctAnswer": 0,
    "explanation": "Tỉ lệ phần trăm tương ứng là $\\frac{216^\\circ}{360^\\circ} \\cdot 100\\% = 60\\%$.",
    "pedagogicalNote": "Lấy số đo góc chia cho $360^\\circ$ rồi nhân với $100\\%$ (hoặc chia cho $3{,}6$)."
  },
  {
    "id": "c5-th-104",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Thông hiểu",
    "content": "Biểu đồ hình quạt tròn thống kê trên tổng số $200$ đối tượng cho biết tỉ lệ nhóm máu B chiếm $30\\%$. Số lượng nhóm máu B tương ứng là:",
    "options": [
      " $70$",
      " $140$",
      " $60$",
      " $30$"
    ],
    "correctAnswer": 2,
    "explanation": "Số lượng tương ứng là $200 \\cdot 30\\% = 60$.",
    "pedagogicalNote": "Số lượng phần bằng tổng thể nhân với tỉ lệ phần trăm."
  },
  {
    "id": "c5-th-105",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Thông hiểu",
    "content": "Biểu đồ hình quạt tròn thống kê trên tổng số $150$ đối tượng cho biết tỉ lệ học sinh chọn môn Bơi lội chiếm $20\\%$. Số lượng học sinh chọn môn Bơi lội tương ứng là:",
    "options": [
      " $30$",
      " $40$",
      " $120$",
      " $20$"
    ],
    "correctAnswer": 0,
    "explanation": "Số lượng tương ứng là $150 \\cdot 20\\% = 30$.",
    "pedagogicalNote": "Số lượng phần bằng tổng thể nhân với tỉ lệ phần trăm."
  },
  {
    "id": "c5-th-106",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Thông hiểu",
    "content": "Biểu đồ hình quạt tròn thống kê trên tổng số $300$ đối tượng cho biết tỉ lệ sản phẩm loại A chiếm $35\\%$. Số lượng sản phẩm loại A tương ứng là:",
    "options": [
      " $115$",
      " $195$",
      " $105$",
      " $35$"
    ],
    "correctAnswer": 2,
    "explanation": "Số lượng tương ứng là $300 \\cdot 35\\% = 105$.",
    "pedagogicalNote": "Số lượng phần bằng tổng thể nhân với tỉ lệ phần trăm."
  },
  {
    "id": "c5-th-107",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Thông hiểu",
    "content": "Biểu đồ hình quạt tròn thống kê trên tổng số $400$ đối tượng cho biết tỉ lệ hộ gia đình phân loại rác chiếm $15\\%$. Số lượng hộ gia đình phân loại rác tương ứng là:",
    "options": [
      " $60$",
      " $70$",
      " $340$",
      " $15$"
    ],
    "correctAnswer": 0,
    "explanation": "Số lượng tương ứng là $400 \\cdot 15\\% = 60$.",
    "pedagogicalNote": "Số lượng phần bằng tổng thể nhân với tỉ lệ phần trăm."
  },
  {
    "id": "c5-th-108",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Thông hiểu",
    "content": "Biểu đồ hình quạt tròn thống kê trên tổng số $250$ đối tượng cho biết tỉ lệ vé xem phim buổi tối chiếm $40\\%$. Số lượng vé xem phim buổi tối tương ứng là:",
    "options": [
      " $110$",
      " $150$",
      " $100$",
      " $40$"
    ],
    "correctAnswer": 2,
    "explanation": "Số lượng tương ứng là $250 \\cdot 40\\% = 100$.",
    "pedagogicalNote": "Số lượng phần bằng tổng thể nhân với tỉ lệ phần trăm."
  },
  {
    "id": "c5-th-109",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Thông hiểu",
    "content": "Biểu đồ hình quạt tròn thống kê trên tổng số $500$ đối tượng cho biết tỉ lệ cây ăn quả chiếm $18\\%$. Số lượng cây ăn quả tương ứng là:",
    "options": [
      " $90$",
      " $100$",
      " $410$",
      " $18$"
    ],
    "correctAnswer": 0,
    "explanation": "Số lượng tương ứng là $500 \\cdot 18\\% = 90$.",
    "pedagogicalNote": "Số lượng phần bằng tổng thể nhân với tỉ lệ phần trăm."
  },
  {
    "id": "c5-th-110",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Thông hiểu",
    "content": "Biểu đồ hình quạt tròn thống kê trên tổng số $120$ đối tượng cho biết tỉ lệ học sinh đi xe buýt chiếm $25\\%$. Số lượng học sinh đi xe buýt tương ứng là:",
    "options": [
      " $40$",
      " $90$",
      " $30$",
      " $25$"
    ],
    "correctAnswer": 2,
    "explanation": "Số lượng tương ứng là $120 \\cdot 25\\% = 30$.",
    "pedagogicalNote": "Số lượng phần bằng tổng thể nhân với tỉ lệ phần trăm."
  },
  {
    "id": "c5-vd-111",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Vận dụng",
    "content": "Một cuộc khảo sát trên $200$ học sinh (mỗi em chọn $1$ môn) được biểu diễn trên biểu đồ hình quạt tròn gồm $3$ môn: Bóng đá chiếm $45\\%$, Cầu lông chiếm $25\\%$, còn lại là Bơi lội. Số học sinh chọn môn Bơi lội là:",
    "options": [
      " $60$ học sinh",
      " $50$ học sinh",
      " $140$ học sinh",
      " $75$ học sinh"
    ],
    "correctAnswer": 0,
    "explanation": "Tỉ lệ học sinh chọn Bơi lội là $100\\% - (45\\% + 25\\%) = 30\\%$. Số học sinh chọn Bơi lội là $200 \\cdot 30\\% = 60$ học sinh.",
    "pedagogicalNote": "Tìm tỉ lệ % phần còn lại bằng cách lấy $100\\%$ trừ tổng các phần đã biết."
  },
  {
    "id": "c5-vd-112",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Vận dụng",
    "content": "Một cuộc khảo sát trên $300$ học sinh (mỗi em chọn $1$ môn) được biểu diễn trên biểu đồ hình quạt tròn gồm $3$ môn: Bóng đá chiếm $35\\%$, Cầu lông chiếm $20\\%$, còn lại là Bơi lội. Số học sinh chọn môn Bơi lội là:",
    "options": [
      " $60$ học sinh",
      " $165$ học sinh",
      " $135$ học sinh",
      " $150$ học sinh"
    ],
    "correctAnswer": 2,
    "explanation": "Tỉ lệ học sinh chọn Bơi lội là $100\\% - (35\\% + 20\\%) = 45\\%$. Số học sinh chọn Bơi lội là $300 \\cdot 45\\% = 135$ học sinh.",
    "pedagogicalNote": "Tìm tỉ lệ % phần còn lại bằng cách lấy $100\\%$ trừ tổng các phần đã biết."
  },
  {
    "id": "c5-vd-113",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Vận dụng",
    "content": "Một cuộc khảo sát trên $400$ học sinh (mỗi em chọn $1$ môn) được biểu diễn trên biểu đồ hình quạt tròn gồm $3$ môn: Bóng đá chiếm $55\\%$, Cầu lông chiếm $15\\%$, còn lại là Bơi lội. Số học sinh chọn môn Bơi lội là:",
    "options": [
      " $120$ học sinh",
      " $60$ học sinh",
      " $280$ học sinh",
      " $135$ học sinh"
    ],
    "correctAnswer": 0,
    "explanation": "Tỉ lệ học sinh chọn Bơi lội là $100\\% - (55\\% + 15\\%) = 30\\%$. Số học sinh chọn Bơi lội là $400 \\cdot 30\\% = 120$ học sinh.",
    "pedagogicalNote": "Tìm tỉ lệ % phần còn lại bằng cách lấy $100\\%$ trừ tổng các phần đã biết."
  },
  {
    "id": "c5-vd-114",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Vận dụng",
    "content": "Một cuộc khảo sát trên $160$ học sinh (mỗi em chọn $1$ môn) được biểu diễn trên biểu đồ hình quạt tròn gồm $3$ môn: Bóng đá chiếm $45\\%$, Cầu lông chiếm $30\\%$, còn lại là Bơi lội. Số học sinh chọn môn Bơi lội là:",
    "options": [
      " $48$ học sinh",
      " $120$ học sinh",
      " $40$ học sinh",
      " $55$ học sinh"
    ],
    "correctAnswer": 2,
    "explanation": "Tỉ lệ học sinh chọn Bơi lội là $100\\% - (45\\% + 30\\%) = 25\\%$. Số học sinh chọn Bơi lội là $160 \\cdot 25\\% = 40$ học sinh.",
    "pedagogicalNote": "Tìm tỉ lệ % phần còn lại bằng cách lấy $100\\%$ trừ tổng các phần đã biết."
  },
  {
    "id": "c5-vd-115",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Vận dụng",
    "content": "Một cuộc khảo sát trên $250$ học sinh (mỗi em chọn $1$ môn) được biểu diễn trên biểu đồ hình quạt tròn gồm $3$ môn: Bóng đá chiếm $52\\%$, Cầu lông chiếm $18\\%$, còn lại là Bơi lội. Số học sinh chọn môn Bơi lội là:",
    "options": [
      " $75$ học sinh",
      " $45$ học sinh",
      " $175$ học sinh",
      " $90$ học sinh"
    ],
    "correctAnswer": 0,
    "explanation": "Tỉ lệ học sinh chọn Bơi lội là $100\\% - (52\\% + 18\\%) = 30\\%$. Số học sinh chọn Bơi lội là $250 \\cdot 30\\% = 75$ học sinh.",
    "pedagogicalNote": "Tìm tỉ lệ % phần còn lại bằng cách lấy $100\\%$ trừ tổng các phần đã biết."
  },
  {
    "id": "c5-vd-116",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Vận dụng",
    "content": "Một cuộc khảo sát trên $500$ học sinh (mỗi em chọn $1$ môn) được biểu diễn trên biểu đồ hình quạt tròn gồm $3$ môn: Bóng đá chiếm $48\\%$, Cầu lông chiếm $22\\%$, còn lại là Bơi lội. Số học sinh chọn môn Bơi lội là:",
    "options": [
      " $110$ học sinh",
      " $350$ học sinh",
      " $150$ học sinh",
      " $165$ học sinh"
    ],
    "correctAnswer": 2,
    "explanation": "Tỉ lệ học sinh chọn Bơi lội là $100\\% - (48\\% + 22\\%) = 30\\%$. Số học sinh chọn Bơi lội là $500 \\cdot 30\\% = 150$ học sinh.",
    "pedagogicalNote": "Tìm tỉ lệ % phần còn lại bằng cách lấy $100\\%$ trừ tổng các phần đã biết."
  },
  {
    "id": "c5-vd-117",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Vận dụng",
    "content": "Trên biểu đồ hình quạt tròn về cơ cấu sách trong thư viện, hình quạt biểu diễn Sách Giáo Khoa chiếm $15\\%$ và tương ứng với $36$ cuốn sách. Tổng số sách có trong thư viện đó là:",
    "options": [
      " $240$ cuốn",
      " $200$ cuốn",
      " $300$ cuốn",
      " $72$ cuốn"
    ],
    "correctAnswer": 0,
    "explanation": "Tổng số sách của thư viện là $\\frac{36}{15\\%} = \\frac{36 \\cdot 100}{15} = 240$ cuốn.",
    "pedagogicalNote": "Tìm một số khi biết giá trị phần trăm của nó: lấy giá trị chia cho tỉ lệ phần trăm."
  },
  {
    "id": "c5-vd-118",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Vận dụng",
    "content": "Trên biểu đồ hình quạt tròn về cơ cấu sách trong thư viện, hình quạt biểu diễn Sách Giáo Khoa chiếm $25\\%$ và tương ứng với $60$ cuốn sách. Tổng số sách có trong thư viện đó là:",
    "options": [
      " $200$ cuốn",
      " $300$ cuốn",
      " $240$ cuốn",
      " $120$ cuốn"
    ],
    "correctAnswer": 2,
    "explanation": "Tổng số sách của thư viện là $\\frac{60}{25\\%} = \\frac{60 \\cdot 100}{25} = 240$ cuốn.",
    "pedagogicalNote": "Tìm một số khi biết giá trị phần trăm của nó: lấy giá trị chia cho tỉ lệ phần trăm."
  },
  {
    "id": "c5-vd-119",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Vận dụng",
    "content": "Trên biểu đồ hình quạt tròn về cơ cấu sách trong thư viện, hình quạt biểu diễn Sách Giáo Khoa chiếm $30\\%$ và tương ứng với $72$ cuốn sách. Tổng số sách có trong thư viện đó là:",
    "options": [
      " $240$ cuốn",
      " $200$ cuốn",
      " $300$ cuốn",
      " $144$ cuốn"
    ],
    "correctAnswer": 0,
    "explanation": "Tổng số sách của thư viện là $\\frac{72}{30\\%} = \\frac{72 \\cdot 100}{30} = 240$ cuốn.",
    "pedagogicalNote": "Tìm một số khi biết giá trị phần trăm của nó: lấy giá trị chia cho tỉ lệ phần trăm."
  },
  {
    "id": "c5-vd-120",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Vận dụng",
    "content": "Trên biểu đồ hình quạt tròn về cơ cấu sách trong thư viện, hình quạt biểu diễn Sách Giáo Khoa chiếm $45\\%$ và tương ứng với $90$ cuốn sách. Tổng số sách có trong thư viện đó là:",
    "options": [
      " $160$ cuốn",
      " $260$ cuốn",
      " $200$ cuốn",
      " $180$ cuốn"
    ],
    "correctAnswer": 2,
    "explanation": "Tổng số sách của thư viện là $\\frac{90}{45\\%} = \\frac{90 \\cdot 100}{45} = 200$ cuốn.",
    "pedagogicalNote": "Tìm một số khi biết giá trị phần trăm của nó: lấy giá trị chia cho tỉ lệ phần trăm."
  },
  {
    "id": "c5-vd-121",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Vận dụng",
    "content": "Trên biểu đồ hình quạt tròn về cơ cấu sách trong thư viện, hình quạt biểu diễn Sách Giáo Khoa chiếm $20\\%$ và tương ứng với $42$ cuốn sách. Tổng số sách có trong thư viện đó là:",
    "options": [
      " $210$ cuốn",
      " $170$ cuốn",
      " $270$ cuốn",
      " $84$ cuốn"
    ],
    "correctAnswer": 0,
    "explanation": "Tổng số sách của thư viện là $\\frac{42}{20\\%} = \\frac{42 \\cdot 100}{20} = 210$ cuốn.",
    "pedagogicalNote": "Tìm một số khi biết giá trị phần trăm của nó: lấy giá trị chia cho tỉ lệ phần trăm."
  },
  {
    "id": "c5-vd-122",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Vận dụng",
    "content": "Trên biểu đồ hình quạt tròn về cơ cấu sách trong thư viện, hình quạt biểu diễn Sách Giáo Khoa chiếm $35\\%$ và tương ứng với $105$ cuốn sách. Tổng số sách có trong thư viện đó là:",
    "options": [
      " $260$ cuốn",
      " $360$ cuốn",
      " $300$ cuốn",
      " $210$ cuốn"
    ],
    "correctAnswer": 2,
    "explanation": "Tổng số sách của thư viện là $\\frac{105}{35\\%} = \\frac{105 \\cdot 100}{35} = 300$ cuốn.",
    "pedagogicalNote": "Tìm một số khi biết giá trị phần trăm của nó: lấy giá trị chia cho tỉ lệ phần trăm."
  },
  {
    "id": "c5-vd-123",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Vận dụng",
    "content": "Một trang trại nuôi tổng cộng $400$ con gia súc và gia cầm, được biểu diễn trên biểu đồ hình quạt tròn: Gà chiếm $40\\%$, Vịt chiếm $25\\%$, Lợn chiếm $20\\%$, còn lại là Bò. Số con Gà nhiều hơn số con Bò là bao nhiêu con?",
    "options": [
      " $100$ con",
      " $220$ con",
      " $60$ con",
      " $160$ con"
    ],
    "correctAnswer": 0,
    "explanation": "Tỉ lệ Bò chiếm là $100\\% - (40\\% + 25\\% + 20\\%) = 15\\%$. Gà nhiều hơn Bò là $40\\% - 15\\% = 25\\%$ tổng số con, tức $400 \\cdot 25\\% = 100$ con.",
    "pedagogicalNote": "Có thể trừ hai tỉ lệ phần trăm trước rồi nhân với tổng số, rất nhanh và ít sai sót."
  },
  {
    "id": "c5-vd-124",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Vận dụng",
    "content": "Một trang trại nuôi tổng cộng $200$ con gia súc và gia cầm, được biểu diễn trên biểu đồ hình quạt tròn: Gà chiếm $45\\%$, Vịt chiếm $30\\%$, Lợn chiếm $15\\%$, còn lại là Bò. Số con Gà nhiều hơn số con Bò là bao nhiêu con?",
    "options": [
      " $110$ con",
      " $20$ con",
      " $70$ con",
      " $90$ con"
    ],
    "correctAnswer": 2,
    "explanation": "Tỉ lệ Bò chiếm là $100\\% - (45\\% + 30\\% + 15\\%) = 10\\%$. Gà nhiều hơn Bò là $45\\% - 10\\% = 35\\%$ tổng số con, tức $200 \\cdot 35\\% = 70$ con.",
    "pedagogicalNote": "Có thể trừ hai tỉ lệ phần trăm trước rồi nhân với tổng số, rất nhanh và ít sai sót."
  },
  {
    "id": "c5-vd-125",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Vận dụng",
    "content": "Một trang trại nuôi tổng cộng $500$ con gia súc và gia cầm, được biểu diễn trên biểu đồ hình quạt tròn: Gà chiếm $38\\%$, Vịt chiếm $22\\%$, Lợn chiếm $25\\%$, còn lại là Bò. Số con Gà nhiều hơn số con Bò là bao nhiêu con?",
    "options": [
      " $115$ con",
      " $265$ con",
      " $75$ con",
      " $190$ con"
    ],
    "correctAnswer": 0,
    "explanation": "Tỉ lệ Bò chiếm là $100\\% - (38\\% + 22\\% + 25\\%) = 15\\%$. Gà nhiều hơn Bò là $38\\% - 15\\% = 23\\%$ tổng số con, tức $500 \\cdot 23\\% = 115$ con.",
    "pedagogicalNote": "Có thể trừ hai tỉ lệ phần trăm trước rồi nhân với tổng số, rất nhanh và ít sai sót."
  },
  {
    "id": "c5-vd-126",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Vận dụng",
    "content": "Một trang trại nuôi tổng cộng $300$ con gia súc và gia cầm, được biểu diễn trên biểu đồ hình quạt tròn: Gà chiếm $50\\%$, Vịt chiếm $20\\%$, Lợn chiếm $15\\%$, còn lại là Bò. Số con Gà nhiều hơn số con Bò là bao nhiêu con?",
    "options": [
      " $195$ con",
      " $45$ con",
      " $105$ con",
      " $150$ con"
    ],
    "correctAnswer": 2,
    "explanation": "Tỉ lệ Bò chiếm là $100\\% - (50\\% + 20\\% + 15\\%) = 15\\%$. Gà nhiều hơn Bò là $50\\% - 15\\% = 35\\%$ tổng số con, tức $300 \\cdot 35\\% = 105$ con.",
    "pedagogicalNote": "Có thể trừ hai tỉ lệ phần trăm trước rồi nhân với tổng số, rất nhanh và ít sai sót."
  },
  {
    "id": "c5-vd-127",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Vận dụng",
    "content": "Một trang trại nuôi tổng cộng $600$ con gia súc và gia cầm, được biểu diễn trên biểu đồ hình quạt tròn: Gà chiếm $42\\%$, Vịt chiếm $28\\%$, Lợn chiếm $18\\%$, còn lại là Bò. Số con Gà nhiều hơn số con Bò là bao nhiêu con?",
    "options": [
      " $180$ con",
      " $324$ con",
      " $72$ con",
      " $252$ con"
    ],
    "correctAnswer": 0,
    "explanation": "Tỉ lệ Bò chiếm là $100\\% - (42\\% + 28\\% + 18\\%) = 12\\%$. Gà nhiều hơn Bò là $42\\% - 12\\% = 30\\%$ tổng số con, tức $600 \\cdot 30\\% = 180$ con.",
    "pedagogicalNote": "Có thể trừ hai tỉ lệ phần trăm trước rồi nhân với tổng số, rất nhanh và ít sai sót."
  },
  {
    "id": "c5-vd-128",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Vận dụng",
    "content": "Một trang trại nuôi tổng cộng $250$ con gia súc và gia cầm, được biểu diễn trên biểu đồ hình quạt tròn: Gà chiếm $44\\%$, Vịt chiếm $24\\%$, Lợn chiếm $20\\%$, còn lại là Bò. Số con Gà nhiều hơn số con Bò là bao nhiêu con?",
    "options": [
      " $140$ con",
      " $30$ con",
      " $80$ con",
      " $110$ con"
    ],
    "correctAnswer": 2,
    "explanation": "Tỉ lệ Bò chiếm là $100\\% - (44\\% + 24\\% + 20\\%) = 12\\%$. Gà nhiều hơn Bò là $44\\% - 12\\% = 32\\%$ tổng số con, tức $250 \\cdot 32\\% = 80$ con.",
    "pedagogicalNote": "Có thể trừ hai tỉ lệ phần trăm trước rồi nhân với tổng số, rất nhanh và ít sai sót."
  },
  {
    "id": "c5-vd-129",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-18",
    "lessonTitle": "Bài 18: Biểu đồ hình quạt tròn",
    "difficulty": "Vận dụng",
    "content": "Một trang trại nuôi tổng cộng $1000$ con gia súc và gia cầm, được biểu diễn trên biểu đồ hình quạt tròn: Gà chiếm $35\\%$, Vịt chiếm $25\\%$, Lợn chiếm $22\\%$, còn lại là Bò. Số con Gà nhiều hơn số con Bò là bao nhiêu con?",
    "options": [
      " $170$ con",
      " $530$ con",
      " $180$ con",
      " $350$ con"
    ],
    "correctAnswer": 0,
    "explanation": "Tỉ lệ Bò chiếm là $100\\% - (35\\% + 25\\% + 22\\%) = 18\\%$. Gà nhiều hơn Bò là $35\\% - 18\\% = 17\\%$ tổng số con, tức $1000 \\cdot 17\\% = 170$ con.",
    "pedagogicalNote": "Có thể trừ hai tỉ lệ phần trăm trước rồi nhân với tổng số, rất nhanh và ít sai sót."
  },
  {
    "id": "c5-nb-130",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Nhận biết",
    "content": "Biểu đồ đoạn thẳng thường có những thành phần chính nào?",
    "options": [
      "Hình tròn chia thành nhiều nan quạt tô màu",
      "Các hình tròn đồng tâm không có trục",
      "Tiêu đề, trục ngang (thời gian), trục đứng (đại lượng), các điểm biểu diễn nối bằng đoạn thẳng",
      "Bảng chữ cái theo thứ tự từ A đến Z"
    ],
    "correctAnswer": 2,
    "explanation": "Biểu đồ đoạn thẳng gồm tiêu đề, hai trục vuông góc (ngang là thời gian, đứng là đại lượng), các điểm tọa độ và các đoạn thẳng nối liên tiếp.",
    "pedagogicalNote": "Biểu đồ đoạn thẳng dùng trục ngang cho thời gian, trục đứng cho đại lượng và quan sát độ dốc để đọc xu thế."
  },
  {
    "id": "c5-nb-131",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Nhận biết",
    "content": "Trên biểu đồ đoạn thẳng, trục nằm ngang thường biểu diễn đại lượng nào?",
    "options": [
      "Các mốc thời gian (giờ, ngày, tháng, năm...)",
      "Tỉ lệ phần trăm các nhóm máu",
      "Tên các loại trái cây",
      "Số đo góc ở tâm"
    ],
    "correctAnswer": 0,
    "explanation": "Trục ngang trong biểu đồ đoạn thẳng dùng để ghi các mốc thời gian.",
    "pedagogicalNote": "Biểu đồ đoạn thẳng dùng trục ngang cho thời gian, trục đứng cho đại lượng và quan sát độ dốc để đọc xu thế."
  },
  {
    "id": "c5-nb-132",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Nhận biết",
    "content": "Trên biểu đồ đoạn thẳng, trục thẳng đứng dùng để biểu diễn:",
    "options": [
      "Chỉ số thứ tự của học sinh",
      "Tên các tháng trong năm",
      "Độ lớn của đại lượng đang theo dõi tại mỗi mốc thời gian",
      "Tổng phần trăm luôn bằng $100\\%$"
    ],
    "correctAnswer": 2,
    "explanation": "Trục đứng biểu diễn giá trị (độ lớn) của đại lượng theo từng mốc thời gian.",
    "pedagogicalNote": "Biểu đồ đoạn thẳng dùng trục ngang cho thời gian, trục đứng cho đại lượng và quan sát độ dốc để đọc xu thế."
  },
  {
    "id": "c5-nb-133",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Nhận biết",
    "content": "Nếu đoạn thẳng nối từ mốc thời gian trước sang mốc thời gian sau có hướng đi lên từ trái sang phải, điều đó thể hiện:",
    "options": [
      "Đại lượng đang tăng lên",
      "Đại lượng đang giảm xuống",
      "Đại lượng không thay đổi",
      "Dữ liệu bị thiếu"
    ],
    "correctAnswer": 0,
    "explanation": "Đoạn thẳng đi lên cho thấy giá trị ở mốc sau lớn hơn mốc trước (tăng).",
    "pedagogicalNote": "Biểu đồ đoạn thẳng dùng trục ngang cho thời gian, trục đứng cho đại lượng và quan sát độ dốc để đọc xu thế."
  },
  {
    "id": "c5-nb-134",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Nhận biết",
    "content": "Nếu đoạn thẳng nối giữa hai mốc thời gian liên tiếp nằm ngang song song với trục ngang, điều đó có nghĩa là:",
    "options": [
      "Đại lượng tăng đột biến",
      "Đại lượng giảm về $0$",
      "Giá trị của đại lượng không thay đổi giữa hai mốc thời gian đó",
      "Biểu đồ vẽ sai tỉ lệ"
    ],
    "correctAnswer": 2,
    "explanation": "Đoạn thẳng nằm ngang nghĩa là giá trị ở hai mốc thời gian bằng nhau.",
    "pedagogicalNote": "Biểu đồ đoạn thẳng dùng trục ngang cho thời gian, trục đứng cho đại lượng và quan sát độ dốc để đọc xu thế."
  },
  {
    "id": "c5-nb-135",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Nhận biết",
    "content": "Nếu đoạn thẳng nối từ mốc thời gian trước sang mốc sau có hướng đi xuống từ trái sang phải, điều đó thể hiện:",
    "options": [
      "Đại lượng đang giảm xuống",
      "Đại lượng đang tăng lên",
      "Đại lượng giữ nguyên không đổi",
      "Đại lượng đạt giá trị lớn nhất"
    ],
    "correctAnswer": 0,
    "explanation": "Đoạn thẳng đi xuống cho thấy giá trị mốc sau nhỏ hơn mốc trước (giảm).",
    "pedagogicalNote": "Biểu đồ đoạn thẳng dùng trục ngang cho thời gian, trục đứng cho đại lượng và quan sát độ dốc để đọc xu thế."
  },
  {
    "id": "c5-nb-136",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Nhận biết",
    "content": "Khi muốn so sánh tốc độ tăng của một đại lượng trong các giai đoạn có độ dài thời gian bằng nhau trên biểu đồ đoạn thẳng, giai đoạn tăng nhanh nhất ứng với:",
    "options": [
      "Đoạn thẳng nằm ngang",
      "Đoạn thẳng đi xuống dốc nhất",
      "Đoạn thẳng đi lên có độ dốc lớn nhất (dốc đứng nhất)",
      "Điểm thấp nhất trên trục đứng"
    ],
    "correctAnswer": 2,
    "explanation": "Đoạn thẳng càng dốc lên thì mức độ tăng trong khoảng thời gian đó càng mạnh.",
    "pedagogicalNote": "Biểu đồ đoạn thẳng dùng trục ngang cho thời gian, trục đứng cho đại lượng và quan sát độ dốc để đọc xu thế."
  },
  {
    "id": "c5-nb-137",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Nhận biết",
    "content": "Khi vẽ biểu đồ đoạn thẳng với các số liệu đều lớn (ví dụ từ $70$ tuổi đến $76$ tuổi), gốc của trục thẳng đứng:",
    "options": [
      "Có thể chọn từ một giá trị lớn hơn $0$ (như $68$ hoặc $70$) để biểu đồ rõ nét hơn",
      "Bắt buộc luôn phải bắt đầu từ $0$ trong mọi tình huống",
      "Phải bắt đầu từ số âm",
      "Không cần ghi đơn vị và số đo"
    ],
    "correctAnswer": 0,
    "explanation": "SGK Toán 7 KNTT lưu ý: có thể cắt bớt phần trống dưới gốc trục đứng khi các số liệu đều lớn và biến thiên trong khoảng hẹp.",
    "pedagogicalNote": "Biểu đồ đoạn thẳng dùng trục ngang cho thời gian, trục đứng cho đại lượng và quan sát độ dốc để đọc xu thế."
  },
  {
    "id": "c5-nb-138",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Nhận biết",
    "content": "Khi biểu diễn các mốc thời gian $1980, 1990, 2000, 2005$ trên trục ngang của biểu đồ đoạn thẳng, khoảng cách từ $2000$ đến $2005$ so với khoảng cách từ $1980$ đến $1990$ phải:",
    "options": [
      "Bằng nhau hoàn toàn",
      "Lớn gấp đôi",
      "Bằng một nửa (vì $5$ năm bằng một nửa $10$ năm)",
      "Vẽ tùy ý không cần tỉ lệ"
    ],
    "correctAnswer": 2,
    "explanation": "Khoảng cách trên trục ngang phải tỉ lệ đúng với khoảng thời gian giữa các mốc.",
    "pedagogicalNote": "Biểu đồ đoạn thẳng dùng trục ngang cho thời gian, trục đứng cho đại lượng và quan sát độ dốc để đọc xu thế."
  },
  {
    "id": "c5-nb-139",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Nhận biết",
    "content": "Dữ liệu nào sau đây thích hợp nhất để vẽ biểu đồ đoạn thẳng?",
    "options": [
      "Lượng mưa trung bình hằng tháng tại Đà Nẵng từ tháng 1 đến tháng 12",
      "Tỉ lệ phần trăm các nguyên tố trong vỏ Trái Đất",
      "Sở thích màu sắc của học sinh lớp 7A",
      "Danh sách các câu lạc bộ của trường"
    ],
    "correctAnswer": 0,
    "explanation": "Lượng mưa theo các tháng là sự biến đổi theo thời gian, phù hợp nhất với biểu đồ đoạn thẳng.",
    "pedagogicalNote": "Biểu đồ đoạn thẳng dùng trục ngang cho thời gian, trục đứng cho đại lượng và quan sát độ dốc để đọc xu thế."
  },
  {
    "id": "c5-nb-140",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Nhận biết",
    "content": "Cho dãy số liệu doanh thu của một tiệm bánh qua $4$ ngày: Thứ Hai $3$ triệu, Thứ Ba $5$ triệu, Thứ Tư $4$ triệu, Thứ Năm $7$ triệu. Trên biểu đồ đoạn thẳng, đoạn thẳng từ Thứ Ba đến Thứ Tư có xu hướng:",
    "options": [
      "Đi lên (tăng)",
      "Nằm ngang (không đổi)",
      "Đi xuống (giảm)",
      "Thẳng đứng"
    ],
    "correctAnswer": 2,
    "explanation": "Doanh thu giảm từ $5$ triệu xuống $4$ triệu nên đoạn thẳng đi xuống.",
    "pedagogicalNote": "Biểu đồ đoạn thẳng dùng trục ngang cho thời gian, trục đứng cho đại lượng và quan sát độ dốc để đọc xu thế."
  },
  {
    "id": "c5-nb-141",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Nhận biết",
    "content": "Cho số liệu nhiệt độ tại Sa Pa lúc $6\\text{h}, 9\\text{h}, 12\\text{h}, 15\\text{h}$ lần lượt là $12^\\circ\\text{C}, 15^\\circ\\text{C}, 19^\\circ\\text{C}, 19^\\circ\\text{C}$. Từ $12\\text{h}$ đến $15\\text{h}$, đoạn thẳng trên biểu đồ có dạng:",
    "options": [
      "Nằm ngang",
      "Đi lên",
      "Đi xuống",
      "Cắt trục ngang"
    ],
    "correctAnswer": 0,
    "explanation": "Vì nhiệt độ lúc $12\\text{h}$ và $15\\text{h}$ đều là $19^\\circ\\text{C}$ (không đổi) nên đoạn thẳng nằm ngang.",
    "pedagogicalNote": "Biểu đồ đoạn thẳng dùng trục ngang cho thời gian, trục đứng cho đại lượng và quan sát độ dốc để đọc xu thế."
  },
  {
    "id": "c5-nb-142",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Nhận biết",
    "content": "Bước đầu tiên khi vẽ biểu đồ đoạn thẳng từ bảng số liệu theo thời gian là:",
    "options": [
      "Nối ngẫu nhiên các điểm với nhau trước",
      "Tính góc ở tâm $360^\\circ$",
      "Vẽ trục ngang biểu diễn thời gian và trục đứng biểu diễn đại lượng",
      "Vẽ một hình tròn chia $20$ phần bằng nhau"
    ],
    "correctAnswer": 2,
    "explanation": "Bước 1 là dựng hệ trục ngang - đứng, chọn đơn vị và chia vạch hợp lí trên hai trục.",
    "pedagogicalNote": "Biểu đồ đoạn thẳng dùng trục ngang cho thời gian, trục đứng cho đại lượng và quan sát độ dốc để đọc xu thế."
  },
  {
    "id": "c5-nb-143",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Nhận biết",
    "content": "Trên biểu đồ đoạn thẳng biểu diễn dân số qua các năm, mỗi chấm tròn (điểm) biểu diễn:",
    "options": [
      "Cặp giá trị gồm một mốc thời gian và giá trị dân số tại mốc đó",
      "Tổng dân số của tất cả các năm cộng lại",
      "Góc ở tâm hình tròn",
      "Số lượng trục tọa độ"
    ],
    "correctAnswer": 0,
    "explanation": "Mỗi điểm trên biểu đồ ứng với một mốc thời gian (trên trục ngang) và giá trị tương ứng (trên trục đứng).",
    "pedagogicalNote": "Biểu đồ đoạn thẳng dùng trục ngang cho thời gian, trục đứng cho đại lượng và quan sát độ dốc để đọc xu thế."
  },
  {
    "id": "c5-nb-144",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Nhận biết",
    "content": "Để biểu diễn đồng thời sự thay đổi theo thời gian của $2$ đại lượng cùng đơn vị (ví dụ lượng mưa tại Hà Nội và TP. Hồ Chí Minh qua $12$ tháng), người ta có thể dùng:",
    "options": [
      "Chỉ một đường gấp khúc cộng dồn hai nơi",
      "Biểu đồ quạt tròn gộp chung $200\\%$",
      "Biểu đồ đoạn thẳng kép (gồm $2$ đường gấp khúc có màu hoặc kí hiệu khác nhau)",
      "Không thể biểu diễn được"
    ],
    "correctAnswer": 2,
    "explanation": "Vẽ hai đường đoạn thẳng với chú giải rõ ràng giúp so sánh xu thế hai đối tượng theo cùng trục thời gian.",
    "pedagogicalNote": "Biểu đồ đoạn thẳng dùng trục ngang cho thời gian, trục đứng cho đại lượng và quan sát độ dốc để đọc xu thế."
  },
  {
    "id": "c5-nb-145",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Nhận biết",
    "content": "Nhìn vào biểu đồ đoạn thẳng số lượng sách bán ra theo các tháng, làm thế nào biết tháng nào bán được nhiều sách nhất?",
    "options": [
      "Tìm điểm nằm ở vị trí cao nhất (giá trị trên trục đứng lớn nhất)",
      "Tìm đoạn thẳng nằm ngang",
      "Tìm điểm nằm ngoài cùng bên trái",
      "Đo chiều dài đoạn thẳng nối các điểm"
    ],
    "correctAnswer": 0,
    "explanation": "Điểm càng cao trên trục đứng thì giá trị đại lượng càng lớn.",
    "pedagogicalNote": "Biểu đồ đoạn thẳng dùng trục ngang cho thời gian, trục đứng cho đại lượng và quan sát độ dốc để đọc xu thế."
  },
  {
    "id": "c5-nb-146",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Nhận biết",
    "content": "Dựa vào bảng số liệu số học sinh nghỉ ốm từ Thứ Hai đến Thứ Sáu lần lượt là: $4; 2; 2; 1; 0$ em. Điểm thấp nhất trên biểu đồ đoạn thẳng ứng với ngày nào?",
    "options": [
      "Thứ Hai",
      "Thứ Tư",
      "Thứ Sáu ($0$ em)",
      "Thứ Ba"
    ],
    "correctAnswer": 2,
    "explanation": "Ngày Thứ Sáu có giá trị nhỏ nhất bằng $0$ nên điểm biểu diễn nằm ngay trên trục ngang.",
    "pedagogicalNote": "Biểu đồ đoạn thẳng dùng trục ngang cho thời gian, trục đứng cho đại lượng và quan sát độ dốc để đọc xu thế."
  },
  {
    "id": "c5-nb-147",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Nhận biết",
    "content": "Cho dãy số lượng sản phẩm bán được trong 4 quý: Quý 1 ($120$), Quý 2 ($150$), Quý 3 ($150$), Quý 4 ($210$). Xu thế chung từ Quý 1 đến Quý 4 là:",
    "options": [
      "Tăng lên (không giảm ở bất kì quý nào)",
      "Giảm dần đều",
      "Tăng rồi giảm mạnh",
      "Không thay đổi suốt cả năm"
    ],
    "correctAnswer": 0,
    "explanation": "Giá trị đi từ $120 \\rightarrow 150 \\rightarrow 150 \\rightarrow 210$, có xu thế tăng.",
    "pedagogicalNote": "Biểu đồ đoạn thẳng dùng trục ngang cho thời gian, trục đứng cho đại lượng và quan sát độ dốc để đọc xu thế."
  },
  {
    "id": "c5-nb-148",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Nhận biết",
    "content": "Khi đọc biểu đồ đoạn thẳng, điều gì cần kiểm tra đầu tiên ở hai trục để tránh hiểu nhầm độ lớn?",
    "options": [
      "Màu sắc của tiêu đề",
      "Độ dày của nét vẽ",
      "Đơn vị đo trên trục đứng và mốc bắt đầu của trục đứng",
      "Phông chữ chú thích"
    ],
    "correctAnswer": 2,
    "explanation": "Nếu trục đứng không bắt đầu từ $0$ hoặc đơn vị đo là nghìn/triệu thì phải đọc kĩ vạch chia và đơn vị để không đánh giá sai mức chênh lệch.",
    "pedagogicalNote": "Biểu đồ đoạn thẳng dùng trục ngang cho thời gian, trục đứng cho đại lượng và quan sát độ dốc để đọc xu thế."
  },
  {
    "id": "c5-nb-149",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Nhận biết",
    "content": "Biểu đồ đoạn thẳng KHÔNG phù hợp dùng cho mục đích nào sau đây?",
    "options": [
      "Thể hiện tỉ lệ cơ cấu phần trăm các thành phần tại một thời điểm duy nhất",
      "Theo dõi cân nặng của một em bé qua $12$ tháng đầu đời",
      "Theo dõi tỉ giá hoặc giá vàng qua các ngày trong tuần",
      "Theo dõi kỉ lục chạy $100\\text{ m}$ thế giới qua các kì Olympic"
    ],
    "correctAnswer": 0,
    "explanation": "Tỉ lệ cơ cấu phần trăm tại một thời điểm là thế mạnh của biểu đồ hình quạt tròn, không phải biểu đồ đoạn thẳng.",
    "pedagogicalNote": "Biểu đồ đoạn thẳng dùng trục ngang cho thời gian, trục đứng cho đại lượng và quan sát độ dốc để đọc xu thế."
  },
  {
    "id": "c5-nb-150",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Nhận biết",
    "content": "Số liệu thống kê lượng khách du lịch (nghìn lượt) đến một địa điểm từ năm $2020$ đến $2023$ lần lượt là: $120; 150; 210; 260$. Giai đoạn nào lượng khách tăng thêm nhiều nhất?",
    "options": [
      "Từ $2020$ đến $2021$",
      "Từ $2022$ đến $2023$",
      "Từ $2021$ đến $2022$ (tăng $60$ nghìn lượt)",
      "Các giai đoạn tăng bằng nhau"
    ],
    "correctAnswer": 2,
    "explanation": "Mức tăng từng giai đoạn: $2020$–$2021$ là $30$, $2021$–$2022$ là $60$, $2022$–$2023$ là $50$ nghìn lượt.",
    "pedagogicalNote": "Biểu đồ đoạn thẳng dùng trục ngang cho thời gian, trục đứng cho đại lượng và quan sát độ dốc để đọc xu thế."
  },
  {
    "id": "c5-nb-151",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Nhận biết",
    "content": "Nếu trong $5$ năm liên tiếp, biểu đồ đoạn thẳng biểu diễn sản lượng lúa là một đường đi lên đều đặn, ta có thể dự đoán xu thế ngắn hạn sắp tới là:",
    "options": [
      "Sản lượng có khả năng tiếp tục tăng",
      "Sản lượng chắc chắn giảm về $0$",
      "Dữ liệu hoàn toàn ngẫu nhiên không có quy luật",
      "Sản lượng chỉ có thể đi ngang"
    ],
    "correctAnswer": 0,
    "explanation": "Nhìn vào xu thế tăng ổn định của biểu đồ đoạn thẳng giúp đưa ra dự đoán hợp lí cho giai đoạn tiếp theo.",
    "pedagogicalNote": "Biểu đồ đoạn thẳng dùng trục ngang cho thời gian, trục đứng cho đại lượng và quan sát độ dốc để đọc xu thế."
  },
  {
    "id": "c5-nb-152",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Nhận biết",
    "content": "Khi vẽ biểu đồ đoạn thẳng biểu diễn nhiệt độ $4$ thời điểm $6\\text{h}, 9\\text{h}, 12\\text{h}, 15\\text{h}$, các đoạn thẳng nối các điểm theo thứ tự nào?",
    "options": [
      "Nối điểm đầu thẳng tới điểm cuối",
      "Nối từ điểm cao nhất đến điểm thấp nhất",
      "Nối các điểm liền kề theo đúng thứ tự thời gian từ trái sang phải",
      "Nối thành một hình khép kín"
    ],
    "correctAnswer": 2,
    "explanation": "Ta nối liên tiếp từng cặp điểm kề nhau theo trình tự thời gian.",
    "pedagogicalNote": "Biểu đồ đoạn thẳng dùng trục ngang cho thời gian, trục đứng cho đại lượng và quan sát độ dốc để đọc xu thế."
  },
  {
    "id": "c5-nb-153",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Nhận biết",
    "content": "Một biểu đồ đoạn thẳng biểu diễn số cây xanh trồng được của trường qua các năm: $2020$ ($40$ cây), $2021$ ($55$ cây), $2022$ ($55$ cây), $2023$ ($70$ cây). Có mấy đoạn thẳng đi lên?",
    "options": [
      "$2$ đoạn ($2020$–$2021$ và $2022$–$2023$)",
      "$1$ đoạn",
      "$3$ đoạn",
      "$4$ đoạn"
    ],
    "correctAnswer": 0,
    "explanation": "Đoạn $2020$–$2021$ đi lên ($40 \\rightarrow 55$), đoạn $2021$–$2022$ nằm ngang ($55 \\rightarrow 55$), đoạn $2022$–$2023$ đi lên ($55 \\rightarrow 70$).",
    "pedagogicalNote": "Biểu đồ đoạn thẳng dùng trục ngang cho thời gian, trục đứng cho đại lượng và quan sát độ dốc để đọc xu thế."
  },
  {
    "id": "c5-nb-154",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Nhận biết",
    "content": "Trong thực hành vẽ biểu đồ đoạn thẳng bằng Excel, sau khi chọn bảng số liệu thời gian và giá trị, ta chọn loại biểu đồ nào?",
    "options": [
      "Pie Chart (Biểu đồ hình quạt tròn)",
      "Doughnut Chart",
      "Line Chart (Biểu đồ đường / đoạn thẳng)",
      "Histogram"
    ],
    "correctAnswer": 2,
    "explanation": "Line Chart trong Excel tạo biểu đồ đoạn thẳng biểu diễn xu thế theo thời gian.",
    "pedagogicalNote": "Biểu đồ đoạn thẳng dùng trục ngang cho thời gian, trục đứng cho đại lượng và quan sát độ dốc để đọc xu thế."
  },
  {
    "id": "c5-th-155",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Thông hiểu",
    "content": "Số liệu dân số một huyện qua các năm: $2015$ ($120$ nghìn), $2017$ ($128$ nghìn), $2019$ ($135$ nghìn), $2021$ ($144$ nghìn). Từ năm $2015$ đến năm $2021$, dân số huyện đó tăng thêm bao nhiêu nghìn người?",
    "options": [
      "$24$ nghìn người",
      "$15$ nghìn người",
      "$16$ nghìn người",
      "$26$ nghìn người"
    ],
    "correctAnswer": 0,
    "explanation": "Mức tăng từ $2015$ đến $2021$ là $144 - 120 = 24$ nghìn người.",
    "pedagogicalNote": "Đọc kĩ mốc thời gian và đơn vị đại lượng để tính hiệu, tổng hoặc trung bình cộng chính xác."
  },
  {
    "id": "c5-th-156",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Thông hiểu",
    "content": "Lượng mưa (mm) tại một trạm đo từ Tháng $5$ đến Tháng $9$ lần lượt là: $180; 240; 310; 290; 220$. Khoảng thời gian nào lượng mưa tăng mạnh nhất?",
    "options": [
      "Từ Tháng $5$ đến Tháng $6$",
      "Từ Tháng $7$ đến Tháng $8$",
      "Từ Tháng $6$ đến Tháng $7$ (tăng $70\\text{ mm}$)",
      "Từ Tháng $8$ đến Tháng $9$"
    ],
    "correctAnswer": 2,
    "explanation": "Tăng: Tháng $5$–$6$ tăng $60\\text{ mm}$; Tháng $6$–$7$ tăng $70\\text{ mm}$; các tháng sau giảm.",
    "pedagogicalNote": "Đọc kĩ mốc thời gian và đơn vị đại lượng để tính hiệu, tổng hoặc trung bình cộng chính xác."
  },
  {
    "id": "c5-th-157",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Thông hiểu",
    "content": "Kỉ lục chạy $100\\text{ m}$ nam thế giới qua các mốc năm trên biểu đồ đoạn thẳng: $1912$ ($10{,}6\\text{ s}$), $1968$ ($9{,}95\\text{ s}$), $1991$ ($9{,}86\\text{ s}$), $2009$ ($9{,}58\\text{ s}$). Từ năm $1912$ đến năm $2009$, kỉ lục đã rút ngắn (giảm) đi bao nhiêu giây?",
    "options": [
      "$1{,}02$ giây",
      "$0{,}74$ giây",
      "$0{,}92$ giây",
      "$1{,}12$ giây"
    ],
    "correctAnswer": 0,
    "explanation": "Thời gian giảm đi là $10{,}6 - 9{,}58 = 1{,}02$ giây.",
    "pedagogicalNote": "Đọc kĩ mốc thời gian và đơn vị đại lượng để tính hiệu, tổng hoặc trung bình cộng chính xác."
  },
  {
    "id": "c5-th-158",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Thông hiểu",
    "content": "Nhiệt độ (đơn vị: $^\\circ\\text{C}$) đo được trong một ngày tại Hà Nội lúc $7\\text{h}, 10\\text{h}, 13\\text{h}, 16\\text{h}, 19\\text{h}$ lần lượt là $21; 26; 32; 30; 25$. Chênh lệch giữa nhiệt độ cao nhất và thấp nhất trong bảng là:",
    "options": [
      "$9^\\circ\\text{C}$",
      "$10^\\circ\\text{C}$",
      "$11^\\circ\\text{C}$",
      "$12^\\circ\\text{C}$"
    ],
    "correctAnswer": 2,
    "explanation": "Cao nhất là $32^\\circ\\text{C}$ (lúc $13\\text{h}$), thấp nhất là $21^\\circ\\text{C}$ (lúc $7\\text{h}$). Chênh lệch: $32 - 21 = 11^\\circ\\text{C}$.",
    "pedagogicalNote": "Đọc kĩ mốc thời gian và đơn vị đại lượng để tính hiệu, tổng hoặc trung bình cộng chính xác."
  },
  {
    "id": "c5-th-159",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Thông hiểu",
    "content": "Số sản phẩm lỗi của một phân xưởng trong $5$ ngày đầu tuần lần lượt là: Thứ Hai $14$, Thứ Ba $11$, Thứ Tư $8$, Thứ Năm $8$, Thứ Sáu $4$. Tổng số sản phẩm lỗi cả $5$ ngày là:",
    "options": [
      "$45$ sản phẩm",
      "$41$ sản phẩm",
      "$48$ sản phẩm",
      "$37$ sản phẩm"
    ],
    "correctAnswer": 0,
    "explanation": "Tổng số sản phẩm lỗi: $14 + 11 + 8 + 8 + 4 = 45$ sản phẩm.",
    "pedagogicalNote": "Đọc kĩ mốc thời gian và đơn vị đại lượng để tính hiệu, tổng hoặc trung bình cộng chính xác."
  },
  {
    "id": "c5-th-160",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Thông hiểu",
    "content": "Doanh số bán quạt máy của một siêu thị trong $4$ tháng (từ Tháng $4$ đến Tháng $7$) lần lượt là: $80; 130; 195; 170$ chiếc. Tháng nào có số quạt bán giảm so với tháng liền trước?",
    "options": [
      "Tháng $5$",
      "Tháng $6$",
      "Tháng $7$ (giảm $25$ chiếc)",
      "Không có tháng nào giảm"
    ],
    "correctAnswer": 2,
    "explanation": "Từ Tháng $6$ ($195$) sang Tháng $7$ ($170$) giảm $25$ chiếc.",
    "pedagogicalNote": "Đọc kĩ mốc thời gian và đơn vị đại lượng để tính hiệu, tổng hoặc trung bình cộng chính xác."
  },
  {
    "id": "c5-th-161",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Thông hiểu",
    "content": "Sản lượng thủy sản nuôi trồng của một xã qua các năm $2019, 2020, 2021, 2022, 2023$ lần lượt là: $45; 52; 60; 64; 75$ (tấn). Sản lượng trung bình mỗi năm trong giai đoạn $5$ năm đó là:",
    "options": [
      "$59{,}2$ tấn",
      "$60{,}0$ tấn",
      "$58{,}4$ tấn",
      "$61{,}5$ tấn"
    ],
    "correctAnswer": 0,
    "explanation": "Trung bình mỗi năm: $\\frac{45 + 52 + 60 + 64 + 75}{5} = \\frac{296}{5} = 59{,}2$ tấn.",
    "pedagogicalNote": "Đọc kĩ mốc thời gian và đơn vị đại lượng để tính hiệu, tổng hoặc trung bình cộng chính xác."
  },
  {
    "id": "c5-th-162",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Thông hiểu",
    "content": "Mực nước một con sông đo vào lúc $6\\text{h}, 12\\text{h}, 18\\text{h}, 24\\text{h}$ lần lượt là $2{,}4\\text{ m}; 3{,}1\\text{ m}; 2{,}8\\text{ m}; 2{,}1\\text{ m}$. Khoảng thời gian nào mực nước hạ xuống nhanh nhất?",
    "options": [
      "Từ $6\\text{h}$ đến $12\\text{h}$",
      "Từ $12\\text{h}$ đến $18\\text{h}$",
      "Từ $18\\text{h}$ đến $24\\text{h}$ (giảm $0{,}7\\text{ m}$)",
      "Từ $12\\text{h}$ đến $24\\text{h}$ không đổi"
    ],
    "correctAnswer": 2,
    "explanation": "Từ $12\\text{h}$–$18\\text{h}$ giảm $0{,}3\\text{ m}$; từ $18\\text{h}$–$24\\text{h}$ giảm $0{,}7\\text{ m}$ (đều trong khoảng $6$ giờ).",
    "pedagogicalNote": "Đọc kĩ mốc thời gian và đơn vị đại lượng để tính hiệu, tổng hoặc trung bình cộng chính xác."
  },
  {
    "id": "c5-th-163",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Thông hiểu",
    "content": "Số lượt truy cập trang web học tập của trường từ Tháng $9$ đến Tháng $12$ lần lượt là: $1\\,200; 1\\,800; 2\\,400; 2\\,100$ lượt. Tổng số lượt truy cập trong $4$ tháng là:",
    "options": [
      "$7\\,500$ lượt",
      "$7\\,200$ lượt",
      "$7\\,800$ lượt",
      "$6\\,900$ lượt"
    ],
    "correctAnswer": 0,
    "explanation": "Tổng lượt truy cập: $1\\,200 + 1\\,800 + 2\\,400 + 2\\,100 = 7\\,500$ lượt.",
    "pedagogicalNote": "Đọc kĩ mốc thời gian và đơn vị đại lượng để tính hiệu, tổng hoặc trung bình cộng chính xác."
  },
  {
    "id": "c5-th-164",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Thông hiểu",
    "content": "Giá cổ phiếu của một công ty công nghệ vào cuối mỗi tuần (từ Tuần 1 đến Tuần 4) lần lượt là $42; 45; 41; 49$ (nghìn đồng). Độ chênh lệch giá giữa Tuần 4 và Tuần 3 là:",
    "options": [
      "Giảm $8$ nghìn đồng",
      "Tăng $4$ nghìn đồng",
      "Tăng $8$ nghìn đồng",
      "Tăng $7$ nghìn đồng"
    ],
    "correctAnswer": 2,
    "explanation": "Từ Tuần 3 ($41$) lên Tuần 4 ($49$) tăng $49 - 41 = 8$ nghìn đồng.",
    "pedagogicalNote": "Đọc kĩ mốc thời gian và đơn vị đại lượng để tính hiệu, tổng hoặc trung bình cộng chính xác."
  },
  {
    "id": "c5-th-165",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Thông hiểu",
    "content": "Trên biểu đồ đoạn thẳng theo dõi số sách quyên góp của lớp 7A trong $4$ tuần: Tuần 1 là $10$ cuốn, Tuần 2 là $15$ cuốn, Tuần 3 là $12$ cuốn, Tuần 4 là $20$ cuốn. Hiệu giữa tuần nhiều nhất và tuần ít nhất là:",
    "options": [
      " $10$ cuốn",
      " $12$ cuốn",
      " $8$ cuốn",
      " $57$ cuốn"
    ],
    "correctAnswer": 0,
    "explanation": "Giá trị lớn nhất là $20$ (Tuần 4), nhỏ nhất là $10$ (Tuần 1). Hiệu là $20 - 10 = 10$ cuốn.",
    "pedagogicalNote": "Xác định đúng giá trị cực đại và cực tiểu trên trục đứng rồi lấy hiệu."
  },
  {
    "id": "c5-th-166",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Thông hiểu",
    "content": "Trên biểu đồ đoạn thẳng theo dõi số sách quyên góp của lớp 7A trong $4$ tuần: Tuần 1 là $12$ cuốn, Tuần 2 là $18$ cuốn, Tuần 3 là $15$ cuốn, Tuần 4 là $23$ cuốn. Hiệu giữa tuần nhiều nhất và tuần ít nhất là:",
    "options": [
      " $13$ cuốn",
      " $9$ cuốn",
      " $11$ cuốn",
      " $68$ cuốn"
    ],
    "correctAnswer": 2,
    "explanation": "Giá trị lớn nhất là $23$ (Tuần 4), nhỏ nhất là $12$ (Tuần 1). Hiệu là $23 - 12 = 11$ cuốn.",
    "pedagogicalNote": "Xác định đúng giá trị cực đại và cực tiểu trên trục đứng rồi lấy hiệu."
  },
  {
    "id": "c5-th-167",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Thông hiểu",
    "content": "Trên biểu đồ đoạn thẳng theo dõi số sách quyên góp của lớp 7A trong $4$ tuần: Tuần 1 là $14$ cuốn, Tuần 2 là $21$ cuốn, Tuần 3 là $18$ cuốn, Tuần 4 là $26$ cuốn. Hiệu giữa tuần nhiều nhất và tuần ít nhất là:",
    "options": [
      " $12$ cuốn",
      " $14$ cuốn",
      " $10$ cuốn",
      " $79$ cuốn"
    ],
    "correctAnswer": 0,
    "explanation": "Giá trị lớn nhất là $26$ (Tuần 4), nhỏ nhất là $14$ (Tuần 1). Hiệu là $26 - 14 = 12$ cuốn.",
    "pedagogicalNote": "Xác định đúng giá trị cực đại và cực tiểu trên trục đứng rồi lấy hiệu."
  },
  {
    "id": "c5-th-168",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Thông hiểu",
    "content": "Trên biểu đồ đoạn thẳng theo dõi số sách quyên góp của lớp 7A trong $4$ tuần: Tuần 1 là $16$ cuốn, Tuần 2 là $21$ cuốn, Tuần 3 là $18$ cuốn, Tuần 4 là $26$ cuốn. Hiệu giữa tuần nhiều nhất và tuần ít nhất là:",
    "options": [
      " $12$ cuốn",
      " $8$ cuốn",
      " $10$ cuốn",
      " $81$ cuốn"
    ],
    "correctAnswer": 2,
    "explanation": "Giá trị lớn nhất là $26$ (Tuần 4), nhỏ nhất là $16$ (Tuần 1). Hiệu là $26 - 16 = 10$ cuốn.",
    "pedagogicalNote": "Xác định đúng giá trị cực đại và cực tiểu trên trục đứng rồi lấy hiệu."
  },
  {
    "id": "c5-th-169",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Thông hiểu",
    "content": "Trên biểu đồ đoạn thẳng theo dõi số sách quyên góp của lớp 7A trong $4$ tuần: Tuần 1 là $18$ cuốn, Tuần 2 là $24$ cuốn, Tuần 3 là $21$ cuốn, Tuần 4 là $29$ cuốn. Hiệu giữa tuần nhiều nhất và tuần ít nhất là:",
    "options": [
      " $11$ cuốn",
      " $13$ cuốn",
      " $9$ cuốn",
      " $92$ cuốn"
    ],
    "correctAnswer": 0,
    "explanation": "Giá trị lớn nhất là $29$ (Tuần 4), nhỏ nhất là $18$ (Tuần 1). Hiệu là $29 - 18 = 11$ cuốn.",
    "pedagogicalNote": "Xác định đúng giá trị cực đại và cực tiểu trên trục đứng rồi lấy hiệu."
  },
  {
    "id": "c5-th-170",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Thông hiểu",
    "content": "Trên biểu đồ đoạn thẳng theo dõi số sách quyên góp của lớp 7A trong $4$ tuần: Tuần 1 là $20$ cuốn, Tuần 2 là $27$ cuốn, Tuần 3 là $24$ cuốn, Tuần 4 là $32$ cuốn. Hiệu giữa tuần nhiều nhất và tuần ít nhất là:",
    "options": [
      " $14$ cuốn",
      " $10$ cuốn",
      " $12$ cuốn",
      " $103$ cuốn"
    ],
    "correctAnswer": 2,
    "explanation": "Giá trị lớn nhất là $32$ (Tuần 4), nhỏ nhất là $20$ (Tuần 1). Hiệu là $32 - 20 = 12$ cuốn.",
    "pedagogicalNote": "Xác định đúng giá trị cực đại và cực tiểu trên trục đứng rồi lấy hiệu."
  },
  {
    "id": "c5-th-171",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Thông hiểu",
    "content": "Trên biểu đồ đoạn thẳng theo dõi số sách quyên góp của lớp 7A trong $4$ tuần: Tuần 1 là $22$ cuốn, Tuần 2 là $27$ cuốn, Tuần 3 là $24$ cuốn, Tuần 4 là $32$ cuốn. Hiệu giữa tuần nhiều nhất và tuần ít nhất là:",
    "options": [
      " $10$ cuốn",
      " $12$ cuốn",
      " $8$ cuốn",
      " $105$ cuốn"
    ],
    "correctAnswer": 0,
    "explanation": "Giá trị lớn nhất là $32$ (Tuần 4), nhỏ nhất là $22$ (Tuần 1). Hiệu là $32 - 22 = 10$ cuốn.",
    "pedagogicalNote": "Xác định đúng giá trị cực đại và cực tiểu trên trục đứng rồi lấy hiệu."
  },
  {
    "id": "c5-th-172",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Thông hiểu",
    "content": "Trên biểu đồ đoạn thẳng theo dõi số sách quyên góp của lớp 7A trong $4$ tuần: Tuần 1 là $24$ cuốn, Tuần 2 là $30$ cuốn, Tuần 3 là $27$ cuốn, Tuần 4 là $35$ cuốn. Hiệu giữa tuần nhiều nhất và tuần ít nhất là:",
    "options": [
      " $13$ cuốn",
      " $9$ cuốn",
      " $11$ cuốn",
      " $116$ cuốn"
    ],
    "correctAnswer": 2,
    "explanation": "Giá trị lớn nhất là $35$ (Tuần 4), nhỏ nhất là $24$ (Tuần 1). Hiệu là $35 - 24 = 11$ cuốn.",
    "pedagogicalNote": "Xác định đúng giá trị cực đại và cực tiểu trên trục đứng rồi lấy hiệu."
  },
  {
    "id": "c5-th-173",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Thông hiểu",
    "content": "Trên biểu đồ đoạn thẳng theo dõi số sách quyên góp của lớp 7A trong $4$ tuần: Tuần 1 là $26$ cuốn, Tuần 2 là $33$ cuốn, Tuần 3 là $30$ cuốn, Tuần 4 là $38$ cuốn. Hiệu giữa tuần nhiều nhất và tuần ít nhất là:",
    "options": [
      " $12$ cuốn",
      " $14$ cuốn",
      " $10$ cuốn",
      " $127$ cuốn"
    ],
    "correctAnswer": 0,
    "explanation": "Giá trị lớn nhất là $38$ (Tuần 4), nhỏ nhất là $26$ (Tuần 1). Hiệu là $38 - 26 = 12$ cuốn.",
    "pedagogicalNote": "Xác định đúng giá trị cực đại và cực tiểu trên trục đứng rồi lấy hiệu."
  },
  {
    "id": "c5-th-174",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Thông hiểu",
    "content": "Trên biểu đồ đoạn thẳng theo dõi số sách quyên góp của lớp 7A trong $4$ tuần: Tuần 1 là $28$ cuốn, Tuần 2 là $33$ cuốn, Tuần 3 là $30$ cuốn, Tuần 4 là $38$ cuốn. Hiệu giữa tuần nhiều nhất và tuần ít nhất là:",
    "options": [
      " $12$ cuốn",
      " $8$ cuốn",
      " $10$ cuốn",
      " $129$ cuốn"
    ],
    "correctAnswer": 2,
    "explanation": "Giá trị lớn nhất là $38$ (Tuần 4), nhỏ nhất là $28$ (Tuần 1). Hiệu là $38 - 28 = 10$ cuốn.",
    "pedagogicalNote": "Xác định đúng giá trị cực đại và cực tiểu trên trục đứng rồi lấy hiệu."
  },
  {
    "id": "c5-vd-175",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Vận dụng",
    "content": "Biểu đồ đoạn thẳng ghi nhận số lượng đơn hàng giao thành công của một cửa hàng từ Tháng 1 đến Tháng 4 lần lượt là: Tháng 1: $40$; Tháng 2: $50$; Tháng 3: $45$; Tháng 4: $63$ đơn hàng. Tỉ lệ phần trăm tăng trưởng số đơn hàng từ Tháng 3 đến Tháng 4 là:",
    "options": [
      " $40\\%$",
      " $45\\%$",
      " $35\\%$",
      " $50\\%$"
    ],
    "correctAnswer": 0,
    "explanation": "Số đơn hàng tăng thêm từ Tháng 3 đến Tháng 4 là $63 - 45 = 18$. Tỉ lệ tăng trưởng tính theo Tháng 3 là $\\frac{18}{45} \\cdot 100\\% = 40\\%$.",
    "pedagogicalNote": "Tỉ lệ phần trăm tăng trưởng bằng mức tăng chia cho giá trị ban đầu rồi nhân với $100\\%$."
  },
  {
    "id": "c5-vd-176",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Vận dụng",
    "content": "Biểu đồ đoạn thẳng ghi nhận số lượng đơn hàng giao thành công của một cửa hàng từ Tháng 1 đến Tháng 4 lần lượt là: Tháng 1: $80$; Tháng 2: $100$; Tháng 3: $125$; Tháng 4: $110$ đơn hàng. Tỉ lệ phần trăm tăng trưởng số đơn hàng từ Tháng 2 đến Tháng 3 là:",
    "options": [
      " $30\\%$",
      " $20\\%$",
      " $25\\%$",
      " $35\\%$"
    ],
    "correctAnswer": 2,
    "explanation": "Số đơn hàng tăng thêm từ Tháng 2 đến Tháng 3 là $125 - 100 = 25$. Tỉ lệ tăng trưởng tính theo Tháng 2 là $\\frac{25}{100} \\cdot 100\\% = 25\\%$.",
    "pedagogicalNote": "Tỉ lệ phần trăm tăng trưởng bằng mức tăng chia cho giá trị ban đầu rồi nhân với $100\\%$."
  },
  {
    "id": "c5-vd-177",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Vận dụng",
    "content": "Biểu đồ đoạn thẳng ghi nhận số lượng đơn hàng giao thành công của một cửa hàng từ Tháng 1 đến Tháng 4 lần lượt là: Tháng 1: $50$; Tháng 2: $60$; Tháng 3: $75$; Tháng 4: $90$ đơn hàng. Tỉ lệ phần trăm tăng trưởng số đơn hàng từ Tháng 3 đến Tháng 4 là:",
    "options": [
      " $20\\%$",
      " $25\\%$",
      " $15\\%$",
      " $30\\%$"
    ],
    "correctAnswer": 0,
    "explanation": "Số đơn hàng tăng thêm từ Tháng 3 đến Tháng 4 là $90 - 75 = 15$. Tỉ lệ tăng trưởng tính theo Tháng 3 là $\\frac{15}{75} \\cdot 100\\% = 20\\%$.",
    "pedagogicalNote": "Tỉ lệ phần trăm tăng trưởng bằng mức tăng chia cho giá trị ban đầu rồi nhân với $100\\%$."
  },
  {
    "id": "c5-vd-178",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Vận dụng",
    "content": "Biểu đồ đoạn thẳng ghi nhận số lượng đơn hàng giao thành công của một cửa hàng từ Tháng 1 đến Tháng 4 lần lượt là: Tháng 1: $60$; Tháng 2: $75$; Tháng 3: $60$; Tháng 4: $78$ đơn hàng. Tỉ lệ phần trăm tăng trưởng số đơn hàng từ Tháng 3 đến Tháng 4 là:",
    "options": [
      " $35\\%$",
      " $25\\%$",
      " $30\\%$",
      " $40\\%$"
    ],
    "correctAnswer": 2,
    "explanation": "Số đơn hàng tăng thêm từ Tháng 3 đến Tháng 4 là $78 - 60 = 18$. Tỉ lệ tăng trưởng tính theo Tháng 3 là $\\frac{18}{60} \\cdot 100\\% = 30\\%$.",
    "pedagogicalNote": "Tỉ lệ phần trăm tăng trưởng bằng mức tăng chia cho giá trị ban đầu rồi nhân với $100\\%$."
  },
  {
    "id": "c5-vd-179",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Vận dụng",
    "content": "Biểu đồ đoạn thẳng ghi nhận số lượng đơn hàng giao thành công của một cửa hàng từ Tháng 1 đến Tháng 4 lần lượt là: Tháng 1: $100$; Tháng 2: $120$; Tháng 3: $150$; Tháng 4: $180$ đơn hàng. Tỉ lệ phần trăm tăng trưởng số đơn hàng từ Tháng 2 đến Tháng 3 là:",
    "options": [
      " $25\\%$",
      " $30\\%$",
      " $20\\%$",
      " $35\\%$"
    ],
    "correctAnswer": 0,
    "explanation": "Số đơn hàng tăng thêm từ Tháng 2 đến Tháng 3 là $150 - 120 = 30$. Tỉ lệ tăng trưởng tính theo Tháng 2 là $\\frac{30}{120} \\cdot 100\\% = 25\\%$.",
    "pedagogicalNote": "Tỉ lệ phần trăm tăng trưởng bằng mức tăng chia cho giá trị ban đầu rồi nhân với $100\\%$."
  },
  {
    "id": "c5-vd-180",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Vận dụng",
    "content": "Biểu đồ đoạn thẳng ghi nhận số lượng đơn hàng giao thành công của một cửa hàng từ Tháng 1 đến Tháng 4 lần lượt là: Tháng 1: $120$; Tháng 2: $150$; Tháng 3: $135$; Tháng 4: $162$ đơn hàng. Tỉ lệ phần trăm tăng trưởng số đơn hàng từ Tháng 3 đến Tháng 4 là:",
    "options": [
      " $25\\%$",
      " $15\\%$",
      " $20\\%$",
      " $30\\%$"
    ],
    "correctAnswer": 2,
    "explanation": "Số đơn hàng tăng thêm từ Tháng 3 đến Tháng 4 là $162 - 135 = 27$. Tỉ lệ tăng trưởng tính theo Tháng 3 là $\\frac{27}{135} \\cdot 100\\% = 20\\%$.",
    "pedagogicalNote": "Tỉ lệ phần trăm tăng trưởng bằng mức tăng chia cho giá trị ban đầu rồi nhân với $100\\%$."
  },
  {
    "id": "c5-vd-181",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Vận dụng",
    "content": "Trên biểu đồ đoạn thẳng biểu diễn số lượng cây ăn quả (nghìn cây) của một huyện: năm $2018$ có $120$ nghìn cây; năm $2020$ có $150$ nghìn cây; năm $2022$ có $190$ nghìn cây. Tốc độ tăng trung bình mỗi năm trong giai đoạn $2020$– $2022$ là:",
    "options": [
      " $20$ nghìn cây/năm",
      " $15$ nghìn cây/năm",
      " $40$ nghìn cây/năm",
      " $25$ nghìn cây/năm"
    ],
    "correctAnswer": 0,
    "explanation": "Trong $2$ năm từ $2020$ đến $2022$, số cây tăng thêm $190 - 150 = 40$ nghìn cây. Trung bình mỗi năm tăng $\\frac{40}{2} = 20$ nghìn cây/năm.",
    "pedagogicalNote": "Tốc độ tăng trung bình theo thời gian bằng mức tăng chia cho số năm của giai đoạn đó."
  },
  {
    "id": "c5-vd-182",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Vận dụng",
    "content": "Trên biểu đồ đoạn thẳng biểu diễn số lượng cây ăn quả (nghìn cây) của một huyện: năm $2017$ có $200$ nghìn cây; năm $2019$ có $230$ nghìn cây; năm $2021$ có $270$ nghìn cây. Tốc độ tăng trung bình mỗi năm trong giai đoạn $2019$– $2021$ là:",
    "options": [
      " $15$ nghìn cây/năm",
      " $40$ nghìn cây/năm",
      " $20$ nghìn cây/năm",
      " $25$ nghìn cây/năm"
    ],
    "correctAnswer": 2,
    "explanation": "Trong $2$ năm từ $2019$ đến $2021$, số cây tăng thêm $270 - 230 = 40$ nghìn cây. Trung bình mỗi năm tăng $\\frac{40}{2} = 20$ nghìn cây/năm.",
    "pedagogicalNote": "Tốc độ tăng trung bình theo thời gian bằng mức tăng chia cho số năm của giai đoạn đó."
  },
  {
    "id": "c5-vd-183",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Vận dụng",
    "content": "Trên biểu đồ đoạn thẳng biểu diễn số lượng cây ăn quả (nghìn cây) của một huyện: năm $2016$ có $80$ nghìn cây; năm $2018$ có $95$ nghìn cây; năm $2020$ có $115$ nghìn cây. Tốc độ tăng trung bình mỗi năm trong giai đoạn $2018$– $2020$ là:",
    "options": [
      " $10$ nghìn cây/năm",
      " $7,5$ nghìn cây/năm",
      " $20$ nghìn cây/năm",
      " $15$ nghìn cây/năm"
    ],
    "correctAnswer": 0,
    "explanation": "Trong $2$ năm từ $2018$ đến $2020$, số cây tăng thêm $115 - 95 = 20$ nghìn cây. Trung bình mỗi năm tăng $\\frac{20}{2} = 10$ nghìn cây/năm.",
    "pedagogicalNote": "Tốc độ tăng trung bình theo thời gian bằng mức tăng chia cho số năm của giai đoạn đó."
  },
  {
    "id": "c5-vd-184",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Vận dụng",
    "content": "Trên biểu đồ đoạn thẳng biểu diễn số lượng cây ăn quả (nghìn cây) của một huyện: năm $2015$ có $300$ nghìn cây; năm $2018$ có $345$ nghìn cây; năm $2021$ có $405$ nghìn cây. Tốc độ tăng trung bình mỗi năm trong giai đoạn $2018$– $2021$ là:",
    "options": [
      " $15$ nghìn cây/năm",
      " $60$ nghìn cây/năm",
      " $20$ nghìn cây/năm",
      " $25$ nghìn cây/năm"
    ],
    "correctAnswer": 2,
    "explanation": "Trong $3$ năm từ $2018$ đến $2021$, số cây tăng thêm $405 - 345 = 60$ nghìn cây. Trung bình mỗi năm tăng $\\frac{60}{3} = 20$ nghìn cây/năm.",
    "pedagogicalNote": "Tốc độ tăng trung bình theo thời gian bằng mức tăng chia cho số năm của giai đoạn đó."
  },
  {
    "id": "c5-vd-185",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Vận dụng",
    "content": "Trên biểu đồ đoạn thẳng biểu diễn số lượng cây ăn quả (nghìn cây) của một huyện: năm $2014$ có $150$ nghìn cây; năm $2017$ có $174$ nghìn cây; năm $2020$ có $210$ nghìn cây. Tốc độ tăng trung bình mỗi năm trong giai đoạn $2017$– $2020$ là:",
    "options": [
      " $12$ nghìn cây/năm",
      " $8$ nghìn cây/năm",
      " $36$ nghìn cây/năm",
      " $17$ nghìn cây/năm"
    ],
    "correctAnswer": 0,
    "explanation": "Trong $3$ năm từ $2017$ đến $2020$, số cây tăng thêm $210 - 174 = 36$ nghìn cây. Trung bình mỗi năm tăng $\\frac{36}{3} = 12$ nghìn cây/năm.",
    "pedagogicalNote": "Tốc độ tăng trung bình theo thời gian bằng mức tăng chia cho số năm của giai đoạn đó."
  },
  {
    "id": "c5-vd-186",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Vận dụng",
    "content": "Trên biểu đồ đoạn thẳng biểu diễn số lượng cây ăn quả (nghìn cây) của một huyện: năm $2019$ có $90$ nghìn cây; năm $2021$ có $108$ nghìn cây; năm $2023$ có $132$ nghìn cây. Tốc độ tăng trung bình mỗi năm trong giai đoạn $2021$– $2023$ là:",
    "options": [
      " $9$ nghìn cây/năm",
      " $24$ nghìn cây/năm",
      " $12$ nghìn cây/năm",
      " $17$ nghìn cây/năm"
    ],
    "correctAnswer": 2,
    "explanation": "Trong $2$ năm từ $2021$ đến $2023$, số cây tăng thêm $132 - 108 = 24$ nghìn cây. Trung bình mỗi năm tăng $\\frac{24}{2} = 12$ nghìn cây/năm.",
    "pedagogicalNote": "Tốc độ tăng trung bình theo thời gian bằng mức tăng chia cho số năm của giai đoạn đó."
  },
  {
    "id": "c5-vd-187",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Vận dụng",
    "content": "Hai bạn Minh và Hùng cùng biểu diễn trên một biểu đồ đoạn thẳng kép về số điểm tốt đạt được từ Tuần 1 đến Tuần 4:\n- Minh: $5; 7; 8; 10$.\n- Hùng: $8; 7; 6; 7$.\nTổng số điểm tốt của Minh nhiều hơn Hùng bao nhiêu điểm trong $4$ tuần đó?",
    "options": [
      "$2$ điểm",
      "$3$ điểm",
      "$1$ điểm",
      "$4$ điểm"
    ],
    "correctAnswer": 0,
    "explanation": "Tổng của Minh: $5 + 7 + 8 + 10 = 30$. Tổng của Hùng: $8 + 7 + 6 + 7 = 28$. Minh nhiều hơn Hùng $30 - 28 = 2$ điểm.",
    "pedagogicalNote": "Phân tích kĩ mốc so sánh, độ dài khoảng thời gian và xu thế từ biểu đồ đoạn thẳng."
  },
  {
    "id": "c5-vd-188",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Vận dụng",
    "content": "Biểu đồ đoạn thẳng nhiệt độ trung bình tháng tại một thành phố cho biết nhiệt độ từ Tháng $1$ đến Tháng $6$ tăng đều thêm mỗi tháng $2{,}5^\\circ\\text{C}$. Biết Tháng $1$ là $16^\\circ\\text{C}$, nhiệt độ Tháng $6$ là:",
    "options": [
      "$31^\\circ\\text{C}$",
      "$26^\\circ\\text{C}$",
      "$28{,}5^\\circ\\text{C}$",
      "$27{,}5^\\circ\\text{C}$"
    ],
    "correctAnswer": 2,
    "explanation": "Từ Tháng $1$ đến Tháng $6$ trải qua $5$ khoảng tháng, mỗi tháng tăng $2{,}5^\\circ\\text{C}$ nên Tháng $6$ là $16 + 5 \\cdot 2{,}5 = 28{,}5^\\circ\\text{C}$.",
    "pedagogicalNote": "Phân tích kĩ mốc so sánh, độ dài khoảng thời gian và xu thế từ biểu đồ đoạn thẳng."
  },
  {
    "id": "c5-vd-189",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Vận dụng",
    "content": "Trên trục ngang của biểu đồ đoạn thẳng có đánh dấu các năm $1979, 1989, 1999, 2009, 2019$ cách đều nhau $2\\text{ cm}$ (mỗi $10$ năm ứng với $2\\text{ cm}$). Nếu bổ sung mốc năm $2024$ đúng tỉ lệ lên trục ngang, điểm năm $2024$ phải đặt cách điểm năm $2019$ một khoảng:",
    "options": [
      "$1\\text{ cm}$",
      "$2\\text{ cm}$",
      "$0{,}5\\text{ cm}$",
      "$1{,}5\\text{ cm}$"
    ],
    "correctAnswer": 0,
    "explanation": "Khoảng thời gian từ $2019$ đến $2024$ là $5$ năm, bằng một nửa chu kì $10$ năm, nên khoảng cách trên trục là $2 : 2 = 1\\text{ cm}$.",
    "pedagogicalNote": "Phân tích kĩ mốc so sánh, độ dài khoảng thời gian và xu thế từ biểu đồ đoạn thẳng."
  },
  {
    "id": "c5-vd-190",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Vận dụng",
    "content": "Số lượng học sinh tham gia câu lạc bộ Bơi lội của trường từ năm $2020$ đến $2023$ lần lượt là $40; 52; 65; 80$ em. Nếu xu thế tăng ở giai đoạn cuối ($2022$–$2023$) tiếp tục giữ nguyên số lượng tăng thêm như vậy cho năm $2024$, dự đoán số học sinh năm $2024$ là:",
    "options": [
      "$92$ học sinh",
      "$98$ học sinh",
      "$95$ học sinh",
      "$100$ học sinh"
    ],
    "correctAnswer": 2,
    "explanation": "Từ $2022$ đến $2023$ tăng $80 - 65 = 15$ học sinh. Nếu giữ nguyên mức tăng này, năm $2024$ dự kiến là $80 + 15 = 95$ học sinh.",
    "pedagogicalNote": "Phân tích kĩ mốc so sánh, độ dài khoảng thời gian và xu thế từ biểu đồ đoạn thẳng."
  },
  {
    "id": "c5-vd-191",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Vận dụng",
    "content": "Doanh thu bán hàng trực tuyến của một cửa hàng qua $4$ quý: Quý I ($120$ triệu), Quý II ($150$ triệu), Quý III ($180$ triệu), Quý IV ($250$ triệu). Doanh thu Quý IV chiếm bao nhiêu phần trăm tổng doanh thu cả năm (làm tròn đến hàng phần mười)?",
    "options": [
      "$35{,}7\\%$",
      "$30{,}0\\%$",
      "$25{,}7\\%$",
      "$40{,}2\\%$"
    ],
    "correctAnswer": 0,
    "explanation": "Tổng doanh thu cả năm: $120 + 150 + 180 + 250 = 700$ triệu đồng. Quý IV chiếm $\\frac{250}{700} \\cdot 100\\% \\approx 35{,}71\\% \\approx 35{,}7\\%$.",
    "pedagogicalNote": "Phân tích kĩ mốc so sánh, độ dài khoảng thời gian và xu thế từ biểu đồ đoạn thẳng."
  },
  {
    "id": "c5-vd-192",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Vận dụng",
    "content": "Theo biểu đồ dân số Việt Nam qua các cuộc tổng điều tra: $1979$ là $54{,}7$ triệu; $1989$ là $64{,}4$ triệu; $1999$ là $76{,}3$ triệu; $2009$ là $85{,}8$ triệu; $2019$ là $96{,}2$ triệu. Giai đoạn $10$ năm nào dân số tăng thêm ít nhất?",
    "options": [
      "Từ $1979$ đến $1989$",
      "Từ $1989$ đến $1999$",
      "Từ $1999$ đến $2009$ (tăng $9{,}5$ triệu)",
      "Từ $2009$ đến $2019$"
    ],
    "correctAnswer": 2,
    "explanation": "Mức tăng từng giai đoạn: $1979$–$1989$ là $9{,}7$ tr; $1989$–$1999$ là $11{,}9$ tr; $1999$–$2009$ là $9{,}5$ tr; $2009$–$2019$ là $10{,}4$ tr. Vậy $1999$–$2009$ tăng ít nhất.",
    "pedagogicalNote": "Phân tích kĩ mốc so sánh, độ dài khoảng thời gian và xu thế từ biểu đồ đoạn thẳng."
  },
  {
    "id": "c5-vd-193",
    "chapterId": "chuong-5",
    "chapterTitle": "Chương V: Thu thập và biểu diễn dữ liệu",
    "lessonId": "bai-19",
    "lessonTitle": "Bài 19: Biểu đồ đoạn thẳng",
    "difficulty": "Vận dụng",
    "content": "Một cửa hàng theo dõi tiền điện hàng tháng trong quý II (triệu đồng): Tháng $4$ hết $2{,}4$ triệu, Tháng $5$ hết $3{,}0$ triệu, Tháng $6$ hết $3{,}6$ triệu. So với Tháng $4$, tiền điện Tháng $6$ đã tăng bao nhiêu phần trăm?",
    "options": [
      "$50\\%$",
      "$25\\%$",
      "$33{,}3\\%$",
      "$120\\%$"
    ],
    "correctAnswer": 0,
    "explanation": "Tiền điện tăng từ $2{,}4$ lên $3{,}6$, mức tăng là $3{,}6 - 2{,}4 = 1{,}2$ triệu đồng. Tỉ lệ tăng so với Tháng $4$ là $\\frac{1{,}2}{2{,}4} \\cdot 100\\% = 50\\%$.",
    "pedagogicalNote": "Phân tích kĩ mốc so sánh, độ dài khoảng thời gian và xu thế từ biểu đồ đoạn thẳng."
  }
];
