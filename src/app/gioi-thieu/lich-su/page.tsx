"use client";

import Link from "next/link";
import Image from "next/image";
import {
  CalendarDays,
  Building2,
  Users,
  BriefcaseBusiness,
  GraduationCap,
} from "lucide-react";

type TimelineCardProps = {
  title: string;
  desc: string;
  icon: React.ReactNode;
};

function TimelineCard({ title, desc, icon }: TimelineCardProps) {
  return (
    <div className="group flex h-full flex-col rounded-2xl border border-[#E5E7EB] border-t-[4px] border-t-[#283890] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-t-[#bf1e2e] hover:shadow-lg lg:p-8">
      <div className="mb-5 flex items-center gap-4">
        {/* Icon: Mặc định Xanh nền Vàng -> Hover nảy lên, nền Đỏ chữ Trắng */}
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#fecc4f]/30 text-[#283890] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#bf1e2e] group-hover:text-white">
          {icon}
        </div>
        <h3 className="text-[20px] font-black leading-tight text-[#283890] transition-colors duration-300 group-hover:text-[#bf1e2e] lg:text-[22px]">
          {title}
        </h3>
      </div>

      <p className="text-[16px] leading-[1.7] text-[#4B5563] lg:text-[17px]">
        {desc}
      </p>
    </div>
  );
}

