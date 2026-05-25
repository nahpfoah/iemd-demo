"use client";

import Link from "next/link";
import { GraduationCap, Building2, Briefcase } from "lucide-react";

export default function CoCauPage() {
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
            <Link href="/gioi-thieu" className="transition-colors hover:text-[#bf1e2e]">
              Giới thiệu
            </Link>
            <span className="mx-2">›</span>
            <span className="font-bold text-[#283890]">Cơ cấu tổ chức</span>
          </div>

          <div className="py-16 text-center md:py-20 lg:py-24">
            <h1 className="text-[40px] font-black uppercase tracking-tight text-[#283890] md:text-[56px] lg:text-[64px]">
              CƠ CẤU TỔ CHỨC
            </h1>

            <div className="mt-6 flex items-center justify-center gap-4">
              <div className="h-1.5 w-16 rounded-full bg-[#bf1e2e]" />
              <span className="text-[20px] text-[#fecc4f]">★</span>
              <div className="h-1.5 w-16 rounded-full bg-[#bf1e2e]" />
            </div>

            <p className="mx-auto mt-6 max-w-4xl text-[18px] leading-[1.8] text-[#4B5563] md:text-[20px] lg:text-[22px]">
              Sơ đồ tổ chức và hệ thống các đơn vị trực thuộc Nhà trường
            </p>
          </div>
        </div>
      </section>

      {/* SƠ ĐỒ TỔ CHỨC (ORG CHART) */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 md:px-6 lg:px-8">
          <div className="rounded-[40px] border-2 border-[#E5E7EB] bg-white p-6 shadow-xl md:p-12 lg:p-16">
            
            {/* ============================================================== */}
            {/* HIỂN THỊ DESKTOP SƠ ĐỒ CÂY */}
            {/* ============================================================== */}
            <div className="hidden lg:block">
              <div className="relative mx-auto max-w-[1100px]">
                
                {/* NODE GỐC (TOP NODE) - KHỐI NAVY QUYỀN LỰC */}
                <div className="flex justify-center relative z-10">
                  <div className="w-[400px] rounded-[24px] bg-[#283890] px-8 py-8 text-center shadow-lg transition-transform hover:-translate-y-1">
                    <h3 className="text-[24px] font-black uppercase tracking-widest text-[#fecc4f]">
                      BAN GIÁM HIỆU
                    </h3>
                    <p className="mt-3 text-[16px] font-medium text-white/90">
                      Hiệu trưởng – Phó Hiệu trưởng
                    </p>
                  </div>
                </div>

                {/* HỆ THỐNG ĐƯỜNG KẺ (LINES) */}
                <div className="relative h-32 w-full">
                  <svg
                    className="absolute inset-0 h-full w-full"
                    viewBox="0 0 1100 128"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    {/* Đường dọc từ node trên xuống */}
                    <line x1="550" y1="0" x2="550" y2="64" stroke="#E5E7EB" strokeWidth="4" />

                    {/* Đường ngang chia 3 */}
                    <line x1="183.33" y1="64" x2="916.66" y2="64" stroke="#E5E7EB" strokeWidth="4" />

                    {/* 3 Chấm tròn (Dots) màu Đỏ tạo điểm nhấn */}
                    <circle cx="183.33" cy="64" r="8" fill="#bf1e2e" />
                    <circle cx="550" cy="64" r="10" fill="#283890" stroke="#fecc4f" strokeWidth="4" />
                    <circle cx="916.66" cy="64" r="8" fill="#bf1e2e" />

                    {/* 3 Đường dọc xuống 3 Node Card */}
                    <line x1="183.33" y1="72" x2="183.33" y2="128" stroke="#E5E7EB" strokeWidth="4" />
                    <line x1="550" y1="72" x2="550" y2="128" stroke="#E5E7EB" strokeWidth="4" />
                    <line x1="916.66" y1="72" x2="916.66" y2="128" stroke="#E5E7EB" strokeWidth="4" />
                  </svg>
                </div>

                {/* 3 NHÁNH CON (3 CARDS) */}
                <div className="grid grid-cols-3 gap-10">
                  
                  {/* Nhánh 1: PHÒNG BAN */}
                  <div className="group overflow-hidden rounded-[24px] border-2 border-[#E5E7EB] border-t-[6px] border-t-[#bf1e2e] bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:border-[#bf1e2e] hover:shadow-xl">
                    <div className="flex flex-col items-center justify-center gap-3 border-b-2 border-[#E5E7EB] bg-[#f8f9fa] px-6 py-6 transition-colors group-hover:bg-[#fef2f2]">
                      <Briefcase className="h-8 w-8 text-[#bf1e2e]" />
                      <h4 className="text-center text-[20px] font-black uppercase tracking-tight text-[#283890]">
                        PHÒNG BAN
                      </h4>
                    </div>
                    <div className="space-y-4 px-6 py-8">
                      {["Phòng Tổ chức - Hành chính", "Phòng Quản lý đào tạo và Khoa học công nghệ", "Phòng Tài chính quản trị"].map((text, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          <span className="mt-2.5 h-2 w-2 shrink-0 rounded-sm bg-[#fecc4f]" />
                          <p className="text-[16px] leading-[1.6] text-[#4B5563] font-medium">{text}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Nhánh 2: KHOA */}
                  <div className="group overflow-hidden rounded-[24px] border-2 border-[#E5E7EB] border-t-[6px] border-t-[#bf1e2e] bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:border-[#bf1e2e] hover:shadow-xl">
                    <div className="flex flex-col items-center justify-center gap-3 border-b-2 border-[#E5E7EB] bg-[#f8f9fa] px-6 py-6 transition-colors group-hover:bg-[#fef2f2]">
                      <GraduationCap className="h-8 w-8 text-[#bf1e2e]" />
                      <h4 className="text-center text-[20px] font-black uppercase tracking-tight text-[#283890]">
                        KHOA
                      </h4>
                    </div>
                    <div className="space-y-4 px-6 py-8">
                      {["Khoa Khoa học giáo dục"].map((text, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          <span className="mt-2.5 h-2 w-2 shrink-0 rounded-sm bg-[#fecc4f]" />
                          <p className="text-[16px] leading-[1.6] text-[#4B5563] font-medium">{text}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Nhánh 3: TRUNG TÂM */}
                  <div className="group overflow-hidden rounded-[24px] border-2 border-[#E5E7EB] border-t-[6px] border-t-[#bf1e2e] bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:border-[#bf1e2e] hover:shadow-xl">
                    <div className="flex flex-col items-center justify-center gap-3 border-b-2 border-[#E5E7EB] bg-[#f8f9fa] px-6 py-6 transition-colors group-hover:bg-[#fef2f2]">
                      <Building2 className="h-8 w-8 text-[#bf1e2e]" />
                      <h4 className="text-center text-[20px] font-black uppercase tracking-tight text-[#283890]">
                        TRUNG TÂM
                      </h4>
                    </div>
                    <div className="space-y-4 px-6 py-8">
                      {["Trung tâm ngoại ngữ, tin học và hợp tác quốc tế", "Trung tâm đào tạo và tư vấn giáo dục"].map((text, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          <span className="mt-2.5 h-2 w-2 shrink-0 rounded-sm bg-[#fecc4f]" />
                          <p className="text-[16px] leading-[1.6] text-[#4B5563] font-medium">{text}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </div>
            </div>

            {/* ============================================================== */}
            {/* HIỂN THỊ MOBILE / TABLET (Danh sách xếp dọc) */}
            {/* ============================================================== */}
            <div className="space-y-8 lg:hidden">
              
              <div className="rounded-[24px] bg-[#283890] px-6 py-8 text-center shadow-lg">
                <h3 className="text-[22px] font-black uppercase tracking-widest text-[#fecc4f]">
                  BAN GIÁM HIỆU
                </h3>
                <p className="mt-3 text-[16px] font-medium text-white/90">
                  Hiệu trưởng – Phó Hiệu trưởng
                </p>
              </div>

              <div className="overflow-hidden rounded-[20px] border-2 border-[#E5E7EB] border-t-[4px] border-t-[#bf1e2e] bg-white shadow-md">
                <div className="flex items-center gap-4 border-b-2 border-[#E5E7EB] bg-[#f8f9fa] px-6 py-5">
                  <Briefcase className="h-6 w-6 text-[#bf1e2e]" />
                  <h4 className="text-[18px] font-black uppercase text-[#283890]">
                    PHÒNG BAN
                  </h4>
                </div>
                <div className="space-y-4 px-6 py-6">
                  {["Phòng Tổ chức - Hành chính", "Phòng Quản lý đào tạo và Khoa học công nghệ", "Phòng Tài chính quản trị"].map((text, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-sm bg-[#fecc4f]" />
                      <p className="text-[15px] font-medium leading-[1.6] text-[#4B5563]">{text}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="overflow-hidden rounded-[20px] border-2 border-[#E5E7EB] border-t-[4px] border-t-[#bf1e2e] bg-white shadow-md">
                <div className="flex items-center gap-4 border-b-2 border-[#E5E7EB] bg-[#f8f9fa] px-6 py-5">
                  <GraduationCap className="h-6 w-6 text-[#bf1e2e]" />
                  <h4 className="text-[18px] font-black uppercase text-[#283890]">
                    KHOA
                  </h4>
                </div>
                <div className="space-y-4 px-6 py-6">
                  {["Khoa Khoa học giáo dục"].map((text, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-sm bg-[#fecc4f]" />
                      <p className="text-[15px] font-medium leading-[1.6] text-[#4B5563]">{text}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="overflow-hidden rounded-[20px] border-2 border-[#E5E7EB] border-t-[4px] border-t-[#bf1e2e] bg-white shadow-md">
                <div className="flex items-center gap-4 border-b-2 border-[#E5E7EB] bg-[#f8f9fa] px-6 py-5">
                  <Building2 className="h-6 w-6 text-[#bf1e2e]" />
                  <h4 className="text-[18px] font-black uppercase text-[#283890]">
                    TRUNG TÂM
                  </h4>
                </div>
                <div className="space-y-4 px-6 py-6">
                  {["Trung tâm ngoại ngữ, tin học và hợp tác quốc tế", "Trung tâm đào tạo và tư vấn giáo dục"].map((text, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-sm bg-[#fecc4f]" />
                      <p className="text-[15px] font-medium leading-[1.6] text-[#4B5563]">{text}</p>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>
    </main>
  );
}