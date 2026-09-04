"use client";

import Link from "next/link";
import Image from "next/image";
import { Search, Calendar, ChevronRight, Home } from "lucide-react";

type NewsItem = {
  slug: string;
  title: string;
  date: string;
  desc: string;
  img: string;
  group: "Tin tức" | "Hoạt động" | "Sự kiện";
};

const allNews: NewsItem[] = [
  {
    slug: "nang-tam-nang-luc-cong-bo-quoc-te-tai-truong-quan-ly-giao-duc-thanh-pho-ho-chi-minh",
    title: "Nâng tầm năng lực công bố quốc tế tại Trường Cán bộ quản lý giáo dục Thành phố Hồ Chí Minh",
    date: "14/04/2026",
    desc: "Buổi chia sẻ chuyên đề về hội thảo quốc tế và công bố khoa học với sự tham gia của chuyên gia đến từ Đại học Temple và Đại học Sư phạm Malang.",
    img: "/images/tin tuc 1/tin-tuc-2.jpg",
    group: "Tin tức",
  },
  {
    slug: "tap-huan-trien-khai-ung-dung-so-tay-dang-vien",
    title: "Đảng uỷ Trường Cán bộ quản lý giáo dục Thành phố Hồ Chí Minh tập huấn triển khai ứng dụng sổ tay Đảng viên điện tử",
    date: "14/04/2026",
    desc: "Hội nghị tập huấn sử dụng ứng dụng Sổ tay đảng viên điện tử nhằm hiện đại hóa công tác quản lý và nâng cao chất lượng sinh hoạt Đảng.",
    img: "/images/tin tuc 2/anh_1.jpg",
    group: "Tin tức",
  },
  {
    slug: "nha-giao-ts-dang-huynh-mai",
    title: "NGND. TS Đặng Huỳnh Mai: Nữ Thứ trưởng từ “Cánh đồng tri thức” số 7 Nguyễn Bỉnh Khiêm",
    date: "14/04/2026",
    desc: "Chân dung nhà giáo tiêu biểu gắn bó với hành trình phát triển của giáo dục Việt Nam và dấu ấn tại Trường Cán bộ quản lý giáo dục TP.HCM.",
    img: "/images/tin tuc 3/anh_1.jpg",
    group: "Tin tức",
  },
  {
    slug: "le-ky-niem-50-nam",
    title: "Xúc động, tự hào Lễ kỷ niệm 50 năm thành lập Trường Cán bộ quản lý giáo dục Thành phố Hồ Chí Minh",
    date: "24/03/2026",
    desc: "Dấu mốc 50 năm xây dựng và phát triển của Nhà trường với sự tham dự của lãnh đạo Bộ Giáo dục và Đào tạo cùng nhiều thế hệ cán bộ, giảng viên, học viên.",
    img: "/images/tin tuc 4/anh_1.jpg",
    group: "Sự kiện",
  },
  {
    slug: "nghien-cuu-khoa-hoc",
    title: "Nghiên cứu khoa học trong hành trình phát triển của Trường Cán bộ quản lý giáo dục Thành phố Hồ Chí Minh",
    date: "24/03/2026",
    desc: "Nhìn lại các giai đoạn phát triển của hoạt động nghiên cứu khoa học gắn với tiến trình đào tạo, bồi dưỡng và hội nhập học thuật của Nhà trường.",
    img: "/images/tin tuc 5/anh_1.png",
    group: "Tin tức",
  },
  {
    slug: "hoi-thao-50-nam",
    title: "Hội thao chào mừng 50 năm thành lập Trường Cán bộ quản lý giáo dục Thành phố Hồ Chí Minh",
    date: "24/03/2026",
    desc: "Hoạt động thể thao sôi nổi, gắn kết viên chức và người lao động trong chuỗi sự kiện chào mừng 50 năm thành lập Nhà trường.",
    img: "/images/tin tuc 6/anh_1.jpg",
    group: "Sự kiện",
  },
  {
    slug: "50-nam-phat-trien-csvc",
    title: "Từ những phòng học đơn sơ đầu tiên đến hệ thống đào tạo, bồi dưỡng hiện đại: 50 năm phát triển cơ sở vật chất của Trường Cán bộ quản lý giáo dục Thành phố Hồ Chí Minh",
    date: "24/03/2026",
    desc: "Hành trình phát triển cơ sở vật chất của Nhà trường từ giai đoạn đầu khó khăn đến hệ thống đào tạo, bồi dưỡng và nội trú ngày càng hiện đại.",
    img: "/images/tin tuc 7/anh_1.png",
    group: "Tin tức",
  },
];

// Phẳng hóa Nhãn phân loại (Bỏ bo tròn, dùng border vuông vức)
function GroupBadge({ group }: { group: NewsItem["group"] }) {
  const styles =
    group === "Tin tức"
      ? "border-[#283890] bg-[#283890] text-white"
      : group === "Hoạt động"
      ? "border-[#d97706] bg-[#d97706] text-white"
      : "border-[#059669] bg-[#059669] text-white";

  return (
    <span className={`px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider ${styles}`}>
      {group}
    </span>
  );
}