function TimelineImage({
  src,
  alt,
  grayscale = false,
}: {
  src: string;
  alt: string;
  grayscale?: boolean;
}) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border-4 border-[#fecc4f]/20 bg-white shadow-sm transition-all duration-500 hover:scale-[1.02] hover:border-[#bf1e2e]/30 hover:shadow-lg ${
        grayscale ? "grayscale hover:grayscale-0" : ""
      }`}
    >
      <div className="relative aspect-video">
        <Image src={src} alt={alt} fill className="object-cover" />
      </div>
    </div>
  );
}

function YearBadge({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center rounded-xl bg-[#fecc4f] px-6 py-2.5 text-[20px] font-black text-[#283890] shadow-md lg:text-[22px]">
      {children}
    </div>
  );
}

export default function LichSuPage() {
  return (
    <main className="bg-white">
      {/* HERO SECTION */}
      <section className="border-b border-[#E5E7EB] bg-[#f8f9fa]">
        <div className="mx-auto max-w-[1440px] px-4 py-6 md:px-6 lg:px-8">
          {/* BREADCRUMB ĐỒNG BỘ */}
          <div className="text-[15px] font-medium text-[#6B7280]">
            <Link href="/" className="transition-colors hover:text-[#bf1e2e]">
              Trang chủ
            </Link>
            <span className="mx-2">›</span>
            <Link
              href="/gioi-thieu"
              className="transition-colors hover:text-[#bf1e2e]"
            >
              Giới thiệu
            </Link>
            <span className="mx-2">›</span>
            <span className="font-bold text-[#283890]">Lịch sử hình thành</span>
          </div>

          <div className="py-16 text-center md:py-20 lg:py-24">
            <h1 className="text-[40px] font-black uppercase tracking-tight text-[#283890] md:text-[56px] lg:text-[64px]">
              LỊCH SỬ HÌNH THÀNH
            </h1>

            {/* SỬA LỖI: Đường line 2 bên cùng 1 màu Đỏ để đối xứng và đẹp mắt */}
            <div className="mt-6 flex items-center justify-center gap-4">
              <div className="h-1.5 w-16 rounded-full bg-[#bf1e2e]" />
              <span className="text-[20px] text-[#fecc4f]">★</span>
              <div className="h-1.5 w-16 rounded-full bg-[#bf1e2e]" />
            </div>

            <p className="mx-auto mt-6 max-w-4xl text-[18px] leading-[1.8] text-[#4B5563] md:text-[20px] lg:text-[22px]">
              Hành trình <span className="font-black text-[#bf1e2e]">50+ năm</span>{" "}
              xây dựng, phát triển và cống hiến cho sự nghiệp giáo dục
            </p>
          </div>
        </div>
      </section>

      {/* ẢNH CHÍNH */}
      <section className="pt-12 lg:pt-16">
        <div className="mx-auto max-w-[1440px] px-4 md:px-6 lg:px-8">
          <div className="overflow-hidden rounded-[32px] border-4 border-[#E5E7EB] bg-white shadow-lg">
            <div className="relative aspect-[21/9]">
              <Image
                src="/images/tin tuc 7/anh_6.jpg"
                alt="Lịch sử hình thành IEMH"
                fill
                priority
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 md:px-6 lg:px-8">
          <div className="relative">
            {/* ĐƯỜNG TRỤC THỜI GIAN GIỮA CỘT */}
            <div className="absolute left-1/2 top-0 hidden h-full w-[2px] -translate-x-1/2 bg-[#E5E7EB] lg:block" />

            <div className="space-y-12 lg:space-y-16">
              {/* ROW 1 */}
              <div className="relative grid gap-8 lg:grid-cols-[1fr_auto_1fr] lg:items-center">
                <div>
                  <TimelineCard
                    title="Thành lập Trường"
                    desc="Ngày 24/6/1976, Trường Cán Quản lý và nghiệp vụ thuộc Bộ Giáo dục Thanh niên, Chính phủ Cách mạng lâm thời Cộng hòa miền Nam Việt Nam được thành lập. Nhiệm vụ chính là đào tạo, bồi dưỡng cán bộ quản lý và cán bộ chuyên nghiệp vụ cho hệ giáo dục từ Đà Nẵng đến Cà Mau."
                    icon={<CalendarDays className="h-7 w-7 stroke-[2]" />}
                  />
                </div>

                <div className="relative z-10 hidden lg:flex lg:flex-col lg:items-center">
                  <YearBadge>1976</YearBadge>
                  <div className="mt-5 flex h-5 w-5 items-center justify-center rounded-full bg-[#bf1e2e] ring-[6px] ring-[#fef2f2]" />
                </div>

                <div>
                  <TimelineImage
                    src="/images/lich-su/2.png"
                    alt="Thành lập Trường"
                    grayscale
                  />
                </div>
              </div>

              {/* ROW 2 */}
              <div className="relative grid gap-8 lg:grid-cols-[1fr_auto_1fr] lg:items-center">
                <div className="order-2 lg:order-1">
                  <TimelineImage
                    src="/images/lich-su/3.png"
                    alt="Ổn định và duy trì hoạt động"
                    grayscale
                  />
                </div>

                <div className="relative z-10 hidden lg:order-2 lg:flex lg:flex-col lg:items-center">
                  <YearBadge>1976</YearBadge>
                  <div className="mt-5 flex h-5 w-5 items-center justify-center rounded-full bg-[#bf1e2e] ring-[6px] ring-[#fef2f2]" />
                </div>

                <div className="order-1 lg:order-3">
                  <TimelineCard
                    title="Ổn định và duy trì hoạt động"
                    desc="Ngày 25/6/1976, Bộ Giáo dục nước Việt Nam Dân chủ Cộng hòa có quyết định số 53/QĐ-VP tiếp tục triển khai và duy trì hoạt động của Trường Cán bộ quản lý và nghiệp vụ thuộc Bộ Giáo dục."
                    icon={<Building2 className="h-7 w-7 stroke-[2]" />}
                  />
                </div>
              </div>

              {/* ROW 3 */}
              <div className="relative grid gap-8 lg:grid-cols-[1fr_auto_1fr] lg:items-center">
                <div>
                  <TimelineCard
                    title="Khai giảng khóa đào tạo đầu tiên"
                    desc="Ngày 5/11/1976, Trường tổ chức lớp bồi dưỡng đầu tiên, quy tụ gần 100 Hiệu trưởng và Phó Hiệu trưởng đặc trưng của các tỉnh phía Nam. Đây là dấu mốc quan trọng mở ra hoạt động đào tạo, bồi dưỡng cán bộ quản lý giáo dục."
                    icon={<Users className="h-7 w-7 stroke-[2]" />}
                  />
                </div>

                <div className="relative z-10 hidden lg:flex lg:flex-col lg:items-center">
                  <YearBadge>05.11.1976</YearBadge>
                  <div className="mt-5 flex h-5 w-5 items-center justify-center rounded-full bg-[#bf1e2e] ring-[6px] ring-[#fef2f2]" />
                </div>

                <div>
                  <TimelineImage
                    src="/images/lich-su/4.png"
                    alt="Khai giảng khóa đào tạo đầu tiên"
                  />
                </div>
              </div>

              {/* ROW 4 */}
              <div className="relative grid gap-8 lg:grid-cols-[1fr_auto_1fr] lg:items-center">
                <div className="order-2 lg:order-1">
                  <TimelineImage
                    src="/images/lich-su/5.png"
                    alt="Chuyển đổi và mở rộng"
                  />
                </div>

                <div className="relative z-10 hidden lg:order-2 lg:flex lg:flex-col lg:items-center">
                  <YearBadge>1990 - 1997</YearBadge>
                  <div className="mt-5 flex h-5 w-5 items-center justify-center rounded-full bg-[#bf1e2e] ring-[6px] ring-[#fef2f2]" />
                </div>

                <div className="order-1 lg:order-3">
                  <TimelineCard
                    title="Chuyển đổi và mở rộng"
                    desc="Năm 1990, đổi tên thành Trường Cán bộ quản lý giáo dục và đào tạo trực thuộc Bộ Giáo dục và Đào tạo. Năm 1997, sáp nhập Trung tâm bồi dưỡng giáo viên và thông tin quản lý giáo dục vào Nhà trường."
                    icon={<BriefcaseBusiness className="h-7 w-7 stroke-[2]" />}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HIỆN NAY - DARK MODE BLOCK */}
      <section className="pb-16 lg:pb-24">
        <div className="mx-auto max-w-[1440px] px-4 md:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[40px] bg-[#283890] px-8 py-16 shadow-2xl md:px-12 lg:px-20 lg:py-20">
            {/* Họa tiết trang trí khối nền */}
            <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-[#bf1e2e] opacity-30 blur-[80px]" />
            <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-[#fecc4f] opacity-20 blur-[80px]" />

            <div className="relative z-10 mb-14 text-center">
              <span className="inline-block rounded-md bg-[#bf1e2e] px-4 py-1.5 text-[14px] font-black uppercase tracking-widest text-white shadow-sm">
                2008 - TỚI NAY
              </span>
              <h2 className="mt-6 text-[40px] font-black uppercase tracking-tight text-white md:text-[48px]">
                TIẾP TỤC KHẲNG ĐỊNH VỊ THẾ
              </h2>
            </div>

            <div className="relative z-10 grid gap-8 md:grid-cols-3 md:gap-0 lg:gap-10">
              {/* SỬA LỖI: Đồng bộ Icon nền Trắng, chữ Xanh, hover sang Đỏ (giống các trang trước) */}
              <div className="group flex flex-col items-center border-white/20 text-center md:border-r md:pr-10 lg:pr-14">
                <div className="mb-6 flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-white text-[#283890] shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:text-[#bf1e2e]">
                  <GraduationCap className="h-10 w-10 stroke-[2]" />
                </div>
                <p className="text-[16px] leading-[1.8] text-white/90 lg:text-[18px]">
                  Đào tạo, bồi dưỡng hàng chục ngàn cán bộ quản lý giáo dục các
                  cấp học.
                </p>
              </div>

              <div className="group flex flex-col items-center border-white/20 text-center md:border-r md:px-10 lg:px-14">
                <div className="mb-6 flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-white text-[#283890] shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:text-[#bf1e2e]">
                  <Building2 className="h-10 w-10 stroke-[2]" />
                </div>
                <p className="text-[16px] leading-[1.8] text-white/90 lg:text-[18px]">
                  Khẳng định đổi mới chương trình, phương pháp đào tạo hiện đại
                  và thực tiễn.
                </p>
              </div>

              <div className="group flex flex-col items-center text-center md:pl-10 lg:pl-14">
                <div className="mb-6 flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-white text-[#283890] shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:text-[#bf1e2e]">
                  <Users className="h-10 w-10 stroke-[2]" />
                </div>
                <p className="text-[16px] leading-[1.8] text-white/90 lg:text-[18px]">
                  Khẳng định vị thế là đơn vị đào tạo, bồi dưỡng uy tín hàng đầu
                  tại TP.HCM và khu vực phía Nam.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}