"use client";

import Link from "next/link";
import Image from "next/image";
import PageHero from "@/src/components/Pagehero";
import { ArrowLeft } from "lucide-react";

function ArticleImage({ src, alt }: { src: string; alt: string }) {
  return (
    <figure className="my-8 overflow-hidden rounded-[20px] border-2 border-[#E5E7EB] bg-white shadow-sm lg:my-10">
      <div className="relative aspect-video w-full">
        {/* Nếu ảnh bị cắt, bạn có thể cân nhắc đổi 'object-cover' thành 'object-contain' */}
        <Image src={src} alt={alt} fill className="object-cover" />
      </div>
    </figure>
  );
}

function ArticleText({ children }: { children: React.ReactNode }) {
  return (
    <div className="text-[16px] leading-[1.8] text-[#374151] lg:text-[18px] [&>p]:mb-4">
      {children}
    </div>
  );
}

export default function NoiTruDetail2Page() {
  return (
    <main className="bg-[#f8f9fa]">
      <PageHero
        title="KHU NỘI TRÚ"
        description="Thông tin các hoạt động lưu trú, kiến tập và thực tế tại Khu nội trú của Nhà trường."
        breadcrumbs={[
          { label: "Trang chủ", href: "/" },
          { label: "Nội trú", href: "/ho-tro-hoc-vien/noi-tru" },
          { label: "Chi tiết" },
        ]}
      />

      <section className="py-12 lg:py-16">
        {/* Layout max-w-[1024px] để đoạn văn không bị kéo quá dài, giúp mắt đọc không bị mỏi */}
        <div className="mx-auto max-w-[1024px] px-4 md:px-6 lg:px-8">
          <article className="rounded-[32px] border-2 border-[#E5E7EB] border-t-[6px] border-t-[#283890] bg-white p-6 shadow-sm md:p-10 lg:p-12 xl:p-14">
            
            {/* BREADCRUMB BÀI VIẾT TẠI CHỖ */}
            <div className="mb-6 flex items-center gap-3">
              <span className="inline-block rounded-md bg-[#bf1e2e] px-3 py-1.5 text-[12px] font-black uppercase tracking-wider text-white shadow-sm">
                Hoạt động nội trú
              </span>
            </div>

            {/* TITLE ĐỒNG BỘ */}
            <div className="border-b border-[#E5E7EB] pb-6">
              <h1 className="text-[26px] font-bold leading-[1.4] text-[#111827] md:text-[28px] lg:text-[32px]">
                Khu nội trú Trường Cán bộ quản lý giáo dục Thành phố Hồ Chí Minh
                chào đón các đoàn cán bộ, giảng viên, học viên, sinh viên tham gia
                kiến tập, thực tế tại Thành phố Hồ Chí Minh
              </h1>
            </div>

            <div className="mt-8 space-y-6">
              <ArticleImage
                src="/images/tin tuc 7/anh_2.jpg" 
                alt="Khu nội trú nhà C"
              />

              <ArticleText>
                <p>
                  Được sự quan tâm của Bộ Giáo dục và Đào tạo, nhiều năm qua,
                  khu Nội trú nhà C của Trường Cán bộ quản lý giáo dục Thành phố
                  Hồ Chí Minh đã được nâng cấp, sửa chữa để đón chào các đoàn
                  cán bộ, giảng viên, học viên, sinh viên từ nhiều vùng miền
                  trên cả nước tham gia kiến tập, thực tế tại Thành phố mang tên
                  Bác.
                </p>

                <p>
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

                <p>
                  Với mong muốn đáp ứng tối đa nhu cầu của khách lưu trú, trong
                  thời gian tới, Nhà trường đẩy mạnh nâng cao chất lượng dịch vụ
                  theo các tiêu chí: giá cả hợp lý, gọn gàng, sạch sẽ, nhiệt
                  tình, trách nhiệm. Bên cạnh đó, Nhà trường thường xuyên tu bổ,
                  sửa chữa cơ sở vật chất nhằm đảm bảo nhu cầu thiết yếu của
                  khách lưu trú luôn được đáp ứng một cách tốt nhất.
                </p>

                <p>
                  Với những cải tiến tích cực, hy vọng trong thời gian tới, Khu
                  nội trú của Trường Cán bộ quản lý giáo dục Thành phố Hồ Chí
                  Minh sẽ liên tục tiếp đón các đoàn khách tới tham quan và làm
                  việc tại Thành phố Hồ Chí Minh xinh đẹp.
                </p>
              </ArticleText>

              <ArticleImage
                src="/images/tin tuc 7/anh_4.jpg" 
                alt="Hoạt động nội trú"
              />
            </div>

            {/* NÚT QUAY LẠI ĐỒNG BỘ */}
            <div className="mt-16 border-t border-[#E5E7EB] pt-8">
              <Link
                href="/ho-tro-hoc-vien/noi-tru"
                className="group inline-flex items-center gap-2 rounded-xl bg-[#f8f9fa] px-6 py-3 text-[16px] font-bold text-[#4B5563] transition hover:bg-[#bf1e2e] hover:text-white"
              >
                <ArrowLeft className="h-5 w-5 transition-transform group-hover:-translate-x-1" />
                Quay lại danh sách
              </Link>
            </div>

          </article>
        </div>
      </section>
    </main>
  );
}