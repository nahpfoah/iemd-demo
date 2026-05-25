"use client";

import Link from "next/link";
import Image from "next/image";
import PageHero from "@/src/components/Pagehero";
import { ChevronRight } from "lucide-react";

const posts = [
  {
    slug: "gioi-thieu-ky-tuc-xa",
    title:
      "Nhà khách - Khu nội trú Trường Cán bộ quản lý giáo dục TP.HCM",
    desc: "Nhà khách và Khu nội trú Trường Cán bộ quản lý giáo dục Thành phố Hồ Chí Minh tọa lạc tại số 7 Nguyễn Bỉnh Khiêm, phường Bến Nghé, Quận 1, Thành phố Hồ Chí Minh.",
    img: "/images/tin tuc 7/anh_1.png", // Dùng lại ảnh tạm để test, bạn tự thay đường dẫn gốc nhé
  },
  {
    slug: "gioi-thieu-khu-noi-tru",
    title:
      "Khu nội trú Trường Cán bộ quản lý giáo dục TP.HCM chào đón học viên",
    desc: "Được sự quan tâm của Bộ Giáo dục và Đào tạo, nhiều năm qua, khu Nội trú nhà C của trường đã được nâng cấp, sửa chữa để đón chào các đoàn cán bộ, giảng viên, học viên, sinh viên từ nhiều vùng miền trên cả nước tham gia kiến tập, thực tế tại Thành phố mang tên Bác.",
    img: "/images/tin tuc 7/anh_2.png",
  },
  {
    slug: "noi-quy-ky-tuc-xa",
    title: "Nội quy ký túc xá (Nội trú)",
    desc: "Đến với ký túc xá và nhà khách Trường Cán bộ quản lý giáo dục TP.HCM, quý khách (học viên, sinh viên nội trú và khách thuê phòng) vui lòng thực hiện một số quy định sau:",
    img: "/images/tin tuc 7/anh_3.png",
  },
];

function FacilityListItem({
  slug,
  title,
  desc,
  img,
}: {
  slug: string;
  title: string;
  desc: string;
  img: string;
}) {
  return (
    <div className="group flex flex-col gap-6 rounded-[24px] border-2 border-[#E5E7EB] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#bf1e2e] hover:shadow-lg md:flex-row md:items-center lg:gap-8 lg:p-8">
      {/* KHOẢNG ẢNH */}
      <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden rounded-xl bg-[#f4f5f7] md:w-[280px] lg:w-[360px]">
        <Image
          src={img}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* NỘI DUNG */}
      <div className="flex min-w-0 flex-1 flex-col justify-center">
        <h3 className="line-clamp-2 text-[20px] font-black uppercase leading-[1.4] tracking-tight text-[#283890] transition-colors duration-300 group-hover:text-[#bf1e2e] lg:text-[24px]">
          {title}
        </h3>

        <p className="mt-4 line-clamp-3 text-[16px] leading-[1.7] text-[#4B5563] lg:text-[17px]">
          {desc}
        </p>

        {/* NÚT BẤM ĐỒNG BỘ */}
        <div className="mt-8 flex justify-start md:justify-end">
          <Link
            href={`/ho-tro-hoc-vien/noi-tru/${slug}`}
            className="inline-flex items-center gap-2 rounded-xl bg-[#bf1e2e] px-6 py-3 text-[15px] font-bold text-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-[#9e1826] hover:shadow-md"
          >
            Xem chi tiết
            <ChevronRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function NoiTruListPage() {
  return (
    <main className="bg-[#f8f9fa]">
      <PageHero
        title="THÔNG TIN KÝ TÚC XÁ"
        description="Thông tin chi tiết về khu nội trú, nhà khách và các quy định lưu trú dành cho học viên khi tham gia học tập tại Trường."
        breadcrumbs={[
          { label: "Trang chủ", href: "/" },
          { label: "Hỗ trợ học viên", href: "/ho-tro-hoc-vien" },
          { label: "Nội trú" },
        ]}
      />

      {/* DANH SÁCH BÀI VIẾT (CARDS) */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 md:px-6 lg:px-8">
          
          {/* Tiêu đề Section */}
          <div className="mb-10 border-l-4 border-[#bf1e2e] pl-5">
            <h2 className="text-[32px] font-black uppercase tracking-tight text-[#283890] md:text-[36px] lg:text-[40px]">
              THÔNG TIN & HÌNH ẢNH NỘI TRÚ
            </h2>
            <div className="mt-3 flex items-center gap-3">
              <div className="h-1.5 w-12 rounded-full bg-[#bf1e2e]" />
              <div className="h-1.5 w-4 rounded-full bg-[#fecc4f]" />
            </div>
          </div>

          {/* Dàn Loop Card */}
          <div className="space-y-6 lg:space-y-8">
            {posts.map((item) => (
              <FacilityListItem
                key={item.slug}
                slug={item.slug}
                title={item.title}
                desc={item.desc}
                img={item.img}
              />
            ))}
          </div>

          {/* PHÂN TRANG (PAGINATION) */}
          <div className="mt-16 flex flex-col items-center justify-center gap-4 sm:flex-row sm:justify-between border-t-2 border-[#E5E7EB] pt-8">
            <span className="text-[15px] font-medium text-[#6B7280]">
              Hiển thị 1 - 3 của 3 kết quả
            </span>

            <div className="flex items-center gap-2">
              <span className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-xl bg-[#283890] text-[16px] font-bold text-white shadow-md transition-transform hover:-translate-y-1">
                1
              </span>
              {/* Vùng chừa sẵn cho Trang 2, 3 nếu có thêm dữ liệu sau này */}
            </div>
          </div>

        </div>
      </section>
    </main>
  );
}