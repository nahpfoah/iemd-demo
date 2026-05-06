import Link from "next/link";
import { Globe, ClipboardList, ChevronRight } from "lucide-react";

type CenterCardProps = {
  title: string;
  desc: string;
  href: string;
  icon: React.ReactNode;
};

function CenterCard({ title, desc, href, icon }: CenterCardProps) {
  return (
    <div className="rounded-3xlrder border-[#E5E7EB] bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      {/* icon */}
      <div className="mb-5 flex h-22.5 w-22.5 items-center justify-center rounded-full bg-[#F5F7FB] text-[#3B82F6]">
        {icon}
      </div>

      {/* title */}
      <h3 className="max-w-85 text-[20px] font-extrabold leading-[1.4] text-[#1E3A8A]">
        {title}
      </h3>

      {/* desc */}
      <p className="mt-3 max-w-85 text-[15px] leading-8 text-[#4B5563]">
        {desc}
      </p>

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

export default function TrungTamPage() {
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
            <span className="font-semibold text-[#1E3A8A]">Trung tâm</span>
          </div>

          {/* title */}
          <div className="py-14 text-center md:py-16">
            <h1 className="text-[42px] font-extrabold tracking-[-0.02em] text-[#1E3A8A] md:text-[56px]">
              TRUNG TÂM
            </h1>

            <p className="mx-auto mt-4 max-w-3xl text-[18px] leading-8 text-[#4B5563]">
              Danh sách các trung tâm của Nhà trường
            </p>
          </div>
        </div>
      </section>

      {/* GRID */}
      <section className="py-10 pb-16">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="grid gap-8 md:grid-cols-2">
            <CenterCard
              title="TRUNG TÂM NGOẠI NGỮ TIN HỌC VÀ HỢP TÁC QUỐC TẾ"
              desc="Đào tạo ngoại ngữ, tin học và hợp tác quốc tế"
              href="/don-vi/trung-tam/ngoai-ngu-tin-hoc-hop-tac-quoc-te"
              icon={<Globe className="h-12 w-12 stroke-[1.8]" />}
            />

            <CenterCard
              title="TRUNG TÂM ĐÀO TẠO VÀ TƯ VẤN GIÁO DỤC"
              desc="Đào tạo, tư vấn giáo dục và các kỹ năng mềm"
              href="/don-vi/trung-tam/dao-tao-tu-van-giao-duc"
              icon={<ClipboardList className="h-12 w-12 stroke-[1.8]" />}
            />
          </div>
        </div>
      </section>
    </main>
  );
}
