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

export default function CoSoVatChatDetailPage() {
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
            <h1 className="text-[28px] font-extrabold leading-tight text-[#1E2A5A] md:text-[20px]">
              Phòng Quản trị - Thiết bị tổ chức tọa đàm: “Công tác quản lý nội
              trú, cơ sở vật chất và y tế của Trường Cán bộ quản lý giáo dục TP.
              Hồ Chí Minh trong bối cảnh mới”
            </h1>

            <div className="mt-8 space-y-6">
              <ArticleImage
                src="/images/co-so-vat-chat-1.jpg"
                alt="Tọa đàm công tác quản lý nội trú, cơ sở vật chất và y tế"
              />

              <ArticleText>
                <p>
                  Thực hiện chương trình công tác năm học 2018-2019 của Trường
                  Cán bộ quản lý giáo dục Thành phố Hồ Chí Minh, chiều ngày
                  19/12/2018, tại phòng hội thảo B, Phòng Quản trị - Thiết bị tổ
                  chức tọa đàm: “Công tác quản lý nội trú, cơ sở vật chất và y tế
                  của Trường Cán bộ quản lý giáo dục Thành phố Hồ Chí Minh trong
                  bối cảnh mới”.
                </p>

                <p className="mt-4">
                  Tham dự tọa đàm, về phía đại biểu có sự hiện diện của ông Trần
                  Quang Thành, Giám đốc Trung tâm bán lẻ Duy Tân, ngân hàng
                  thương mại cổ phần Phương Đông; bà Nguyễn Hương Trà My, Giám
                  đốc kinh doanh Bảo hiểm Generali; ông Trịnh Viết Toàn, trưởng
                  phòng Hành chính – Tổ chức Viện Nghiên cứu giáo dục và Giao lưu
                  quốc tế - Đại học Huế; bà Nguyễn Thị Xuân Hương, đại diện Trung
                  tâm Hợp tác đào tạo Quốc tế - Hội Khuyến học Việt Nam; bà
                  Nguyễn Thị Xuân Thủy, Phó Giám đốc trung tâm đào tạo Viện Phát
                  triển nguồn lực - Đại học Trà Vinh; bà Nguyễn Công Diệu Thảo,
                  phụ trách văn phòng Công ty TNHH Hợp tác quốc tế và đào tạo
                  Eduline.
                </p>

                <p className="mt-4">
                  Về phía Trường Cán bộ quản lý giáo dục Thành phố Hồ Chí Minh
                  có sự tham gia của PGS.TS. Hà Thanh Việt, Hiệu trưởng nhà
                  trường; ThS. Trần Thị Hải Yến, Phó Hiệu trưởng; TS. Phan Minh
                  Phụng, Phó Hiệu trưởng; ThS. Lê Thị Thanh Tâm, Phó Hiệu trưởng;
                  cùng đông đảo viên chức, người lao động và khách mời.
                </p>

                <p className="mt-4">
                  Mở đầu chương trình tọa đàm là báo cáo tổng kết năm 2018 và
                  phương hướng thực hiện trong năm 2019 về công tác quản lý nội
                  trú và sử dụng cơ sở vật chất của Phòng Quản trị - Thiết bị.
                  Với nhân sự chỉ có 07 người, trong đó có 03 người là hợp đồng
                  khoán việc, Phòng Quản trị - Thiết bị đảm nhận nhiều mảng công
                  việc, trong đó có hai nhiệm vụ lớn là quản lý nội trú và quản
                  lý sử dụng cơ sở vật chất.
                </p>

                <p className="mt-4">
                  Về công tác quản lý nội trú, tính đến hết tháng 11/2018, khu
                  nội trú có 94 sinh viên ở cố định; 10.618 lượt khách trong 11
                  tháng đầu năm; học viên của trường lưu trú là 1.185 lượt. Về
                  công tác sử dụng cơ sở vật chất, đối tác sử dụng cơ sở vật
                  chất của Trường từ 03 tháng trở lên là 08 đơn vị; đối tác sử
                  dụng cơ sở vật chất của Trường theo ngày là 141,5 số lượt sử
                  dụng.
                </p>

                <p className="mt-4">
                  Dựa trên những số liệu thực tế, Phòng Quản trị - Thiết bị đã
                  tổng hợp, phân tích và đánh giá các kết quả đạt được, những
                  tồn tại và hạn chế cần khắc phục, từ đó đưa ra phương hướng
                  thực hiện trong năm 2019 trong công tác quản lý nội trú và sử
                  dụng cơ sở vật chất.
                </p>

                <p className="mt-4">
                  Một trong những lĩnh vực quan trọng mà Phòng Quản trị - Thiết
                  bị phụ trách là công tác y tế, chăm sóc sức khỏe cho công
                  chức, viên chức và người lao động trong toàn Trường. Để hiểu
                  rõ hơn về tầm quan trọng của công tác khám sức khỏe định kỳ,
                  đồng thời tìm hiểu một số biện pháp để phòng ngừa và phát hiện
                  sớm bệnh thường gặp và bệnh hiểm nghèo, Phòng Quản trị - Thiết
                  bị đã mời chuyên gia y tế, thạc sỹ, bác sỹ Đào Phú Phúc, giảng
                  viên Trường Đại học Y Dược, gặp gỡ và giao lưu với cán bộ,
                  giảng viên nhà trường.
                </p>

                <p className="mt-4">
                  Bác sỹ Đào Đức Phúc đã có những chia sẻ bổ ích về các bệnh
                  hiểm nghèo thường gặp, nguyên nhân gây bệnh cũng như cách
                  phòng, chống để giảm thiểu nguy cơ mắc bệnh. Buổi giao lưu
                  diễn ra vô cùng sôi nổi với nhiều ý kiến, thắc mắc của các
                  thầy, cô giáo đã được bác sỹ giải đáp tận tình, cụ thể với
                  những ví dụ sinh động, trực quan khiến người nghe vô cùng
                  thích thú.
                </p>

                <p className="mt-4">
                  Buổi tọa đàm đã khép lại trong không khí ấm áp, tươi vui hứa
                  hẹn một năm nhiều thành công của Phòng Quản trị - Thiết bị về
                  công tác quản lý nội trú và sử dụng cơ sở vật chất trong năm
                  2019.
                </p>
              </ArticleText>

              <div className="rounded-2xl bg-[#F8FAFC] p-5 md:p-6">
                <h2 className="text-[22px] font-bold text-[#1E2A5A]">
                  Một số hình ảnh trong buổi tọa đàm
                </h2>

                <div className="mt-5 space-y-5">
                  <ArticleImage
                    src="/images/co-so-vat-chat-1.jpg"
                    alt="Hình ảnh buổi tọa đàm 1"
                  />
                  <ArticleImage
                    src="/images/co-so-vat-chat-1b.jpg"
                    alt="Hình ảnh buổi tọa đàm 2"
                  />
                  <ArticleImage
                    src="/images/co-so-vat-chat-1c.jpg"
                    alt="Hình ảnh buổi tọa đàm 3"
                  />
                </div>
              </div>

              <div className="rounded-2xl bg-[#EEF4FF] px-5 py-4 text-right text-[15px] italic text-[#4B5563]">
                Tin và ảnh: ThS. Nguyễn Minh Châu, P. TP Phòng Quản trị - Thiết
                bị
              </div>
            </div>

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