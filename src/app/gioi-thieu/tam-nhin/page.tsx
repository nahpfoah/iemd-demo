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
    <main className="bg-[#F8FAFC]">
      <PageHero
        title="Tầm nhìn – Sứ mệnh – Giá trị cốt lõi"
        description="Định hướng phát triển và nền tảng giá trị của Nhà trường"
        breadcrumbs={[
          { label: "Trang chủ", href: "/" },
          { label: "Giới thiệu", href: "/gioi-thieu" },
          { label: "Tầm nhìn – Sứ mệnh" },
        ]}
      />

      {/* SỨ MỆNH */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="rounded-3xl border border-[#E5E7EB] bg-white p-8 shadow-sm md:p-10">
            <h2 className="text-[26px] font-extrabold text-[#1E3A8A]">
              SỨ MỆNH VÀ NHỮNG GIÁ TRỊ CỐT LÕI
            </h2>

            <p className="mt-4 leading-8 text-[#4B5563]">
              Trường Cán bộ Quản lý Giáo dục TP.Hồ Chí Minh duy trì và nâng cao
              vị trí của mình với tư cách là một trung tâm uy tín hàng đầu cấp
              quốc gia về đào tạo - bồi dưỡng cán bộ quản lý, công chức, viên
              chức Nhà nước ngành giáo dục và các đối tượng khác có nhu cầu với
              chất lượng theo chuẩn mực cao:
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {suMenhItems.map((item, i) => (
                <div
                  key={i}
                  className="flex h-full items-start gap-3 rounded-xl border border-[#EEF2F7] bg-[#F9FAFB] px-5 py-4"
                >
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#1E3A8A]" />
                  <p className="text-[14px] leading-7 text-[#4B5563]">{item}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-2xl bg-[#EEF2FF] p-6">
              <h3 className="font-bold text-[#1E3A8A]">
                Toàn trường là một tập thể:
              </h3>

              <ul className="mt-4 space-y-2 text-[14px] text-[#4B5563]">
                <li>
                  • Tham gia vào việc tìm kiếm, ứng dụng và phổ biến kiến thức về
                  quản lý giáo dục
                </li>
                <li>• Khuyến khích hợp tác trong nước và quốc tế</li>
                <li>
                  • Thực hiện dân chủ, kỷ cương, tình thương, trách nhiệm và vì
                  lợi ích của học viên
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CHÍNH SÁCH CHẤT LƯỢNG */}
      <section className="pb-12">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="rounded-3xl border border-[#E5E7EB] bg-white p-8 shadow-sm md:p-10">
            <h2 className="text-[26px] font-extrabold text-[#1E3A8A]">
              CHÍNH SÁCH CHẤT LƯỢNG
            </h2>

            <p className="mt-4 leading-8 text-[#4B5563]">
              Trường Cán bộ Quản lý Giáo dục TP.Hồ Chí Minh xem việc đảm bảo và
              không ngừng nâng cao chất lượng đào tạo - bồi dưỡng cán bộ quản lý,
              công chức, viên chức nhà nước ngành giáo dục và các đối tượng khác
              có nhu cầu là trách nhiệm cao nhất mà lãnh đạo, giảng viên, cán bộ,
              nhân viên phải thực hiện.
            </p>

            <p className="mt-4 leading-8 text-[#4B5563]">
              Lãnh đạo trường và toàn thể giảng viên, cán bộ, nhân viên cam kết
              xây dựng, duy trì và cải tiến liên tục QMS ISO 9001:2000 với những
              điểm chính sau:
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {chinhSachItems.map((item, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-[#EEF2F7] p-4 text-[14px] text-[#4B5563]"
                >
                  <span className="mr-2 font-bold text-[#1E3A8A]">{i + 1}.</span>
                  {item}
                </div>
              ))}
            </div>

            <div className="mt-8 space-y-4">
              <div className="rounded-2xl border border-[#FDE68A] bg-[#FEF9C3] px-6 py-4 text-center">
                <p className="text-[15px] font-semibold text-[#92400E]">
                  Phương châm: Giảng dạy gắn liền với nghiên cứu khoa học và thực
                  tiễn quản lý giáo dục.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MỤC TIÊU */}
      <section className="pb-14">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="rounded-3xl border border-[#E5E7EB] bg-white p-8 shadow-sm md:p-10">
            <h2 className="text-[26px] font-extrabold text-[#1E3A8A]">
              MỤC TIÊU CHẤT LƯỢNG ĐÀO TẠO - BỒI DƯỠNG
            </h2>

            <div className="mt-6 space-y-4">
              {mucTieuItems.map((item, i) => (
                <div
                  key={i}
                  className="flex items-start gap-4 rounded-xl border border-[#EEF2F7] p-4"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1E3A8A] text-sm font-bold text-white">
                    {i + 1}
                  </div>
                  <p className="text-[14px] leading-7 text-[#4B5563]">{item}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 space-y-4">
              <div className="rounded-2xl border border-[#FDE68A] bg-[#FEF9C3] px-6 py-4 text-center">
                <p className="text-[15px] font-semibold text-[#92400E]">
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