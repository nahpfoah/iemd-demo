"use client";

import Link from "next/link";
import Image from "next/image";
import PageHero from "@/src/components/Pagehero";
import { ArrowLeft, PhoneCall, Mail } from "lucide-react";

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
    <div className="text-[16px] leading-[1.8] text-[#374151] lg:text-[18px] [&>ul]:ml-4 [&>ul]:mt-4 [&>ul]:space-y-3 [&>ul>li]:relative [&>ul>li]:pl-4 [&>ul>li]:before:absolute [&>ul>li]:before:left-0 [&>ul>li]:before:top-2.5 [&>ul>li]:before:h-1.5 [&>ul>li]:before:w-1.5 [&>ul>li]:before:rounded-full [&>ul>li]:before:bg-[#bf1e2e]">
      {children}
    </div>
  );
}

function ContactBox() {
  return (
    <div className="mt-12 rounded-[24px] border-2 border-[#E5E7EB] border-t-[6px] border-t-[#bf1e2e] bg-[#f8f9fa] p-8 shadow-md md:p-10">
      <h3 className="mb-4 text-[22px] font-black uppercase text-[#283890] lg:text-[24px]">
        Thông tin liên hệ đặt phòng
      </h3>
      
      <p className="text-[16px] leading-[1.8] text-[#4B5563] lg:text-[18px]">
        Nếu Quý khách có nhu cầu lưu trú tại nhà Khách hoặc Ký túc xá, xin vui lòng liên hệ trực tiếp qua:
      </p>

      <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-center lg:gap-10">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#fecc4f]/30 text-[#bf1e2e]">
            <PhoneCall className="h-6 w-6" />
          </div>
          <div>
            <p className="text-[14px] font-bold uppercase tracking-wider text-[#6B7280]">
              Điện thoại (Gặp cô Thu Trang)
            </p>
            <div className="mt-1 flex flex-col text-[20px] font-black text-[#bf1e2e] lg:text-[22px]">
              <span>028.3911 7347</span>
              <span>0984 090 568</span>
            </div>
          </div>
        </div>

        <div className="hidden h-16 w-[2px] bg-[#E5E7EB] md:block" />

        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#fecc4f]/30 text-[#283890]">
            <Mail className="h-6 w-6" />
          </div>
          <div>
            <p className="text-[14px] font-bold uppercase tracking-wider text-[#6B7280]">
              Email hỗ trợ
            </p>
            <a href="mailto:ptttrang@iemh.edu.vn" className="mt-1 block text-[18px] font-bold text-[#283890] hover:text-[#bf1e2e] lg:text-[20px]">
              ptttrang@iemh.edu.vn
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function NoiTruDetailPage() {
  return (
    <main className="bg-[#f8f9fa]">
      <PageHero
        title="NHÀ KHÁCH - KHU NỘI TRÚ"
        description="Chi tiết thông tin, hình ảnh về khu nhà khách, ký túc xá và các dịch vụ lưu trú tại Trường."
        breadcrumbs={[
          { label: "Trang chủ", href: "/" },
          { label: "Nội trú", href: "/ho-tro-hoc-vien/noi-tru" },
          { label: "Chi tiết" },
        ]}
      />

      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-[1024px] px-4 md:px-6 lg:px-8">
          <article className="rounded-[32px] border-2 border-[#E5E7EB] border-t-[6px] border-t-[#283890] bg-white p-6 shadow-sm md:p-10 lg:p-12 xl:p-14">
            
            {/* BREADCRUMB BÀI VIẾT TẠI CHỖ */}
            <div className="mb-6 flex items-center gap-3">
              <span className="inline-block rounded-md bg-[#bf1e2e] px-3 py-1.5 text-[12px] font-black uppercase tracking-wider text-white shadow-sm">
                Cơ sở vật chất
              </span>
            </div>

            {/* TITLE - HẠ SIZE NHƯNG GIỮ MÀU XANH NAVY ĐỒNG BỘ */}
            <div className="border-b border-[#E5E7EB] pb-6">
              <h1 className="text-[26px] font-bold leading-[1.4] text-[#283890] md:text-[28px] lg:text-[32px]">
                Nhà khách - Khu nội trú Trường Cán bộ quản lý giáo dục Thành Phố
                Hồ Chí Minh
              </h1>
            </div>

            <div className="mt-8 space-y-6">
              <ArticleImage
                src="/images/tin tuc 7/anh_1.png"
                alt="Nhà khách - Khu nội trú"
              />

              <ArticleText>
                <p>
                  Nhà khách và Khu nội trú Trường Cán bộ quản lý giáo dục Thành
                  phố Hồ Chí Minh tọa lạc tại số <strong>7 Nguyễn Bỉnh Khiêm, phường Bến
                  Nghé, Quận 1, Thành phố Hồ Chí Minh</strong>. Với vị trí lý tưởng ở
                  ngay Trung tâm Quận 1, khoảng cách từ đây đến:
                </p>

                <ul>
                  <li>Thảo Cầm Viên: 100m</li>
                  <li>Nhà thờ Đức Bà: 500m</li>
                  <li>Dinh Thống Nhất (Dinh Độc Lập): 1km</li>
                  <li>Chợ Bến Thành: 1km</li>
                  <li>Phố đi bộ Nguyễn Huệ: 1km</li>
                  <li>Bến Nhà Rồng: 1,5km…</li>
                </ul>

                <p className="mt-4">
                  Nằm gần các trường đại học Khoa học Xã hội và Nhân văn Tp.HCM,
                  Khoa Dược (Đại học Y Dược Tp.HCM), Đại học Hutech, Đại học
                  Quốc tế Hồng Bàng, Đại học Kinh tế Tp.HCM, Đại học Sài Gòn (Cơ
                  sở 2), Đại học Luật Tp.HCM,…
                </p>
              </ArticleText>

              <ArticleImage src="/images/tin tuc 7/anh_2.png" alt="Khu nội trú" />

              <ArticleText>
                <p>
                  Quý khách nghỉ tại đây, có thể dễ dàng di chuyển đến các Quận
                  2, 3, 4, 5, 6, 7, 8, 9, 10, Quận Bình Thạnh, Quận Phú Nhuận,
                  Quận Gò Vấp, Quận Tân Bình mà không sợ bị tắc đường. Nhà khách
                  (tiêu chuẩn 2 sao) được trạng bị máy lạnh, giường nệm, có giá
                  phòng từ <strong>350.000 đồng</strong> đến <strong>700.000 đồng/1 ngày đêm</strong> (tối đa 4
                  người/1 phòng).
                </p>
              </ArticleText>

              <ArticleImage src="/images/tin tuc 7/anh_3.png" alt="Phòng nội trú" />

              <ArticleText>
                <p>
                  Khu nội trú của Trường chủ yếu phục vụ cho các đối tượng là
                  học viên, sinh viên và các cá nhân có nhu cầu với nhiều loại
                  phòng có mức giá khác nhau. Có nhiều loại hình phòng khác nhau
                  có diện tích từ 25m2 đến 45m2, mỗi phòng được trang bị máy
                  lạnh, giường nệm, nhà vệ sinh khép kín, có từ 4 đến 6 giường.
                  Tất cả các dãy phòng đều có wifi miễn phí.
                </p>
                <p className="mt-4">
                  Tùy theo tiện ích
                  và nhu cầu của Quý khách mà giá phòng có thể dao động từ
                  <strong> 100.000 đồng </strong> đến <strong> 150.000 đồng/1 giường/1 ngày đêm</strong>.
                </p>
              </ArticleText>

              <ArticleImage
                src="/images/tin tuc 7/anh_4.png"
                alt="Bãi xe và khuôn viên"
              />

              <ArticleText>
                <p>
                  Nhà khách và khu nội trú của Trường có bãi đậu ô tô và nhà để
                  xe máy thông thoáng rộng rãi. An ninh được bảo vệ tốt 24/24.
                </p>
              </ArticleText>

              {/* HỘP THÔNG TIN LIÊN HỆ */}
              <ContactBox />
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