"use client";

import Link from "next/link";
import { ChevronRight, GraduationCap } from "lucide-react";

export default function KhoaChuyenMonPage() {
  return (
    <main className="bg-[#f8f9fa]">
      {/* HERO SECTION ĐỒNG BỘ */}
      <section className="border-b border-[#E5E7EB] bg-white">
        <div className="mx-auto max-w-[1440px] px-4 py-6 md:px-6 lg:px-8">
          {/* BREADCRUMB */}
          <div className="text-[15px] font-medium text-[#6B7280]">
            <Link href="/" className="transition-colors hover:text-[#bf1e2e]">
              Trang chủ
            </Link>
            <span className="mx-2">›</span>
            <Link href="/don-vi" className="transition-colors hover:text-[#bf1e2e]">
              Đơn vị
            </Link>
            <span className="mx-2">›</span>
            <span className="font-bold text-[#283890]">Khoa chuyên môn</span>
          </div>

          <div className="py-16 text-center md:py-20 lg:py-24">
            <h1 className="text-[40px] font-black uppercase tracking-tight text-[#283890] md:text-[56px] lg:text-[64px]">
              KHOA CHUYÊN MÔN
            </h1>

            {/* DẢI LINE TRANG TRÍ */}
            <div className="mt-6 flex items-center justify-center gap-4">
              <div className="h-1.5 w-16 rounded-full bg-[#bf1e2e]" />
              <span className="text-[20px] text-[#fecc4f]">★</span>
              <div className="h-1.5 w-16 rounded-full bg-[#bf1e2e]" />
            </div>

            <p className="mx-auto mt-6 max-w-3xl text-[18px] leading-[1.8] text-[#4B5563] md:text-[20px] lg:text-[22px]">
              Danh sách các Khoa chuyên môn trực thuộc Nhà trường
            </p>
          </div>
        </div>
      </section>

      {/* CONTENT DANH SÁCH - GIỐNG TRANG PHÒNG BAN */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 md:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:gap-8">
            
            {/* ITEM 1: KHOA KHOA HỌC QUẢN LÝ */}
            <div className="group flex flex-col items-start gap-6 rounded-[32px] border-2 border-[#E5E7EB] border-l-[8px] border-l-[#bf1e2e] bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#bf1e2e] hover:shadow-xl md:flex-row md:items-center lg:gap-10 lg:p-10">
              
              {/* KHỐI ICON (Nằm bên trái) */}
              <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-[#fecc4f]/30 text-[#283890] transition-colors duration-300 group-hover:bg-[#bf1e2e] group-hover:text-white lg:h-28 lg:w-28">
                <GraduationCap className="h-12 w-12 stroke-[2] lg:h-14 lg:w-14" />
              </div>

              {/* NỘI DUNG (Nằm giữa, giãn đều) */}
              <div className="flex-1">
                <h3 className="text-[22px] font-black uppercase leading-[1.3] tracking-tight text-[#283890] transition-colors duration-300 group-hover:text-[#bf1e2e] lg:text-[28px]">
                  KHOA KHOA HỌC QUẢN LÝ
                </h3>
                <p className="mt-3 text-[16px] leading-[1.7] text-[#4B5563] lg:text-[18px]">
                  Đào tạo, nghiên cứu và bồi dưỡng trong lĩnh vực quản lý giáo dục.
                </p>
              </div>

              {/* NÚT BẤM (Nằm bên phải) */}
              <div className="mt-4 w-full shrink-0 border-t border-[#E5E7EB] pt-6 md:mt-0 md:w-auto md:border-l md:border-t-0 md:pl-8 md:pt-0 lg:pl-10">
                <Link
                  href="/don-vi/khoa/khoa-hoc-quan-ly"
                  className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#bf1e2e] px-8 py-4 text-[16px] font-bold text-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-[#9e1826] hover:shadow-md md:w-auto"
                >
                  Xem chi tiết
                  <ChevronRight className="h-5 w-5" />
                </Link>
              </div>
            </div>

            {/* BẠN CÓ THỂ COPY BLOCK TRÊN ĐỂ THÊM CÁC KHOA KHÁC VÀO ĐÂY... */}
            
          </div>
        </div>
      </section>
    </main>
  );
}