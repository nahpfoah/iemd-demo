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

export default function NoiTruDetail2Page() {
  return (
    <main className="bg-[#F6F8FC]">
      {/* HERO */}
      <PageHero
        title="KHU NỘI TRÚ"
        breadcrumbs={[
          { label: "Trang chủ", href: "/" },
          { label: "Nội trú", href: "/ho-tro-hoc-vien/noi-tru" },
          { label: "Chi tiết" },
        ]}
      />

      {/* CONTENT */}
      <section className="py-10">
        <div className="mx-auto max-w-5xl px-4">
          <div className="rounded-3xl border border-[#E5EAF3] bg-white p-6 shadow-sm md:p-10">
            {/* TITLE */}
            <h1 className="text-[28px] font-extrabold leading-tight text-[#1E2A5A] md:text-[34px]">
              Khu nội trú Trường Cán bộ quản lý giáo dục Thành phố Hồ Chí Minh
              chào đón các đoàn cán bộ, giảng viên, học viên, sinh viên tham gia
              kiến tập, thực tế tại Thành phố Hồ Chí Minh
            </h1>

            <div className="mt-8 space-y-6">
              {/* IMAGE */}
              <ArticleImage
                src="/images/noi-tru-2.jpg"
                alt="Khu nội trú nhà C"
              />

              {/* CONTENT */}
              <ArticleText>
                <p>
                  Được sự quan tâm của Bộ Giáo dục và Đào tạo, nhiều năm qua,
                  khu Nội trú nhà C của Trường Cán bộ quản lý giáo dục Thành phố
                  Hồ Chí Minh đã được nâng cấp, sửa chữa để đón chào các đoàn
                  cán bộ, giảng viên, học viên, sinh viên từ nhiều vùng miền
                  trên cả nước tham gia kiến tập, thực tế tại Thành phố mang tên
                  Bác.
                </p>

                <p className="mt-4">
                  Trong tháng 7 năm 2018, một trong những tháng cao điểm với
                  nhiều đoàn khách đến làm việc tại Thành phố Hồ Chí Minh, Khu
                  Nội trú nhà C đã hân hạnh chào đón 9 đoàn khách với hơn 1.300
                  lượt khách lưu trú tại trường để thực hiện công tác kiến tập,
                  thực tế. Đây là kết quả thể hiện sự nỗ lực vượt bậc của các
                  cán bộ, viên chức và người lao động Nhà trường trong việc nâng
                  cao chất lượng dịch vụ, quảng bá hình ảnh tới nhiều cán bộ,
                  giảng viên, học viên đang học tập và làm việc trong ngành giáo
                  dục tại 32 tỉnh, thành khu vực phía Nam.
                </p>

                <p className="mt-4">
                  Với mong muốn đáp ứng tối đa nhu cầu của khách lưu trú, trong
                  thời gian tới, Nhà trường đẩy mạnh nâng cao chất lượng dịch vụ
                  theo các tiêu chí: giá cả hợp lý, gọn gàng, sạch sẽ, nhiệt
                  tình, trách nhiệm. Bên cạnh đó, Nhà trường thường xuyên tu bổ,
                  sửa chữa cơ sở vật chất nhằm đảm bảo nhu cầu thiết yếu của
                  khách lưu trú luôn được đáp ứng một cách tốt nhất.
                </p>

                <p className="mt-4">
                  Với những cải tiến tích cực, hy vọng trong thời gian tới, Khu
                  nội trú của Trường Cán bộ quản lý giáo dục Thành phố Hồ Chí
                  Minh sẽ liên tục tiếp đón các đoàn khách tới tham quan và làm
                  việc tại Thành phố Hồ Chí Minh xinh đẹp.
                </p>
              </ArticleText>

              {/* IMAGE BOTTOM */}
              <ArticleImage
                src="/images/noi-tru-4.jpg"
                alt="Hoạt động nội trú"
              />
            </div>

            {/* BACK */}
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
