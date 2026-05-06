import Link from "next/link";
import PageHero from "@/src/components/Pagehero";

function ArticleImage({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="overflow-hidden rounded-2xl bg-[#EEF2FF]">
      <img src={src} alt={alt} className="w-full object-cover" />
    </div>
  );
}

function ArticleText({ children }: { children: React.ReactNode }) {
  return <div className="text-[17px] leading-8 text-[#374151]">{children}</div>;
}

function ContactBox() {
  return (
    <div className="rounded-2xl bg-[#F8FAFC] p-6 text-center">
      <p className="text-[18px] leading-8 text-[#374151]">
        Nếu Quý khách có nhu cầu nhà Khách xin vui lòng liên hệ trực tiếp qua:
      </p>

      <p className="mt-4 text-[20px] font-semibold italic text-[#1E2A5A]">
        Điện thoại: 028.39117347 - 0984.090568
      </p>

      <p className="mt-2 text-[17px] text-[#4B5563]">
        (gặp cô Phan Thị Thu Trang)
      </p>

      <p className="mt-4 text-[20px] font-semibold italic text-[#1E2A5A]">
        Email: ptttrang@iemh.edu.vn
      </p>
    </div>
  );
}

export default function NoiTruDetailPage() {
  return (
    <main className="bg-[#F6F8FC]">
      <PageHero
        title="NHÀ KHÁCH - KHU NỘI TRÚ"
        breadcrumbs={[
          { label: "Trang chủ", href: "/" },
          { label: "Nội trú", href: "/ho-tro-hoc-vien/noi-tru" },
          { label: "Chi tiết" },
        ]}
      />

      <section className="py-10">
        <div className="mx-auto max-w-5xl px-4">
          <div className="rounded-3xl border border-[#E5EAF3] bg-white p-6 shadow-sm md:p-10">
            {/* TITLE */}
            <h1 className="text-[28px] font-extrabold leading-tight text-[#1E2A5A] md:text-[20px]">
              Nhà khách - Khu nội trú Trường Cán bộ quản lý giáo dục Thành Phố
              Hồ Chí Minh
            </h1>

            <div className="mt-8 space-y-6">
              <ArticleImage
                src="/images/noi-tru-1.jpg"
                alt="Nhà khách - Khu nội trú"
              />

              <ArticleText>
                <p>
                  Nhà khách và Khu nội trú Trường Cán bộ quản lý giáo dục Thành
                  phố Hồ Chí Minh tọa lạc tại số 7 Nguyễn Bỉnh Khiêm, phường Bến
                  Nghé, Quận 1, Thành phố Hồ Chí Minh. Với vị trí lý tưởng ở
                  ngay Trung tâm Quận 1, khoảng cách từ đây đến:
                </p>

                <ul className="mt-4 space-y-2">
                  <li>- Thảo Cầm Viên: 100m;</li>
                  <li>- Nhà thờ Đức Bà: 500m;</li>
                  <li>- Dinh Thống Nhất (Dinh Độc Lập): 1km;</li>
                  <li>- Chợ Bến Thành: 1km;</li>
                  <li>- Phố đi bộ Nguyễn Huệ: 1km;</li>
                  <li>- Bến Nhà Rồng: 1,5km,…</li>
                </ul>

                <p className="mt-4">
                  Nằm gần các trường đại học Khoa học Xã hội và Nhân văn Tp.HCM,
                  Khoa Dược (Đại học Y Dược Tp.HCM), Đại học Hutech, Đại học
                  Quốc tế Hồng Bàng, Đại học Kinh tế Tp.HCM, Đại học Sài Gòn (Cơ
                  sở 2), Đại học Luật Tp.HCM,…
                </p>
              </ArticleText>

              <ArticleImage src="/images/noi-tru-2.jpg" alt="Khu nội trú" />

              <ArticleText>
                <p>
                  Quý khách nghỉ tại đây, có thể dễ dàng di chuyển đến các Quận
                  2, 3, 4, 5, 6, 7, 8, 9, 10, Quận Bình Thạnh, Quận Phú Nhuận,
                  Quận Gò Vấp, Quận Tân Bình mà không sợ bị tắc đường. Nhà khách
                  (tiêu chuẩn 2 sao) được trạng bị máy lạnh, giường nệm, có giá
                  phòng từ 350.000 đồng đến 700.000 đồng/1 ngày đêm (tối đa 4
                  người/1 phòng).
                </p>
              </ArticleText>

              <ArticleImage src="/images/noi-tru-3.jpg" alt="Phòng nội trú" />

              <ArticleText>
                <p>
                  Khu nội trú của Trường chủ yếu phục vụ cho các đối tượng là
                  học viên, sinh viên và các cá nhân có nhu cầu với nhiều loại
                  phòng có mức giá khác nhau. Có nhiều loại hình phòng khác nhau
                  có diện tích từ 25m2 đến 45m2, mỗi phòng được trang bị máy
                  lạnh, giường nệm, nhà vệ sinh khép kín, có từ 4 đến 6 giường.
                  Tất cả các dãy phòng đều có wifi miễn phí. Tùy theo tiện ích
                  và nhu cầu của Quý khách mà giá phòng có thể dao động từ
                  100.000 đồng đến 150.000 đồng/1 giường/1 ngày đêm.
                </p>
              </ArticleText>

              <ArticleImage
                src="/images/noi-tru-4.jpg"
                alt="Bãi xe và khuôn viên"
              />

              <ArticleText>
                <p>
                  Nhà khách và khu nội trú của Trường có bãi đậu ô tô và nhà để
                  xe máy thông thoáng rộng rãi. An ninh được bảo vệ tốt 24/24.
                </p>
              </ArticleText>

              <ContactBox />
            </div>

            <div className="mt-10">
              <Link
                href="/ho-tro-hoc-vien/noi-tru"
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
