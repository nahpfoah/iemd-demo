"use client";

import Link from "next/link";
import { CheckCircle2, Award, Flag, Home, ChevronRight } from "lucide-react";

export default function TamNhinPage() {
  const suMenhItems = [
    "Đảm bảo học viên có đủ kiến thức và kỹ năng trở thành cán bộ đáng tin cậy.",
    "Là nơi học viên quay lại để cập nhật, nâng cao năng lực.",
    "Là nơi mà các nhà trường, cơ quan quản lý giáo dục, nhà giáo và người quan tâm đến giáo dục thu nhận được thông tin khoa học.",
    "Là nơi các vấn đề nảy sinh trong thực tiễn giáo dục được xác định, trao đổi và tư vấn giải quyết.",
    "Là chỗ dựa chuyên môn cho các cơ sở bồi dưỡng cán bộ quản lý và công chức giáo dục địa phương.",
  ];

  const tapTheItems = [
    "Tham gia tìm kiếm, ứng dụng và phổ biến kiến thức về quản lý giáo dục.",
    "Khuyến khích hợp tác mạnh mẽ ở cả trong nước và quốc tế.",
    "Thực hiện dân chủ, kỷ cương, tình thương, trách nhiệm vì lợi ích học viên.",
  ];

  const chinhSachItems = [
    "Thực hiện kịp thời, đầy đủ chương trình, kế hoạch đào tạo - bồi dưỡng.",
    "Đa dạng hóa các loại hình đào tạo, đổi mới nội dung và phương pháp giảng dạy.",
    "Cải tiến không ngừng công tác quản lý trong nhà trường.",
    "Đội ngũ cán bộ, giảng viên nhiệt tình, tận tâm, đủ phẩm chất và năng lực.",
    "Trường lớp khang trang, thiết bị hiện đại, môi trường sư phạm chuyên nghiệp.",
  ];

  const mucTieuItems = [
    "Tối thiểu 80% bài giảng được thực hiện theo phương pháp dạy học tích cực.",
    "100% giảng viên được đồng nghiệp xếp loại đạt yêu cầu trở lên, ít nhất 50% đạt loại khá, giỏi.",
    "Ít nhất 80% học viên thừa nhận bài giảng có tính thiết thực, cập nhật và liên hệ thực tiễn.",
    "Đảm bảo 100% chuyên đề có tài liệu học tập, ít nhất 80% sử dụng phương tiện dạy học hiện đại.",
    "100% học viên tham gia đầy đủ chương trình đạt kết quả học tập cuối khóa từ trung bình trở lên.",
  ];

  return (
    <main className="bg-white">
      
      {/* ========================================================= */}
      {/* THANH BREADCRUMB (Điều hướng) */}
      {/* ========================================================= */}
      <div className="bg-[#F8FAFC] border-b border-gray-100 py-3 md:py-4">
        <div className="mx-auto max-w-[1200px] px-4 md:px-8">
          <nav className="flex text-[14px] md:text-[15px] text-[#4B5563]">
            <ol className="flex items-center space-x-1.5 md:space-x-2 overflow-x-auto whitespace-nowrap scrollbar-hide">
              <li>
                <Link href="/" className="flex items-center hover:text-[#283890] transition-colors">
                  <Home className="mb-0.5 mr-1.5 h-4 w-4" />
                  Trang chủ
                </Link>
              </li>
              <li>
                <ChevronRight className="h-4 w-4 text-gray-400" />
              </li>
              <li>
                <Link href="/gioi-thieu" className="hover:text-[#283890] transition-colors">
                  Giới thiệu
                </Link>
              </li>
              <li>
                <ChevronRight className="h-4 w-4 text-gray-400" />
              </li>
              <li className="font-semibold text-[#bf1e2e]">
                Tầm nhìn – Sứ mệnh
              </li>
            </ol>
          </nav>
        </div>
      </div>

      <article className="mx-auto max-w-[1200px] px-4 md:px-8 py-10 lg:py-16">
        
        {/* ========================================================= */}
        {/* 1. SỨ MỆNH VÀ GIÁ TRỊ CỐT LÕI */}
        {/* ========================================================= */}
        <section className="mb-16 lg:mb-20">
          <div className="mb-8">
            <h2 className="text-[22px] font-bold uppercase tracking-tight text-[#283890] md:text-[26px]">
              Sứ mệnh và Giá trị cốt lõi
            </h2>
            <div className="mt-3 h-[3px] w-16 bg-[#bf1e2e]"></div>
          </div>

          <p className="mb-8 text-[16px] leading-relaxed text-[#4B5563] lg:text-[18px]">
            Trường Cán bộ Quản lý Giáo dục TP.Hồ Chí Minh duy trì và nâng cao
            vị trí của mình với tư cách là một trung tâm uy tín hàng đầu cấp
            quốc gia về đào tạo - bồi dưỡng cán bộ quản lý, công chức, viên
            chức Nhà nước ngành giáo dục với chuẩn mực cao nhất:
          </p>

          <div className="space-y-4">
            {suMenhItems.map((item, i) => (
              <div key={i} className="flex items-start gap-4">
                <CheckCircle2 className="mt-1 h-[22px] w-[22px] shrink-0 text-[#283890]" strokeWidth={2} />
                <p className="text-[16px] leading-relaxed text-[#374151] lg:text-[18px]">
                  {item}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <h3 className="mb-4 text-[17px] font-bold text-[#283890] lg:text-[18px]">
              Toàn trường là một tập thể:
            </h3>
            <div className="space-y-4">
              {tapTheItems.map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <CheckCircle2 className="mt-1 h-[22px] w-[22px] shrink-0 text-[#283890]" strokeWidth={2} />
                  <p className="text-[16px] leading-relaxed text-[#374151] lg:text-[18px]">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --- HÌNH ẢNH XEN KẼ 1 --- */}
        <div className="mb-16 lg:mb-20 w-full overflow-hidden rounded-2xl shadow-sm">
          <img
            src="/images/tin tuc 7/anh_6.jpg"
            alt="Môi trường giáo dục hiện đại"
            className="h-[300px] w-full object-cover transition-transform duration-700 hover:scale-105 md:h-[750px]"
          />
        </div>

        {/* ========================================================= */}
        {/* 2. CHÍNH SÁCH CHẤT LƯỢNG */}
        {/* ========================================================= */}
        <section className="mb-16 lg:mb-20">
          <div className="mb-8">
            <h2 className="text-[22px] font-bold uppercase tracking-tight text-[#283890] md:text-[26px]">
              Chính sách chất lượng
            </h2>
            <div className="mt-3 h-[3px] w-16 bg-[#bf1e2e]"></div>
          </div>

          <p className="mb-8 text-[16px] leading-relaxed text-[#4B5563] lg:text-[18px]">
            Lãnh đạo trường và toàn thể giảng viên, cán bộ cam kết xây dựng, duy trì và cải tiến liên tục hệ thống quản lý chất lượng QMS ISO 9001:2000 với các tiêu chí khắt khe nhất:
          </p>

          <div className="space-y-4">
            {chinhSachItems.map((item, i) => (
              <div key={i} className="flex items-start gap-4">
                <CheckCircle2 className="mt-1 h-[22px] w-[22px] shrink-0 text-[#283890]" strokeWidth={2} />
                <p className="text-[16px] leading-relaxed text-[#374151] lg:text-[18px]">
                  {item}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-xl bg-[#F8FAFC] p-6 md:p-8 border-l-[4px] border-[#bf1e2e]">
            <div className="mb-2 flex items-center gap-3">
              <Award className="h-[22px] w-[22px] text-[#bf1e2e]" />
              <h3 className="text-[17px] font-bold uppercase text-[#283890]">
                Phương châm cốt lõi
              </h3>
            </div>
            <p className="text-[16px] font-medium leading-relaxed text-[#4B5563] lg:text-[18px]">
              Giảng dạy gắn liền với nghiên cứu khoa học và thực tiễn quản lý giáo dục.
            </p>
          </div>
        </section>

        {/* --- HÌNH ẢNH XEN KẼ 2 --- */}
        <div className="mb-16 lg:mb-20 w-full overflow-hidden rounded-2xl shadow-sm">
          <img
            src="/images/tin tuc 7/anh_7.jpg"
            alt="Tập thể cán bộ nhà trường"
            className="h-[300px] w-full object-cover transition-transform duration-700 hover:scale-105 md:h-[750px]"
          />
        </div>

        {/* ========================================================= */}
        {/* 3. MỤC TIÊU */}
        {/* ========================================================= */}
        <section>
          <div className="mb-8">
            <h2 className="text-[22px] font-bold uppercase tracking-tight text-[#283890] md:text-[26px]">
              Mục tiêu chất lượng
            </h2>
            <div className="mt-3 h-[3px] w-16 bg-[#bf1e2e]"></div>
          </div>

          <div className="space-y-4">
            {mucTieuItems.map((item, i) => (
              <div key={i} className="flex items-start gap-4">
                <CheckCircle2 className="mt-1 h-[22px] w-[22px] shrink-0 text-[#283890]" strokeWidth={2} />
                <p className="text-[16px] leading-relaxed text-[#374151] lg:text-[18px]">
                  {item}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-xl bg-[#F8FAFC] p-6 md:p-8 border-l-[4px] border-[#bf1e2e]">
            <div className="mb-2 flex items-center gap-3">
              <Flag className="h-[22px] w-[22px] text-[#bf1e2e]" />
              <h3 className="text-[17px] font-bold uppercase text-[#283890]">
                Cam kết thực hiện
              </h3>
            </div>
            <p className="text-[16px] font-medium leading-relaxed text-[#4B5563] lg:text-[18px]">
              Lãnh đạo và toàn thể cán bộ cam kết thực hiện nghiêm ngặt và đạt chuẩn các mục tiêu trên.
            </p>
          </div>
        </section>

      </article>
    </main>
  );
}