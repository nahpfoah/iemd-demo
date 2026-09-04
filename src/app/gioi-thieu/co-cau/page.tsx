"use client";

import Link from "next/link";
import Image from "next/image";
import { ChevronRight, Home } from "lucide-react";

export default function CoCauPage() {
  return (
    <main className="bg-white">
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
              <li>
                <ChevronRight className="h-4 w-4 text-gray-400" />
              </li>
              <li>
                <Link href="/gioi-thieu" className="transition-colors hover:text-[#283890]">
                  Giới thiệu
                </Link>
              </li>
              <li>
                <ChevronRight className="h-4 w-4 text-gray-400" />
              </li>
              <li className="font-semibold text-[#bf1e2e]">
                Cơ cấu tổ chức
              </li>
            </ol>
          </nav>
        </div>
      </div>

      <article className="mx-auto max-w-[1440px] px-4 py-10 md:px-6 lg:px-8 lg:py-16">
        
        <div className="mb-10 lg:mb-14">
          <h2 className="text-[22px] font-bold uppercase tracking-tight text-[#283890] md:text-[26px]">
            Cơ cấu tổ chức
          </h2>
          <div className="mt-3 h-[3px] w-16 bg-[#bf1e2e]"></div>
          <p className="mt-6 max-w-4xl text-[16px] leading-relaxed text-[#4B5563] lg:text-[18px]">
            Sơ đồ tổ chức chi tiết và hệ thống các phòng ban, khoa, trung tâm chuyên môn của Trường Cán bộ Quản lý Giáo dục Thành phố Hồ Chí Minh.
          </p>
        </div>

        <div className="mx-auto max-w-[1200px] overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
          <Image 
            src="/images/cocautochuc2.png" 
            alt="Sơ đồ Cơ cấu tổ chức Trường Cán bộ Quản lý Giáo dục TP.Hồ Chí Minh" 
            width={1200}
            height={800}
            className="h-auto w-full object-contain"
            priority
          />
        </div>

      </article>
    </main>
  );
}