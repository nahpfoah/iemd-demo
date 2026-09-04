import Link from "next/link";
import PageHero from "@/src/components/Pagehero";

function ArticleImage({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
  return (
    <div className="overflow-hidden rounded-2xl bg-[#EEF2FF]">
      <img src={src} alt={alt} className="w-full object-cover" />
    </div>
  );
}

function ArticleText({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="text-[17px] leading-8 text-[#374151]">
      {children}
    </div>
  );
}

export default function ChamSocSucKhoePage() {
  return (
    <main className="bg-[#F6F8FC]">
      <PageHero
        title="CƠ SỞ VẬT CHẤT"
        description="" 
        breadcrumbs={[
          { label: "Trang chủ", href: "/" },
          { label: "Hỗ trợ học viên", href: "/ho-tro-hoc-vien" },
          { label: "Cơ sở vật chất", href: "/ho-tro-hoc-vien/co-so-vat-chat" },
          { label: "Chi tiết" },
        ]}
      />

      <section className="py-10">
        <div className="mx-auto max-w-5xl px-4">
          <div className="rounded-3xl border border-[#E5EAF3] bg-white p-6 shadow-sm md:p-10">
            
            {/* TITLE */}
            <h1 className="text-[28px] font-extrabold leading-tight text-[#1E2A5A] md:text-[34px]">
              Chăm sóc sức khỏe định kỳ cho công chức, viên chức và người lao động Trường Cán bộ quản lý giáo dục Thành phố Hồ Chí Minh
            </h1>

            <div className="mt-8 space-y-6">
              
              {/* IMAGE */}
              <ArticleImage
                src="/images/co-so-vat-chat-2.jpg"
                alt="Chăm sóc sức khỏe định kỳ"
              />

              {/* CONTENT */}
              <ArticleText>
                <p>
                  Thực hiện chương trình công tác năm học 2017-2018, trong tháng
                  5 và tháng 6 năm 2018, Trường Cán bộ quản lý giáo dục Thành
                  phố Hồ Chí Minh tổ chức khám sức khỏe định kỳ cho toàn thể
                  công chức, viên chức và người lao động (CC,VC&NLĐ).
                </p>

                <p className="mt-5">
                  Để thực hiện tốt công tác chăm sóc sức khỏe, lãnh đạo Trường
                  đã chọn phòng khám uy tín, chất lượng tại trung tâm Quận 1,
                  thuận tiện cho việc đi lại. Các gói khám sức khỏe được lựa
                  chọn phù hợp, đáp ứng nhu cầu của từng cá nhân, bao gồm khám
                  sức khỏe tổng quát cơ bản và một số mục khám chuyên sâu như:
                  tầm soát ung thư, sức khỏe tim mạch…
                </p>

                <p className="mt-5">
                  Ngoài ra, phòng khám còn tư vấn thêm một số mục khám tùy theo
                  sức khỏe của mỗi người nhằm phòng ngừa bệnh tật một cách hiệu
                  quả nhất. Chính từ lợi ích thiết thực của việc khám sức khỏe
                  định kỳ, hầu hết CC,VC&NLĐ nhà trường đều tham gia với 79
                  người, trong đó có 45 nam và 34 nữ.
                </p>

                <p className="mt-5">
                  Kết quả khám sức khỏe là căn cứ để CC,VC&NLĐ tự kiểm soát và
                  ngăn ngừa bệnh tật, hướng tới một cuộc sống khỏe mạnh và an
                  toàn.
                </p>

                <p className="mt-5">
                  Kết thúc đợt khám sức khỏe định kỳ năm học 2017-2018, hầu hết
                  CC,VC&NLĐ đều cảm thấy hài lòng và mong muốn trong những năm
                  học tới sẽ tiếp tục nhận được nhiều hơn nữa sự quan tâm của
                  lãnh đạo Trường trong việc chăm lo đời sống, sức khỏe của
                  CC,VC&NLĐ.
                </p>
              </ArticleText>

              {/* AUTHOR */}
              <div className="rounded-2xl bg-[#EEF4FF] px-5 py-4 text-right text-[15px] italic text-[#4B5563]">
                Tin và hình: ThS. Trần Minh Châu - Phó trưởng phòng Quản trị -
                Thiết bị
              </div>
            </div>

            {/* BACK */}
            <div className="mt-10">
              <Link
                href="/ho-tro-hoc-vien/co-so-vat-chat"
                className="inline-flex items-center gap-2 text-[16px] font-semibold text-[#2563EB] transition hover:gap-3"
              >
                ← Quay lại danh sách
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}