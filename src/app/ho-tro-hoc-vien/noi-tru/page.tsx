"use client";

import Link from "next/link";
import Image from "next/image";
import { ChevronRight, Home } from "lucide-react";

const posts = [
  {
    slug: "gioi-thieu-ky-tuc-xa",
    title: "Nhà khách - Khu nội trú Trường Cán bộ quản lý giáo dục TP.HCM",
    desc: "Nhà khách và Khu nội trú Trường Cán bộ quản lý giáo dục Thành phố Hồ Chí Minh tọa lạc tại số 7 Nguyễn Bỉnh Khiêm, phường Bến Nghé, Quận 1, Thành phố Hồ Chí Minh.",
    img: "/images/tin tuc 7/anh_1.png", 
  },
  {
    slug: "gioi-thieu-khu-noi-tru",
    title: "Khu nội trú Trường Cán bộ quản lý giáo dục TP.HCM chào đón học viên",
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
    <div className="group flex flex-col gap-6 border-b border-gray-200 py-6 last:border-0 hover:bg-gray-50/50 sm:flex-row sm:items-start lg:gap-10 lg:py-8">
      
      {/* HÌNH THU NHỎ (THUMBNAIL) - Đã tăng kích thước để cân đối với khung 1440px */}
      <Link 
        href={`/ho-tro-hoc-vien/noi-tru/${slug}`}
        className="relative aspect-[16/9] w-full shrink-0 overflow-hidden bg-gray-100 sm:w-[280px] lg:w-[380px] xl:w-[420px]"
      >
        <Image
          src={img}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </Link>

      {/* NỘI DUNG - Giới hạn độ rộng pr-12 trên màn hình to để dễ đọc */}
      <div className="flex flex-1 flex-col xl:pr-16">
        <Link href={`/ho-tro-hoc-vien/noi-tru/${slug}`}>
          <h3 className="text-[18px] font-bold leading-[1.4] text-[#283890] transition-colors duration-300 group-hover:text-[#bf1e2e] md:text-[20px] lg:text-[22px] xl:text-[24px]">
            {title}
          </h3>
        </Link>
        
        <p className="mt-3 line-clamp-3 text-[15px] leading-relaxed text-[#4B5563] lg:text-[16px] xl:text-[17px]">
          {desc}
        </p>

        <div className="mt-4 mt-auto pt-2">
          <Link
            href={`/ho-tro-hoc-vien/noi-tru/${slug}`}
            className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#bf1e2e] transition-colors hover:text-[#9e1826] md:text-[15px]"
          >
            Xem chi tiết
            <ChevronRight className="h-4 w-4" strokeWidth={2.5} />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function NoiTruListPage() {
  return (
    <main className="bg-white">
      
      {/* BREADCRUMB BAR - Khôi phục 1440px */}
      <div className="border-b border-gray-100 bg-[#F8FAFC] py-3 md:py-4">
        <div className="mx-auto max-w-[1440px] px-4 md:px-6 lg:px-8">
          <nav className="flex text-[14px] text-[#4B5563] md:text-[15px]">
            <ol className="scrollbar-hide flex items-center space-x-1.5 overflow-x-auto whitespace-nowrap md:space-x-2">
              <li>
                <Link href="/" className="flex items-center transition-colors hover:text-[#283890]">
                  <Home className="mb-0.5 mr-1.5 h-4 w-4" />
                  Trang chủ
                </Link>
              </li>
              <li><ChevronRight className="h-4 w-4 text-gray-400" /></li>
              <li>
                <Link href="/ho-tro-hoc-vien" className="transition-colors hover:text-[#283890]">
                  Hỗ trợ học viên
                </Link>
              </li>
              <li><ChevronRight className="h-4 w-4 text-gray-400" /></li>
              <li className="font-semibold text-[#bf1e2e]">
                Nội trú
              </li>
            </ol>
          </nav>
        </div>
      </div>

      {/* MAIN CONTENT - Khôi phục 1440px */}
      <article className="mx-auto max-w-[1440px] px-4 py-10 md:px-6 lg:px-8 lg:py-16">
        
        {/* HEADER SECTION */}
        <div className="mb-8 lg:mb-10">
          <h2 className="text-[24px] font-bold uppercase tracking-tight text-[#283890] md:text-[28px]">
            Thông tin ký túc xá
          </h2>
          <div className="mt-3 h-[3px] w-16 bg-[#bf1e2e]"></div>
          <p className="mt-4 max-w-4xl text-[16px] leading-relaxed text-[#4B5563]">
            Thông tin chi tiết về khu nội trú, nhà khách và các quy định lưu trú dành cho học viên khi tham gia học tập tại Trường.
          </p>
        </div>

        {/* DANH SÁCH BÀI VIẾT (LIST) */}
        <div className="flex flex-col">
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
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-gray-200 pt-6 sm:flex-row lg:mt-12">
          <span className="text-[14px] text-[#6B7280]">
            Hiển thị 1 - 3 của 3 kết quả
          </span>

          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 cursor-pointer items-center justify-center bg-[#283890] text-[14px] font-bold text-white transition-colors hover:bg-[#1a2560]">
              1
            </span>
          </div>
        </div>

      </article>
    </main>
  );
}