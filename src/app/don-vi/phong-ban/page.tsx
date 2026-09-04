"use client";

import Link from "next/link";
import Image from "next/image";
import { ChevronRight, Home } from "lucide-react";

type UnitCardProps = {
  title: string;
  desc: string;
  href: string;
  imageUrl: string;
};

function UnitCard({ title, desc, href, imageUrl }: UnitCardProps) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#bf1e2e] hover:shadow-[0_10px_40px_-10px_rgba(0,0,0,0.08)] sm:flex-row">
      
      {/* thumbnail */}
      <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden bg-gray-100 sm:aspect-square sm:w-[180px] md:w-[220px] lg:aspect-[4/3] lg:w-[240px] xl:w-[260px]">
        <Image
          src={imageUrl}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-[#283890]/0 transition-colors duration-300 group-hover:bg-[#283890]/5" />
      </div>

      {/* mô tả */}
      <div className="flex flex-1 flex-col p-5 sm:p-6 lg:p-7">
        <div className="flex-1">
          <h3 className="text-[17px] font-bold uppercase leading-snug tracking-tight text-[#283890] transition-colors duration-300 group-hover:text-[#bf1e2e] lg:text-[18px]">
            {title}
          </h3>
          <p className="mt-3 line-clamp-3 text-[14px] leading-relaxed text-[#4B5563] lg:text-[15px]">
            {desc}
          </p>
        </div>

        <div className="mt-5 border-t border-gray-100 pt-4 sm:mt-6 sm:pt-5">
          <Link
            href={href}
            className="inline-flex items-center gap-2 text-[14px] font-bold text-[#bf1e2e] transition-colors hover:text-[#9e1826]"
          >
            Xem chi tiết
            <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>

    </div>
  );
}

export default function PhongBanPage() {
  return (
    <main className="bg-white">
      {/* bread cumb */}
      <div className="bg-[#F8FAFC] border-b border-gray-100 py-3 md:py-4">
        <div className="mx-auto max-w-[1440px] px-4 md:px-6 lg:px-8">
          <nav className="flex text-[14px] md:text-[15px] text-[#4B5563]">
            <ol className="flex items-center space-x-1.5 md:space-x-2 overflow-x-auto whitespace-nowrap scrollbar-hide">
              <li>
                <Link href="/" className="flex items-center hover:text-[#283890] transition-colors">
                  <Home className="mb-0.5 mr-1.5 h-4 w-4" />
                  Trang chủ
                </Link>
              </li>
              <li><ChevronRight className="h-4 w-4 text-gray-400" /></li>
              <li>
                <Link href="#" className="hover:text-[#283890] transition-colors">
                  Đơn vị
                </Link>
              </li>
              <li><ChevronRight className="h-4 w-4 text-gray-400" /></li>
              <li className="font-semibold text-[#bf1e2e]">
                Phòng ban
              </li>
            </ol>
          </nav>
        </div>
      </div>

      <article className="mx-auto max-w-[1440px] px-4 md:px-6 lg:px-8 py-10 lg:py-16">
        
        {/* TIÊU ĐỀ TRANG */}
        <div className="mb-10 lg:mb-14">
          <h2 className="text-[22px] font-bold uppercase tracking-tight text-[#283890] md:text-[26px]">
            Phòng ban chức năng
          </h2>
          <div className="mt-3 h-[3px] w-16 bg-[#bf1e2e]"></div>
          <p className="mt-6 text-[15px] leading-relaxed text-[#4B5563] lg:text-[16px]">
            Hệ thống các Phòng ban tham mưu, hỗ trợ công tác quản lý và vận hành toàn diện của Nhà trường.
          </p>
        </div>
      
        {/* DANH SÁCH PHÒNG BAN (GRID 2 CỘT) */}
        <div className="grid gap-6 md:gap-8 lg:grid-cols-2">
          <UnitCard
            title="Phòng Tổ chức – Hành chính"
            desc="Tham mưu, tổng hợp và tổ chức thực hiện các công tác về tổ chức bộ máy, nhân sự, hành chính, văn thư, bảo vệ chính trị nội bộ."
            href="/don-vi/phong-ban/to-chuc-hanh-chinh"
            imageUrl="/images/tin tuc 7/anh_6.jpg"
          />

          <UnitCard
            title="Phòng Quản lý Đào tạo và Khoa học công nghệ"
            desc="Quản lý, điều hành và phát triển các chương trình đào tạo, bồi dưỡng, đồng thời định hướng công tác nghiên cứu khoa học công nghệ."
            href="/don-vi/phong-ban/quan-ly-dao-tao-khcn"
            imageUrl="/images/tin tuc 7/anh_6.jpg"
          />

          <UnitCard
            title="Phòng Tài chính – Quản trị"
            desc="Tham mưu và chịu trách nhiệm quản lý, điều hành toàn bộ công tác tài chính, kế toán, quản lý tài sản, cơ sở vật chất của trường."
            href="/don-vi/phong-ban/tai-chinh-quan-tri"
            imageUrl="/images/tin tuc 7/anh_6.jpg"
          />

          <UnitCard
            title="Tạp chí Khoa học Quản lý Giáo dục"
            desc="Tham mưu cho Hiệu trưởng tổ chức thực hiện các hoạt động xuất bản Tạp chí Khoa học Quản lý giáo dục và các ấn phẩm khoa học."
            href="/don-vi/phong-ban/tap-chi-khoa-hoc-quan-ly-giao-duc"
            imageUrl="/images/tin tuc 7/anh_6.jpg"
          />
        </div>

      </article>
    </main>
  );
}