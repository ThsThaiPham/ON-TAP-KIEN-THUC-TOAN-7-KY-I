import React, { useRef, useState } from 'react';
import { ExamResult } from '../types';
import { toPng } from 'html-to-image';
import {
  Award,
  Printer,
  Maximize2,
  Minimize2,
  CheckCircle2,
  Sparkles,
  Star,
  Check,
  Share2,
  ShieldCheck,
  Download,
  Loader2
} from 'lucide-react';

interface Certificate16x9Props {
  examResult: ExamResult;
  onPrint?: () => void;
}

export const Certificate16x9: React.FC<Certificate16x9Props> = ({
  examResult,
  onPrint
}) => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const certRef = useRef<HTMLDivElement>(null);

  const { student, score, classification, correctCount, totalQuestions } = examResult;
  const percentage = Math.round((correctCount / totalQuestions) * 100);

  // Generate certificate code from ID or timestamp
  const certCode = `MAT7-K1-${examResult.id.replace(/[^a-zA-Z0-9]/g, '').slice(-6).toUpperCase() || '2024VN'}`;
  const issueDate = new Date().toLocaleDateString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });

  // Color config based on classification
  const getBadgeStyle = () => {
    switch (classification) {
      case 'Xuất sắc':
        return {
          ribbon: 'from-amber-500 via-orange-500 to-amber-600',
          text: 'text-amber-950',
          badgeBg: 'bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400',
          border: 'border-amber-500',
          sealColor: 'text-amber-600',
          subLabel: 'Danh hiệu Thủ khoa ôn tập xuất sắc'
        };
      case 'Tốt':
        return {
          ribbon: 'from-orange-500 via-amber-500 to-yellow-600',
          text: 'text-amber-950',
          badgeBg: 'bg-gradient-to-r from-orange-300 via-amber-200 to-yellow-300',
          border: 'border-orange-400',
          sealColor: 'text-orange-600',
          subLabel: 'Thành tích học tập vững vàng'
        };
      case 'Khá':
        return {
          ribbon: 'from-amber-500 to-emerald-600',
          text: 'text-emerald-950',
          badgeBg: 'bg-gradient-to-r from-amber-200 to-emerald-200',
          border: 'border-emerald-400',
          sealColor: 'text-emerald-600',
          subLabel: 'Đạt kết quả khá & tiến bộ'
        };
      case 'Đạt':
        return {
          ribbon: 'from-amber-600 to-teal-600',
          text: 'text-teal-950',
          badgeBg: 'bg-gradient-to-r from-amber-100 to-teal-100',
          border: 'border-teal-400',
          sealColor: 'text-teal-600',
          subLabel: 'Đạt chuẩn kiến thức cơ bản'
        };
      default:
        return {
          ribbon: 'from-slate-600 to-amber-700',
          text: 'text-slate-900',
          badgeBg: 'bg-gradient-to-r from-slate-200 to-amber-100',
          border: 'border-slate-400',
          sealColor: 'text-amber-700',
          subLabel: 'Cần tiếp tục rèn luyện ôn tập thêm'
        };
    }
  };

  const style = getBadgeStyle();

  const handleCopyCode = () => {
    navigator.clipboard.writeText(`Chứng nhận Toán 7 Kỳ I - Mã số: ${certCode} - Học sinh: ${student.fullName || 'Học sinh'} - Điểm: ${score}/10 (${percentage}%) - Xếp loại: ${classification}`);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2500);
  };

  const handlePrintCertificateOnly = () => {
    if (onPrint) {
      onPrint();
    } else {
      window.print();
    }
  };

  const handleDownloadCertificateImage = async () => {
    if (!certRef.current) return;
    try {
      setIsDownloading(true);

      // Ensure fonts are loaded before capturing
      if (document.fonts) {
        await document.fonts.ready;
      }

      // Generate ultra high resolution 16:9 image with pure bright background and high contrast
      const dataUrl = await toPng(certRef.current, {
        quality: 1,
        pixelRatio: 2.5,
        backgroundColor: '#FFFFFF',
        cacheBust: true,
        skipFonts: true,
      });

      const safeStudentName = (student.fullName || 'Hoc_Sinh')
        .trim()
        .replace(/\s+/g, '_')
        .replace(/[^a-zA-Z0-9_ÀÁÂÃÈÉÊÌÍÒÓÔÕÙÚĂĐĨŨƠàáâãèéêìíòóôõùúăđĩũơƯĂẠẢẤẦẨẪẬẮẰẲẴẶẸẺẼỀỀỂưăạảấầẩẫậắằẳẵặẹẻẽềềểỄỆỈỊỌỎỐỒỔỖỘỚỜỞỠỢỤỦỨỪễệỉịọỏốồổỗộớờởỡợụủứừỬỮỰỲỴÝỶỸửữựỳỵỷỹ]/g, '');

      const link = document.createElement('a');
      link.download = `Giay_Chung_Nhan_Toan_7_${safeStudentName}_${certCode}.png`;
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.error('Lỗi khi tải chứng nhận:', error);
      handlePrintCertificateOnly();
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Top Action Bar for Certificate */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-gradient-to-r from-amber-50 via-orange-50 to-amber-100/70 p-4 rounded-2xl border border-amber-200/80 shadow-2xs print:hidden">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 text-white flex items-center justify-center shadow-xs">
            <Award className="w-5 h-5 text-yellow-100" />
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-amber-950 flex items-center gap-1.5">
              <span>Chứng Nhận Hoàn Thành Ôn Tập Toán 7</span>
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-200 text-amber-900 border border-amber-300">
                Chuẩn 16:9 Sáng Rõ
              </span>
            </h3>
            <p className="text-xs text-amber-800/80">
              Định dạng chuẩn tỉ lệ 16:9 sắc nét, nền sáng trang trọng, chữ in rõ ràng, sẵn sàng in hoặc tải về.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            id="btn-download-cert"
            type="button"
            onClick={handleDownloadCertificateImage}
            disabled={isDownloading}
            className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 hover:from-emerald-700 hover:to-teal-800 disabled:opacity-75 text-white text-xs font-extrabold transition flex items-center gap-1.5 cursor-pointer shadow-xs"
            title="Tải Giấy chứng nhận 16:9 độ nét cao về máy (.PNG)"
          >
            {isDownloading ? (
              <>
                <Loader2 className="w-3.5 h-3.5 text-amber-200 animate-spin" />
                <span>Đang tạo ảnh...</span>
              </>
            ) : (
              <>
                <Download className="w-3.5 h-3.5 text-amber-200" />
                <span>Tải Chứng Nhận (PNG)</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleCopyCode}
            className="px-3 py-1.5 rounded-xl bg-white hover:bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-2xs"
            title="Sao chép thông tin chứng nhận"
          >
            {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Share2 className="w-3.5 h-3.5 text-amber-600" />}
            <span>{isCopied ? 'Đã chép' : 'Sao chép mã'}</span>
          </button>

          <button
            type="button"
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="px-3 py-1.5 rounded-xl bg-white hover:bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-2xs"
            title={isFullscreen ? 'Thu nhỏ' : 'Xem toàn màn hình 16:9'}
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            <span>{isFullscreen ? 'Thu nhỏ' : 'Toàn màn hình'}</span>
          </button>

          <button
            type="button"
            onClick={handlePrintCertificateOnly}
            className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-600 hover:to-orange-600 text-white text-xs font-extrabold transition flex items-center gap-1.5 cursor-pointer shadow-xs"
          >
            <Printer className="w-3.5 h-3.5 text-yellow-200" />
            <span>In Chứng Nhận</span>
          </button>
        </div>
      </div>

      {/* Main Certificate Outer Frame with Horizontal Scroll Protection for Small Devices */}
      <div
        className={`transition-all duration-300 ${
          isFullscreen
            ? 'fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm p-3 sm:p-8 flex items-center justify-center overflow-auto'
            : 'w-full overflow-x-auto pb-2'
        }`}
      >
        <div
          ref={certRef}
          className={`w-full max-w-5xl min-w-[640px] sm:min-w-0 mx-auto aspect-[16/9] relative rounded-2xl overflow-hidden shadow-xl border-4 border-amber-400 text-slate-900 select-none print:shadow-none print:border-amber-500 print:w-full print:aspect-[16/9] ${
            isFullscreen ? 'max-h-[95vh] w-auto aspect-[16/9]' : ''
          }`}
          style={{
            backgroundColor: '#FFFFFF',
            backgroundImage: `
              radial-gradient(circle at 12% 12%, rgba(251, 191, 36, 0.08) 0%, transparent 45%),
              radial-gradient(circle at 88% 88%, rgba(249, 115, 22, 0.08) 0%, transparent 45%),
              radial-gradient(circle at 50% 50%, rgba(254, 240, 138, 0.04) 0%, transparent 60%)
            `
          }}
        >
          {/* Close button if in fullscreen */}
          {isFullscreen && (
            <button
              onClick={() => setIsFullscreen(false)}
              className="absolute top-3 right-3 z-30 p-2 rounded-full bg-slate-900/70 text-white hover:bg-slate-900 transition print:hidden"
              title="Đóng toàn màn hình"
            >
              <Minimize2 className="w-4 h-4" />
            </button>
          )}

          {/* Ornamental Outer Golden Border with Corner Accents */}
          <div className="absolute inset-2 sm:inset-3 border-2 border-amber-300 rounded-xl pointer-events-none" />
          <div className="absolute inset-3 sm:inset-4 border border-dashed border-amber-400/70 rounded-lg pointer-events-none" />

          {/* 4 Corner Traditional Royal Flourishes in Amber */}
          <div className="absolute top-3.5 left-3.5 w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 border-t-4 border-l-4 border-amber-500 rounded-tl-lg pointer-events-none" />
          <div className="absolute top-3.5 right-3.5 w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 border-t-4 border-r-4 border-amber-500 rounded-tr-lg pointer-events-none" />
          <div className="absolute bottom-3.5 left-3.5 w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 border-b-4 border-l-4 border-amber-500 rounded-bl-lg pointer-events-none" />
          <div className="absolute bottom-3.5 right-3.5 w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 border-b-4 border-r-4 border-amber-500 rounded-br-lg pointer-events-none" />

          {/* Background Watermark / Math Geometric Symbols */}
          <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none">
            <svg viewBox="0 0 500 500" className="w-[60%] h-[60%] text-amber-950" fill="currentColor">
              <circle cx="250" cy="250" r="230" stroke="currentColor" strokeWidth="6" fill="none" />
              <circle cx="250" cy="250" r="190" stroke="currentColor" strokeWidth="2" strokeDasharray="6 6" fill="none" />
              <path d="M250 40 L270 200 L430 200 L290 280 L350 440 L250 330 L150 440 L210 280 L70 200 L230 200 Z" />
            </svg>
          </div>

          {/* Inner Content Area - Guaranteed to fit strictly within 16:9 proportional canvas without overflow */}
          <div className="relative z-10 w-full h-full px-4 py-2.5 sm:px-6 sm:py-3 md:px-8 md:py-3.5 flex flex-col justify-between overflow-hidden">
            {/* Logo Thầy giáo Ths. Thai Pham - Góc trên bên trái của giấy chứng nhận */}
            <div className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 md:top-3.5 md:left-3.5 z-20 flex items-center">
              <div className="relative p-0.5 rounded-full bg-gradient-to-tr from-amber-400 via-amber-200 to-amber-500 shadow-sm">
                <img
                  src="/logo_tp.png"
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (!target.dataset.tried) {
                      target.dataset.tried = 'true';
                      target.src = '/LOGO TP.jpg';
                    }
                  }}
                  alt="Logo Thầy giáo Ths. Thai Pham - Toán THCS"
                  className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full object-contain bg-white block"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Header: National Header & Motto & Certificate Title */}
            <div className="text-center space-y-0.5 px-8 sm:px-14 md:px-16">
              <div className="text-[7.5px] sm:text-[9px] md:text-[10px] font-black tracking-[0.16em] text-slate-950 uppercase">
                CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM
              </div>
              <div className="text-[6.5px] sm:text-[8px] md:text-[9px] font-bold text-slate-800 italic tracking-wider">
                Độc lập – Tự do – Hạnh phúc
              </div>
              <div className="flex items-center justify-center gap-1.5 text-amber-500 my-0.5">
                <span className="w-6 sm:w-10 h-[1px] bg-gradient-to-r from-transparent to-amber-400" />
                <Star className="w-2 sm:w-2.5 h-2 sm:h-2.5 fill-amber-400 text-amber-500" />
                <span className="w-6 sm:w-10 h-[1px] bg-gradient-to-l from-transparent to-amber-400" />
              </div>

              {/* Main Certificate Title */}
              <div className="pt-0.5">
                <span className="text-[7px] sm:text-[8.5px] md:text-[10px] font-black text-amber-950 uppercase tracking-wide whitespace-nowrap block">
                  BỘ SÁCH KẾT NỐI TRI THỨC VỚI CUỘC SỐNG • CHƯƠNG TRÌNH GDPT 2018
                </span>
                <h1
                  className="text-sm sm:text-xl md:text-2xl lg:text-[26px] font-black text-amber-900 uppercase drop-shadow-2xs whitespace-nowrap mt-0.5 leading-tight"
                  style={{ fontFamily: "'Times New Roman', 'Be Vietnam Pro', serif" }}
                >
                  <span className="inline-block" style={{ letterSpacing: '-0.01em' }}>GIẤY</span>{' '}
                  <span className="inline-block" style={{ letterSpacing: '0.02em' }}>CHỨNG NHẬN</span>
                </h1>
                <div className="text-[8px] sm:text-[9.5px] md:text-[11px] font-black text-slate-950 tracking-wide mt-0.5">
                  HOÀN THÀNH CHƯƠNG TRÌNH ÔN TẬP TOÁN 7 – HỌC KỲ I
                </div>
              </div>
            </div>

            {/* Recipient Section */}
            <div className="text-center space-y-0.5 my-auto py-0.5">
              <p className="text-[7.5px] sm:text-[8.5px] md:text-[9.5px] text-slate-700 italic font-medium">
                Trân trọng trao tặng chứng nhận cho học sinh:
              </p>
              <div className="text-sm sm:text-xl md:text-2xl font-black text-slate-950 font-serif tracking-wide leading-tight">
                {student.fullName || 'HỌC SINH TOÁN 7'}
              </div>

              <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-2 text-[8px] sm:text-[9.5px] md:text-[10.5px] text-slate-950 font-bold">
                <span className="px-2 py-0.2 rounded-full bg-amber-100 border border-amber-300 text-slate-950">
                  Lớp: {student.className || '7'}
                </span>
                <span className="text-amber-500">•</span>
                <span className="px-2 py-0.2 rounded-full bg-amber-100 border border-amber-300 text-slate-950">
                  Trường: {student.schoolName || 'Trường THCS'}
                </span>
              </div>

              <p className="text-[7.5px] sm:text-[8.5px] md:text-[9.5px] text-slate-800 max-w-xl mx-auto leading-tight font-medium pt-0.5">
                Đã hoàn thành xuất sắc bài kiểm tra và ôn tập toàn diện kiến thức 5 Chương Toán 7 Kỳ I:
                <span className="font-bold text-amber-950"> Số hữu tỉ, Số thực, Góc &amp; Hai đường thẳng song song, Tam giác bằng nhau, Thu thập &amp; Biểu diễn dữ liệu</span>.
              </p>
            </div>

            {/* Results & Honours Block - Bright background and high contrast text */}
            <div className="bg-amber-50/90 border border-amber-300 rounded-xl px-2 py-1 sm:px-3 sm:py-1 max-w-xl w-full mx-auto shadow-2xs my-auto">
              <div className="grid grid-cols-3 divide-x divide-amber-300 text-center">
                {/* Score */}
                <div className="px-1">
                  <div className="text-[7px] sm:text-[8.5px] font-black text-amber-950 uppercase tracking-wider">
                    Điểm Số
                  </div>
                  <div className="text-xs sm:text-base md:text-lg font-black text-amber-950 flex items-baseline justify-center gap-0.5">
                    <span>{score}</span>
                    <span className="text-[7.5px] sm:text-[9px] font-bold text-amber-800">/ 10</span>
                  </div>
                </div>

                {/* Accuracy */}
                <div className="px-1">
                  <div className="text-[7px] sm:text-[8.5px] font-black text-amber-950 uppercase tracking-wider">
                    Độ Chính Xác
                  </div>
                  <div className="text-xs sm:text-base md:text-lg font-black text-amber-950 leading-tight">
                    {percentage}%
                  </div>
                  <div className="text-[6.5px] sm:text-[7.5px] text-slate-700 font-semibold hidden sm:block">
                    {correctCount}/{totalQuestions} câu đúng
                  </div>
                </div>

                {/* Classification - Highlighted */}
                <div className="px-1 flex flex-col items-center justify-center">
                  <div className="text-[7px] sm:text-[8.5px] font-black text-amber-950 uppercase tracking-wider">
                    Xếp Loại Đạt Được
                  </div>
                  <div className="inline-flex items-center gap-1 mt-0.5">
                    <span
                      className={`px-2 py-0.2 rounded-md text-[9px] sm:text-[10.5px] md:text-xs font-black uppercase tracking-wide border shadow-2xs ${style.badgeBg} ${style.text} ${style.border}`}
                    >
                      {classification}
                    </span>
                  </div>
                </div>
              </div>

              {/* Classification Threshold Legend */}
              <div className="mt-0.5 pt-0.5 border-t border-amber-200/90 flex flex-nowrap items-center justify-center gap-1 sm:gap-2 text-[6.5px] sm:text-[7.5px] md:text-[8px] text-slate-800 font-semibold whitespace-nowrap overflow-hidden">
                <span className="text-amber-950 font-bold">Thang xếp loại:</span>
                <span className={percentage >= 90 ? 'text-amber-950 font-black underline' : 'opacity-85'}>
                  ≥ 90%: Xuất sắc
                </span>
                <span>•</span>
                <span className={percentage >= 80 && percentage < 90 ? 'text-amber-950 font-black underline' : 'opacity-85'}>
                  ≥ 80%: Tốt
                </span>
                <span>•</span>
                <span className={percentage >= 70 && percentage < 80 ? 'text-amber-950 font-black underline' : 'opacity-85'}>
                  ≥ 70%: Khá
                </span>
                <span>•</span>
                <span className={percentage >= 50 && percentage < 70 ? 'text-amber-950 font-black underline' : 'opacity-85'}>
                  ≥ 50%: Đạt
                </span>
                <span>•</span>
                <span className={percentage < 50 ? 'text-amber-950 font-black underline' : 'opacity-85'}>
                  &lt; 50%: Chưa đạt
                </span>
              </div>
            </div>

            {/* Footer: Identification & Signature / Seal */}
            <div className="grid grid-cols-2 items-end pt-0.5 px-2 sm:px-4 text-[7px] sm:text-[8.5px]">
              {/* Left: Certificate ID, Date, Stamp of authenticity */}
              <div className="space-y-0.5 pb-0.5">
                <div className="flex items-center gap-1 text-emerald-900 font-black text-[6.5px] sm:text-[8px]">
                  <ShieldCheck className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-emerald-700 shrink-0" />
                  <span>XÁC THỰC HỆ THỐNG TRỰC TUYẾN</span>
                </div>
                <div className="text-[6.5px] sm:text-[8px] text-slate-800">
                  Mã chứng nhận: <strong className="text-slate-950 font-mono">{certCode}</strong>
                </div>
                <div className="text-[6.5px] sm:text-[8px] text-slate-800">
                  Ngày cấp: <strong className="text-slate-950">{issueDate}</strong>
                </div>
                <div className="text-[6px] sm:text-[7px] text-slate-700 hidden sm:block">
                  Hệ thống Khảo thí Toán THCS Thầy giáo Ths. Phạm Ngọc Thái
                </div>
              </div>

              {/* Right: Teacher Signature & Official Seal */}
              <div className="text-center flex flex-col items-center ml-auto pb-0.5">
                <div className="text-[6.5px] sm:text-[8px] text-slate-800 font-medium italic">
                  Đà Nẵng, ngày {issueDate}
                </div>
                <div className="text-[6.5px] sm:text-[8px] md:text-[9px] font-black text-slate-950 uppercase tracking-wider mt-0.5">
                  TÁC GIẢ HỌC LIỆU &amp; GIÁO VIÊN CHUYÊN MÔN
                </div>

                {/* Artistic Teacher Signature & Red Seal */}
                <div className="relative my-0.5 w-22 sm:w-26 md:w-28 h-6 sm:h-7 md:h-8 flex items-center justify-center">
                  {/* Circular Red Educational Seal */}
                  <div className="absolute -left-1 sm:left-0 w-6 h-6 sm:w-7.5 sm:h-7.5 md:w-8.5 md:h-8.5 rounded-full border-1.5 border-red-600 bg-red-100/30 flex flex-col items-center justify-center text-[3.5px] sm:text-[4.5px] font-black text-red-700 uppercase tracking-tighter opacity-90 rotate-[-12deg] pointer-events-none shadow-2xs">
                    <span className="text-[2.5px] sm:text-[3.5px]">★ ★ ★</span>
                    <span className="text-[3.5px] sm:text-[4.5px] leading-tight">TOÁN 7 KNTT</span>
                    <span className="text-[2.5px] sm:text-[3.5px]">THS. PHẠM NGỌC THÁI</span>
                    <span className="text-[2.5px] sm:text-[3px]">ĐÃ THẨM ĐỊNH</span>
                  </div>

                  {/* Stylized Signature Script */}
                  <div className="font-serif italic font-black text-xs sm:text-sm md:text-base text-blue-950 tracking-wide select-none drop-shadow-2xs rotate-[-3deg] relative z-10">
                    Phạm Ngọc Thái
                  </div>
                </div>

                <div className="text-[7.5px] sm:text-[9px] md:text-[10px] font-black text-slate-950 font-serif">
                  ThS. PHẠM NGỌC THÁI
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
