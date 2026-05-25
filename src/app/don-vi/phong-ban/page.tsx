"use client";

import Link from "next/link";
import {
  Building2,
  GraduationCap,
  BriefcaseBusiness,
  ChevronRight,
} from "lucide-react";

type UnitCardProps = {
  title: string;
  desc: string;
  href: string;
  icon: React.ReactNode;
};

function UnitCard({ title, desc, href, icon }: UnitCardProps) {
  return (
    <div className="group flex flex-col items-start gap-6 rounded-[32px] border-2 border-[#E5E7EB] border-l-[8px] border-l-[#bf1e2e] bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#bf1e2e] hover:shadow-xl md:flex-row md:items-center lg:gap-10 lg:p-10">
      
      {/* KHỐI ICON (Nằm bên trái) */}
      <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-[#fecc4f]/30 text-[#283890] transition-colors duration-300 group-hover:bg-[#bf1e2e] group-hover:text-white lg:h-28 lg:w-28">
        {icon}
      </div>

      {/* NỘI DUNG (Nằm giữa, giãn đều) */}
      <div className="flex-1">
        <h3 className="text-[22px] font-black uppercase leading-[1.3] tracking-tight text-[#283890] transition-colors duration-300 group-hover:text-[#bf1e2e] lg:text-[28px]">
          {title}
        </h3>
        <p className="mt-3 text-[16px] leading-[1.7] text-[#4B5563] lg:text-[18px]">
          {desc}
        </p>
      </div>

      {/* NÚT BẤM (Nằm bên phải) */}
      <div className="mt-4 w-full shrink-0 border-t border-[#E5E7EB] pt-6 md:mt-0 md:w-auto md:border-l md:border-t-0 md:pl-8 md:pt-0 lg:pl-10">
        <Link
          href={href}
          className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#bf1e2e] px-8 py-4 text-[16px] font-bold text-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-[#9e1826] hover:shadow-md md:w-auto"
        >
          Xem chi tiết
          <ChevronRight className="h-5 w-5" />
        </Link>
      </div>
    </div>
  );
}

export default function DonViPage() {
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
            <span className="font-bold text-[#283890]">Phòng ban</span>
          </div>

          {/* TITLE & TRANG TRÍ */}
          <div className="py-16 text-center md:py-20 lg:py-24">
            <h1 className="text-[40px] font-black uppercase tracking-tight text-[#283890] md:text-[56px] lg:text-[64px]">
              PHÒNG BAN CHỨC NĂNG
            </h1>

            <div className="mt-6 flex items-center justify-center gap-4">
              <div className="h-1.5 w-16 rounded-full bg-[#bf1e2e]" />
              <span className="text-[20px] text-[#fecc4f]">★</span>
              <div className="h-1.5 w-16 rounded-full bg-[#bf1e2e]" />
            </div>

            <p className="mx-auto mt-6 max-w-3xl text-[18px] leading-[1.8] text-[#4B5563] md:text-[20px] lg:text-[22px]">
              Hệ thống các Phòng ban tham mưu, hỗ trợ công tác quản lý và vận hành toàn diện của Nhà trường
            </p>
          </div>
        </div>
      </section>

      {/* DANH SÁCH 3 HÀNG NGANG */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 md:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:gap-8">
            <UnitCard
              title="PHÒNG TỔ CHỨC – HÀNH CHÍNH"
              desc="Tham mưu, tổng hợp và tổ chức thực hiện các công tác về tổ chức bộ máy, nhân sự, hành chính, văn thư, bảo vệ chính trị nội bộ."
              href="/don-vi/phong-ban/to-chuc-hanh-chinh"
              icon={<Building2 className="h-12 w-12 stroke-[2] lg:h-14 lg:w-14" />}
            />

            <UnitCard
              title="PHÒNG QUẢN LÝ ĐÀO TẠO VÀ KHCN"
              desc="Quản lý, điều hành và phát triển các chương trình đào tạo, bồi dưỡng, đồng thời định hướng công tác nghiên cứu khoa học công nghệ."
              href="/don-vi/phong-ban/quan-ly-dao-tao-khcn"
              icon={<GraduationCap className="h-12 w-12 stroke-[2] lg:h-14 lg:w-14" />}
            />

            <UnitCard
              title="PHÒNG TÀI CHÍNH – QUẢN TRỊ"
              desc="Tham mưu và chịu trách nhiệm quản lý, điều hành toàn bộ công tác tài chính, kế toán, quản lý tài sản, cơ sở vật chất của trường."
              href="/don-vi/phong-ban/tai-chinh-quan-tri"
              icon={<BriefcaseBusiness className="h-12 w-12 stroke-[2] lg:h-14 lg:w-14" />}
            />
          </div>
        </div>
      </section>
    </main>
  );
}