// Chuyển Card thành dạng List Item (Không viền khung, chỉ có kẻ ngang)
function NewsListItem({ item }: { item: NewsItem }) {
  return (
    <div className="group flex flex-col gap-6 border-b border-gray-200 py-6 last:border-0 hover:bg-gray-50/50 sm:flex-row sm:items-start lg:gap-10 lg:py-8">
      
      {/* ẢNH THU NHỎ (Vuông vức, kích thước cố định trên PC) */}
      <Link 
        href={`/tin-tuc/${item.slug}`}
        className="relative aspect-[16/9] w-full shrink-0 overflow-hidden bg-gray-100 sm:w-[280px] lg:w-[380px] xl:w-[420px]"
      >
        <Image
          src={item.img}
          alt={item.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </Link>

      {/* NỘI DUNG */}
      <div className="flex flex-1 flex-col xl:pr-16">
        
        {/* Meta Data: Nhãn & Ngày tháng */}
        <div className="mb-3 flex flex-wrap items-center gap-3">
          <GroupBadge group={item.group} />
          <div className="flex items-center gap-1.5 text-[13px] font-semibold text-[#6B7280]">
            <Calendar className="h-4 w-4" />
            <span>{item.date}</span>
          </div>
        </div>

        {/* Tiêu đề */}
        <Link href={`/tin-tuc/${item.slug}`}>
          <h3 className="text-[18px] font-bold leading-[1.4] text-[#283890] transition-colors duration-300 group-hover:text-[#bf1e2e] md:text-[20px] lg:text-[22px] xl:text-[24px]">
            {item.title}
          </h3>
        </Link>
        
        {/* Mô tả */}
        <p className="mt-3 line-clamp-3 text-[15px] leading-relaxed text-[#4B5563] lg:text-[16px] xl:text-[17px]">
          {item.desc}
        </p>

        {/* Nút Xem chi tiết (Dạng Text link nhỏ gọn) */}
        <div className="mt-4 mt-auto pt-2">
          <Link
            href={`/tin-tuc/${item.slug}`}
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

export default function NewsListPage() {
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
                <Link href="/tin-tuc" className="transition-colors hover:text-[#283890]">
                  Tin tức & Sự kiện
                </Link>
              </li>
              <li><ChevronRight className="h-4 w-4 text-gray-400" /></li>
              <li className="font-semibold text-[#bf1e2e]">
                Danh sách bài viết
              </li>
            </ol>
          </nav>
        </div>
      </div>

      <article className="mx-auto max-w-[1440px] px-4 py-10 md:px-6 lg:px-8 lg:py-16">
        
        {/* HEADER SECTION */}
        <div className="mb-8 lg:mb-10">
          <h1 className="text-[24px] font-bold uppercase tracking-tight text-[#283890] md:text-[28px] lg:text-[32px]">
            Danh sách tin tức
          </h1>
          <div className="mt-3 h-[3px] w-16 bg-[#bf1e2e]"></div>
          <p className="mt-4 max-w-4xl text-[16px] leading-relaxed text-[#4B5563]">
            Tổng hợp toàn bộ các bài viết, hoạt động và sự kiện nổi bật của Trường Cán bộ quản lý giáo dục Thành phố Hồ Chí Minh.
          </p>
        </div>

        {/* SEARCH BAR (Phẳng & Cứng cáp) */}
        <div className="mb-8 flex flex-col gap-4 border border-gray-200 bg-[#FAFAFA] p-4 sm:flex-row sm:items-center sm:justify-between lg:mb-12">
          <div className="flex flex-1 items-center gap-3 border border-gray-300 bg-white px-4 py-3 sm:max-w-md transition-colors focus-within:border-[#283890]">
            <Search className="h-5 w-5 text-[#9CA3AF]" strokeWidth={2} />
            <input
              type="text"
              placeholder="Tìm kiếm bài viết..."
              className="w-full bg-transparent text-[15px] outline-none placeholder:text-[#9CA3AF] text-[#283890]"
            />
          </div>
          <div className="text-[14px] font-semibold text-[#6B7280]">
            Đang hiển thị {allNews.length} bài viết
          </div>
        </div>

        {/* DANH SÁCH BÀI VIẾT (LIST) */}
        <div className="flex flex-col">
          {allNews.map((item) => (
            <NewsListItem key={item.slug} item={item} />
          ))}
        </div>

        {/* PHÂN TRANG (PAGINATION) - Chuẩn form không bo góc */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-gray-200 pt-8 sm:flex-row lg:mt-12">
          <span className="text-[14px] text-[#6B7280]">
            Hiển thị 1 - {allNews.length} của {allNews.length} kết quả
          </span>

          <div className="flex items-center gap-2">
            <span className="flex h-10 w-10 cursor-pointer items-center justify-center bg-[#283890] text-[14px] font-bold text-white transition-colors hover:bg-[#1a2560]">
              1
            </span>
            {/* Vùng chừa sẵn cho Trang 2, 3... */}
          </div>
        </div>

      </article>
    </main>
  );
}