"use client";

import Link from "next/link";
import Image from "next/image";
import { ChevronRight, Home } from "lucide-react";

const posts = [
  {
    slug: "phong-quan-tri-thiet-bi-to-chuc-toa-dam",
    title:
      "Phòng Quản trị - Thiết bị tổ chức tọa đàm: “Công tác quản lý nội trú, cơ sở vật chất và y tế của Trường Cán bộ quản lý giáo dục TP. Hồ Chí Minh trong bối cảnh mới”",
    desc: "Thực hiện chương trình công tác năm học 2018-2019 của Trường Cán bộ quản lý giáo dục Thành phố Hồ Chí Minh, chiều ngày 19/12/2018, tại phòng hội thảo B, Phòng Quản trị - Thiết bị tổ chức tọa đàm...",
    img: "/images/tin tuc 7/anh_6.jpg",
  },
  {
    slug: "cham-soc-suc-khoe-dinh-ky",
    title:
      "Chăm sóc sức khỏe định kỳ cho công chức, viên chức và người lao động",
    desc: "Thực hiện chương trình công tác năm học 2017-2018, trong tháng 5 và tháng 6 năm 2018, Trường Cán bộ quản lý giáo dục Thành phố Hồ Chí Minh tổ chức khám sức khỏe định kỳ cho toàn thể công chức, viên chức và người lao động (CC,VC&NLĐ).",
    img: "/images/tin tuc 7/anh_7.jpg",
  },
  {
    slug: "giang-duong-thong-minh",
    title: "Giảng đường thông minh và xu thế dạy học bằng công nghệ cao",
    desc: "Khu giảng đường mới của Trường Cán bộ quản lý giáo dục Thành phố Hồ Chí Minh sau thời gian cải tạo, sửa chữa đã trở nên độc đáo và đầy đủ tiện nghi hiện đại hơn.",
    img: "/images/tin tuc 7/anh_8.jpg",
  },
  {
    slug: "thong-tin-hinh-anh-nha-khach",
    title: "Thông tin, hình ảnh nhà khách",
    desc: "Hệ thống nhà khách tiện nghi, sạch sẽ, đáp ứng nhu cầu lưu trú ngắn ngày cho các chuyên gia và học viên.",
    img: "/images/tin tuc 7/anh_1.png",
  },
  {
    slug: "thong-tin-hinh-anh-ve-ky-tuc-xa",
    title: "Thông tin, hình ảnh về ký túc xá",
    desc: "Ký túc xá thoáng mát, an ninh, trang bị đầy đủ các vật dụng thiết yếu phục vụ quá trình học tập và lưu trú nội trú.",
    img: "/images/tin tuc 7/anh_2.png",
  },
  {
    slug: "thong-tin-hinh-anh-ve-hoi-truong",
    title: "Thông tin, hình ảnh về hội trường",
    desc: "Hội trường lớn với sức chứa hàng trăm chỗ ngồi, hệ thống âm thanh ánh sáng hiện đại phục vụ các hội thảo, hội nghị lớn.",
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
      
      {/* HÌNH THU NHỎ (THUMBNAIL) */}
      <Link 
        href={`/ho-tro-hoc-vien/co-so-vat-chat/${slug}`}
        className="relative aspect-[16/9] w-full shrink-0 overflow-hidden bg-gray-100 sm:w-[280px] lg:w-[380px] xl:w-[420px]"
      >
        <Image
          src={img}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </Link>

      {/* NỘI DUNG */}
      <div className="flex flex-1 flex-col xl:pr-16">
        <Link href={`/ho-tro-hoc-vien/co-so-vat-chat/${slug}`}>
          <h3 className="text-[18px] font-bold leading-[1.4] text-[#283890] transition-colors duration-300 group-hover:text-[#bf1e2e] md:text-[20px] lg:text-[22px] xl:text-[24px]">
            {title}
          </h3>
        </Link>
        
        <p className="mt-3 line-clamp-3 text-[15px] leading-relaxed text-[#4B5563] lg:text-[16px] xl:text-[17px]">
          {desc}
        </p>

        {/* LINK XEM CHI TIẾT */}
        <div className="mt-4 mt-auto pt-2">
          <Link
            href={`/ho-tro-hoc-vien/co-so-vat-chat/${slug}`}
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

export default function CoSoVatChatPage() {
  return (
    <main className="bg-white">
      
      {/* BREADCRUMB BAR */}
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
                Cơ sở vật chất
              </li>
            </ol>
          </nav>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <article className="mx-auto max-w-[1440px] px-4 py-10 md:px-6 lg:px-8 lg:py-16">
        
        {/* HEADER SECTION */}
        <div className="mb-8 lg:mb-10">
          <h2 className="text-[24px] font-bold uppercase tracking-tight text-[#283890] md:text-[28px]">
            Cơ sở vật chất
          </h2>
          <div className="mt-3 h-[3px] w-16 bg-[#bf1e2e]"></div>
          <p className="mt-4 max-w-4xl text-[16px] leading-relaxed text-[#4B5563]">
            Thông tin chi tiết và hình ảnh thực tế về hệ thống cơ sở vật chất, trang thiết bị phục vụ học tập và lưu trú tại Trường.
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
            Hiển thị 1 - 6 của 6 kết quả
          </span>

          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 cursor-pointer items-center justify-center bg-[#283890] text-[14px] font-bold text-white transition-colors hover:bg-[#1a2560]">
              1
            </span>
            {/* Vùng chừa sẵn cho Trang 2, 3 nếu có thêm dữ liệu sau này */}
          </div>
        </div>

      </article>
    </main>
  );
}