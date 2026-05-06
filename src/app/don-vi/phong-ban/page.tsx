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
    <div className="rounded-3xl border border-[#E5E7EB] bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      {/* icon */}
      <div className="mb-5 flex h-22.5 w-22.5 items-center justify-center rounded-full bg-[#F5F7FB] text-[#3B82F6]">
        {icon}
      </div>

      {/* title */}
      <h3 className="text-[20px] font-extrabold leading-[1.4] text-[#1E3A8A]">
        {title}
      </h3>

      {/* desc */}
      <p className="mt-3 text-[15px] leading-7 text-[#4B5563]">{desc}</p>

      {/* action */}
      <div className="mt-8 border-t border-[#EEF2F7] pt-5">
        <Link
          href={href}
          className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#2563EB] transition hover:gap-3"
        >
          Xem chi tiết
          <ChevronRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}

export default function DonViPage() {
  return (
    <main className="bg-[#F8FAFC]">
      {/* HERO */}
      <section className="border-b border-[#E5E7EB] bg-[linear-gradient(180deg,#F6F6FD_0%,#EEF2FF_100%)]">
        <div className="mx-auto max-w-7xl px-4 py-5 md:px-6">
          {/* breadcrumb */}
          <div className="text-sm text-[#6B7280]">
            <Link href="/">Trang chủ</Link>
            <span className="mx-2">›</span>
            <Link href="/don-vi">Đơn vị</Link>
            <span className="mx-2">›</span>
            <span className="font-semibold text-[#1E3A8A]">Phòng ban</span>
          </div>

          {/* title */}
          <div className="py-14 text-center md:py-16">
            <h1 className="text-[42px] font-extrabold tracking-[-0.02em] text-[#1E3A8A] md:text-[56px]">
              Phòng ban
            </h1>

            <p className="mx-auto mt-4 max-w-3xl text-[18px] leading-8 text-[#4B5563]">
              Danh sách các Phòng ban chức năng của Nhà trường
            </p>
          </div>
        </div>
      </section>

      {/* GRID */}
      <section className="py-12 pb-16">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="grid gap-8 md:grid-cols-2">
            <UnitCard
              title="PHÒNG TỔ CHỨC – HÀNH CHÍNH"
              desc="Phụ trách công tác tổ chức bộ máy và hành chính"
              href="/don-vi/phong-ban/to-chuc-hanh-chinh"
              icon={<Building2 className="h-12 w-12 stroke-[1.8]" />}
            />

            <UnitCard
              title="PHÒNG QUẢN LÝ ĐÀO TẠO VÀ KHCN"
              desc="Quản lý công tác đào tạo và nghiên cứu khoa học"
              href="/don-vi/phong-ban/quan-ly-dao-tao-khcn"
              icon={<GraduationCap className="h-12 w-12 stroke-[1.8]" />}
            />

            <UnitCard
              title="PHÒNG TÀI CHÍNH – QUẢN TRỊ"
              desc="Phụ trách công tác tài chính, kế toán của trường"
              href="/don-vi/phong-ban/tai-chinh-quan-tri"
              icon={<BriefcaseBusiness className="h-12 w-12 stroke-[1.8]" />}
            />
          </div>
        </div>
      </section>
    </main>
  );
}
