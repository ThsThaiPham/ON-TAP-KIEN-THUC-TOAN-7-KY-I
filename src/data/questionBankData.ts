import { Question } from '../types';
import { CHUONG_1_QUESTIONS } from './questions/chuong1';
import { CHUONG_2_QUESTIONS } from './questions/chuong2';
import { CHUONG_3_QUESTIONS } from './questions/chuong3';
import { CHUONG_4_QUESTIONS } from './questions/chuong4';
import { CHUONG_5_QUESTIONS } from './questions/chuong5';

export const QUESTION_BANK: Question[] = [
  ...CHUONG_1_QUESTIONS,
  ...CHUONG_2_QUESTIONS,
  ...CHUONG_3_QUESTIONS,
  ...CHUONG_4_QUESTIONS,
  ...CHUONG_5_QUESTIONS,
];

export const CHAPTER_LIST_KY1 = [
  { id: 'chuong-1', number: '1', title: 'Chương I: Tập hợp các số hữu tỉ' },
  { id: 'chuong-2', number: '2', title: 'Chương II: Số thực' },
  { id: 'chuong-3', number: '3', title: 'Chương III: Góc và đường thẳng song song' },
  { id: 'chuong-4', number: '4', title: 'Chương IV: Tam giác bằng nhau' },
  { id: 'chuong-5', number: '5', title: 'Chương V: Thu thập và biểu diễn dữ liệu' },
];

export const LESSON_MAP_KY1: Record<string, { id: string; title: string }[]> = {
  'chuong-1': [
    { id: 'bai-1', title: 'Bài 1: Tập hợp các số hữu tỉ' },
    { id: 'bai-2', title: 'Bài 2: Cộng, trừ, nhân, chia số hữu tỉ' },
    { id: 'bai-3', title: 'Bài 3: Luỹ thừa với số mũ tự nhiên của một số hữu tỉ' },
    { id: 'bai-4', title: 'Bài 4: Thứ tự thực hiện các phép tính. Quy tắc chuyển vế' },
  ],
  'chuong-2': [
    { id: 'bai-5', title: 'Bài 5: Làm quen với số thập phân vô hạn tuần hoàn' },
    { id: 'bai-6', title: 'Bài 6: Số vô tỉ. Căn bậc hai số học' },
    { id: 'bai-7', title: 'Bài 7: Tập hợp các số thực' },
  ],
  'chuong-3': [
    { id: 'bai-8', title: 'Bài 8: Góc ở vị trí đặc biệt. Tia phân giác của một góc' },
    { id: 'bai-9', title: 'Bài 9: Hai đường thẳng song song và dấu hiệu nhận biết' },
    { id: 'bai-10', title: 'Bài 10: Tiên đề Euclid. Tính chất của hai đường thẳng song song' },
    { id: 'bai-11', title: 'Bài 11: Định lí và chứng minh định lí' },
  ],
  'chuong-4': [
    { id: 'bai-12', title: 'Bài 12: Tổng các góc trong một tam giác' },
    { id: 'bai-13', title: 'Bài 13: Hai tam giác bằng nhau. Trường hợp bằng nhau c.c.c' },
    { id: 'bai-14', title: 'Bài 14: Trường hợp bằng nhau c.g.c và g.c.g' },
    { id: 'bai-15', title: 'Bài 15: Các trường hợp bằng nhau của tam giác vuông' },
    { id: 'bai-16', title: 'Bài 16: Tam giác cân. Đường trung trực của đoạn thẳng' },
  ],
  'chuong-5': [
    { id: 'bai-17', title: 'Bài 17: Thu thập và phân loại dữ liệu' },
    { id: 'bai-18', title: 'Bài 18: Biểu đồ hình quạt tròn' },
    { id: 'bai-19', title: 'Bài 19: Biểu đồ đoạn thẳng' },
  ],
};
