"use client";

import PageHero from "@/src/components/Pagehero";
import { CheckCircle2 } from "lucide-react";

export default function TamNhinPage() {
  const suMenhItems = [
    "Đảm bảo học viên có đủ kiến thức và kỹ năng trở thành cán bộ đáng tin cậy",
    "Là nơi học viên quay lại để cập nhật, nâng cao năng lực",
    "Là nơi mà các nhà trường, các cơ quan quản lý giáo dục, các nhà giáo, cha mẹ học sinh và những người quan tâm đến giáo dục có thể thu nhận được những thông tin khoa học",
    "Là nơi các vấn đề nảy sinh và các giải pháp trong thực tiễn giáo dục cũng như quản lý giáo dục được xác định, được trao đổi và được tư vấn giải quyết",
    "Là chỗ dựa về chuyên môn cho các cơ sở bồi dưỡng cán bộ quản lý và công chức giáo dục của các địa phương",
  ];

  const chinhSachItems = [
    "Thực hiện kịp thời, đầy đủ chương trình, kế hoạch đào tạo - bồi dưỡng.",
    "Đa dạng hóa các loại hình đào tạo - bồi dưỡng, đổi mới nội dung, phương pháp giảng dạy.",
    "Cải tiến công tác quản lý trong nhà trường.",
    "Đội ngũ cán bộ quản lý, giảng viên, nhân viên nhiệt tình, tận tâm, đủ phẩm chất và năng lực thực hiện tốt công tác đào tạo - bồi dưỡng.",
    "Trường lớp khang trang, sạch sẽ, trang thiết bị hiện đại, phong cách giao tiếp công sở văn minh, lịch sự, môi trường sư phạm tốt.",
  ];

  const mucTieuItems = [
    "Tối thiểu 80% bài giảng được thực hiện theo phương pháp dạy học tích cực.",
    "Dựa vào các tiêu chí đánh giá chất lượng giảng dạy theo quy định của nhà trường, 100% giảng viên được đồng nghiệp xếp loại đạt yêu cầu trở lên, trong đó ít nhất 50% đạt loại khá, giỏi.",
    "Có ít nhất 80% học viên được hỏi ý kiến thừa nhận: các bài giảng có tính thiết thực - bổ ích, cập nhật và có liên hệ thực tiễn ở mức độ vừa hoặc nhiều; phương pháp giảng dạy phù hợp.",
    "Đảm bảo 100% số chuyên đề có tài liệu học tập, ít nhất 80% số chuyên đề có sử dụng phương tiện dạy học (máy tính, projector, overhead, v.v).",
    "Có ít nhất 80% số học viên không nghỉ học quá quy định trong bất cứ chuyên đề nào. 100% số học viên tham gia đầy đủ chương trình khóa học đạt kết quả học tập cuối khóa từ trung bình trở lên.",
  ];

  return (
    <main className="bg-[#f8f9fa]">
      <PageHero
        title="Tầm nhìn – Sứ mệnh"
        description="Định hướng phát triển và nền tảng giá trị của Nhà trường"
        breadcrumbs={[
          { label: "Trang chủ", href: "/" },
          { label: "Giới thiệu", href: "/gioi-thieu" },
          { label: "Tầm nhìn – Sứ mệnh" },
        ]}
      />

      {/* SỨ MỆNH */}
      <section className="py-16">
        <div className="mx-auto max-w-[1440px] px-4 md:px-6 lg:px-8">
          <div className="rounded-[32px] border border-[#E5E7EB] border-t-[5px] border-t-[#bf1e2e] bg-white p-8 shadow-md md:p-12 lg:p-14">
            <h2 className="border-l-4 border-[#bf1e2e] pl-5 text-[32px] font-black uppercase text-[#283890] md:text-[36px] lg:text-[40px]">
              SỨ MỆNH VÀ NHỮNG GIÁ TRỊ CỐT LÕI
            </h2>

            <p className="mt-6 text-[16px] leading-[1.8] text-[#4B5563] lg:text-[18px]">
              Trường Cán bộ Quản lý Giáo dục TP.Hồ Chí Minh duy trì và nâng cao
              vị trí của mình với tư cách là một trung tâm uy tín hàng đầu cấp
              quốc gia về đào tạo - bồi dưỡng cán bộ quản lý, công chức, viên
              chức Nhà nước ngành giáo dục và các đối tượng khác có nhu cầu với
              chất lượng theo chuẩn mực cao:
            </p>

            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {suMenhItems.map((item, i) => (
                <div
                  key={i}
                  className="group flex h-full items-start gap-4 rounded-2xl border border-[#E5E7EB] bg-[#f8f9fa] px-6 py-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#bf1e2e] hover:bg-white hover:shadow-md"
                >
                  <CheckCircle2 className="mt-1 h-6 w-6 shrink-0 text-[#283890] transition-colors duration-300 group-hover:text-[#bf1e2e]" />
                  <p className="text-[16px] leading-[1.7] text-[#4B5563] group-hover:text-[#283890]">
                    {item}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 rounded-2xl border-l-[6px] border-[#bf1e2e] bg-[#fecc4f]/20 p-8 md:p-10">
              <h3 className="text-[20px] font-black uppercase text-[#283890] lg:text-[24px]">
                Toàn trường là một tập thể:
              </h3>

              <ul className="mt-5 space-y-4 text-[16px] leading-[1.7] text-[#4B5563] lg:text-[18px]">
                <li className="flex items-start gap-3">
                  <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[#bf1e2e]" />
                  <span className="font-bold text-[#283890]">Tham gia vào việc tìm kiếm, ứng dụng và phổ biến kiến thức về quản lý giáo dục.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[#bf1e2e]" />
                  <span className="font-bold text-[#283890]">Khuyến khích hợp tác trong nước và quốc tế.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[#bf1e2e]" />
                  <span className="font-bold text-[#283890]">Thực hiện dân chủ, kỷ cương, tình thương, trách nhiệm và vì lợi ích của học viên.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CHÍNH SÁCH CHẤT LƯỢNG */}
      <section className="pb-16">
        <div className="mx-auto max-w-[1440px] px-4 md:px-6 lg:px-8">
          <div className="rounded-[32px] border border-[#E5E7EB] border-t-[5px] border-t-[#283890] bg-white p-8 shadow-md md:p-12 lg:p-14">
            <h2 className="border-l-4 border-[#bf1e2e] pl-5 text-[32px] font-black uppercase text-[#283890] md:text-[36px] lg:text-[40px]">
              CHÍNH SÁCH CHẤT LƯỢNG
            </h2>

            <p className="mt-6 text-[16px] leading-[1.8] text-[#4B5563] lg:text-[18px]">
              Trường Cán bộ Quản lý Giáo dục TP.Hồ Chí Minh xem việc đảm bảo và
              không ngừng nâng cao chất lượng đào tạo - bồi dưỡng cán bộ quản lý,
              công chức, viên chức nhà nước ngành giáo dục và các đối tượng khác
              có nhu cầu là trách nhiệm cao nhất mà lãnh đạo, giảng viên, cán bộ,
              nhân viên phải thực hiện.
            </p>

            <p className="mt-4 text-[16px] font-bold leading-[1.8] text-[#283890] lg:text-[18px]">
              Lãnh đạo trường và toàn thể giảng viên, cán bộ, nhân viên cam kết
              xây dựng, duy trì và cải tiến liên tục QMS ISO 9001:2000 với những
              điểm chính sau:
            </p>

            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {chinhSachItems.map((item, i) => (
                <div
                  key={i}
                  className="group rounded-2xl border border-[#E5E7EB] p-6 text-[16px] leading-[1.7] text-[#4B5563] transition-all duration-300 hover:-translate-y-1 hover:border-[#bf1e2e] hover:shadow-md lg:text-[17px]"
                >
                  <span className="mr-3 text-[20px] font-black text-[#bf1e2e] transition-colors group-hover:text-[#283890]">
                    {i + 1}.
                  </span>
                  <span className="group-hover:text-[#283890]">{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <div className="rounded-2xl bg-[#fecc4f] px-6 py-6 text-center shadow-sm">
                <p className="text-[18px] font-black uppercase text-[#283890] lg:text-[20px]">
                  Phương châm: Giảng dạy gắn liền với nghiên cứu khoa học và thực
                  tiễn quản lý giáo dục.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MỤC TIÊU */}
      <section className="pb-24">
        <div className="mx-auto max-w-[1440px] px-4 md:px-6 lg:px-8">
          <div className="rounded-[32px] border border-[#E5E7EB] border-t-[5px] border-t-[#fecc4f] bg-white p-8 shadow-md md:p-12 lg:p-14">
            <h2 className="border-l-4 border-[#bf1e2e] pl-5 text-[32px] font-black uppercase text-[#283890] md:text-[36px] lg:text-[40px]">
              MỤC TIÊU CHẤT LƯỢNG ĐÀO TẠO - BỒI DƯỠNG
            </h2>

            <div className="mt-10 space-y-5">
              {mucTieuItems.map((item, i) => (
                <div
                  key={i}
                  className="group flex items-start gap-5 rounded-2xl border border-[#E5E7EB] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#bf1e2e] hover:shadow-md"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#fecc4f]/30 text-[18px] font-black text-[#283890] transition-colors duration-300 group-hover:bg-[#bf1e2e] group-hover:text-white">
                    {i + 1}
                  </div>
                  <p className="mt-1 text-[16px] leading-[1.7] text-[#4B5563] group-hover:text-[#283890] lg:text-[18px]">
                    {item}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <div className="rounded-2xl bg-[#283890] px-6 py-6 text-center shadow-md">
                <p className="text-[18px] font-black uppercase tracking-wider text-[#fecc4f] lg:text-[20px]">
                  Lãnh đạo và toàn thể cán bộ cam kết thực hiện các mục tiêu trên
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}