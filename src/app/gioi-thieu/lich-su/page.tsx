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
  variant?: "blue" | "gold";
};

function TimelineCard({
  title,
  desc,
  icon,
  variant = "blue",
}: TimelineCardProps) {
  const iconBg =
    variant === "gold"
      ? "bg-[#FEF3C7] text-[#D97706]"
      : "bg-[#EEF2FF] text-[#1E3A8A]";

  const cardBg = variant === "gold" ? "bg-[#FFF9ED]" : "bg-white";

  return (
    <div
      className={`rounded-2xl border border-[#E5E7EB] ${cardBg} p-6 shadow-sm`}
    >
      <div className="mb-4 flex items-center gap-3">
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-full ${iconBg}`}
        >
          {icon}
        </div>
        <h3 className="text-[18px] font-extrabold text-[#1E3A8A]">{title}</h3>
      </div>

      <p className="text-[14px] leading-7 text-[#4B5563]">{desc}</p>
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
      className={`overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-sm ${
        grayscale ? "grayscale" : ""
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
    <div className="inline-flex items-center rounded-full border border-[#F5D9A6] bg-[#FFF4DD] px-5 py-1.5 text-[18px] font-bold text-[#8B6A2B] shadow-sm">
      {children}
    </div>
  );
}

export default function LichSuPage() {
  return (
    <main className="bg-[#F8FAFC]">
      {/* HERO */}
      <section className="border-b border-[#E5E7EB] bg-[linear-gradient(180deg,#F7F8FD_0%,#EEF2FF_100%)]">
        <div className="mx-auto max-w-7xl px-4 py-5 md:px-6">
          <div className="text-sm text-[#6B7280]">
            <Link href="/" className="hover:text-[#1E3A8A]">
              Trang chủ
            </Link>
            <span className="mx-2">›</span>
            <Link href="/gioi-thieu" className="hover:text-[#1E3A8A]">
              Giới thiệu
            </Link>
            <span className="mx-2">›</span>
            <span className="font-semibold text-[#1E3A8A]">
              Lịch sử hình thành
            </span>
          </div>

          <div className="py-14 text-center md:py-16">
            <h1 className="text-[46px] font-extrabold tracking-[-0.02em] text-[#1E3A8A] md:text-[64px]">
              LỊCH SỬ HÌNH THÀNH
            </h1>

            <div className="mt-4 flex items-center justify-center gap-3">
              <div className="h-px w-14 bg-[#E5E7EB]" />
              <span className="text-[#F59E0B]">★</span>
              <div className="h-px w-14 bg-[#E5E7EB]" />
            </div>

            <p className="mx-auto mt-4 max-w-4xl text-[18px] leading-8 text-[#4B5563] md:text-[20px]">
              Hành trình <span className="font-bold text-[#F59E0B]">50 năm</span>{" "}
              hình thành và phát triển
            </p>
          </div>
        </div>
      </section>

      {/* ẢNH CHÍNH */}
      <section className="pt-10">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="overflow-hidden rounded-[28px] border border-[#E5E7EB] bg-white shadow-sm">
            <div className="relative aspect-16/7">
              <Image
                src="/images/lich-su/1.png"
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
      <section className="py-10">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="relative">
            <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-[#E5E7EB] lg:block" />

            <div className="space-y-8">
              {/* ROW 1 */}
              <div className="relative grid gap-6 lg:grid-cols-[1fr_auto_1fr] lg:items-start">
                <div>
                  <TimelineCard
                    title="Thành lập Trường"
                    desc="Ngày 24/6/1976, Trường Cán Quản lý và nghiệp vụ thuộc Bộ Giáo dục Thanh niên, Chính phủ Cách mạng lâm thời Cộng hòa miền Nam Việt Nam được thành lập. Nhiệm vụ chính là đào tạo, bồi dưỡng cán bộ quản lý và cán bộ chuyên nghiệp vụ cho hệ giáo dục từ Đà Nẵng đến Cà Mau."
                    icon={<CalendarDays className="h-6 w-6 stroke-[2.2]" />}
                  />
                </div>

                <div className="relative z-10 hidden lg:flex lg:flex-col lg:items-center">
                  <YearBadge>1976</YearBadge>
                  <div className="mt-4 flex h-4 w-4 items-center justify-center rounded-full bg-[#F59E0B] ring-4 ring-[#FFF4DD]" />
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
              <div className="relative grid gap-6 lg:grid-cols-[1fr_auto_1fr] lg:items-start">
                <div>
                  <TimelineImage
                    src="/images/lich-su/3.png"
                    alt="Ổn định và duy trì hoạt động"
                    grayscale
                  />
                </div>

                <div className="relative z-10 hidden lg:flex lg:flex-col lg:items-center">
                  <YearBadge>1976</YearBadge>
                  <div className="mt-4 flex h-4 w-4 items-center justify-center rounded-full bg-[#F59E0B] ring-4 ring-[#FFF4DD]" />
                </div>

                <div>
                  <TimelineCard
                    title="Ổn định và duy trì hoạt động"
                    desc="Ngày 25/6/1976, Bộ Giáo dục nước Việt Nam Dân chủ Cộng hòa có quyết định số 53/QĐ-VP tiếp tục triển khai và duy trì hoạt động của Trường Cán bộ quản lý và nghiệp vụ thuộc Bộ Giáo dục."
                    icon={<Building2 className="h-6 w-6 stroke-[2.2]" />}
                  />
                </div>
              </div>

              {/* ROW 3 */}
              <div className="relative grid gap-6 lg:grid-cols-[1fr_auto_1fr] lg:items-start">
                <div>
                  <TimelineCard
                    title="Khai giảng khóa đào tạo đầu tiên"
                    desc="Ngày 5/11/1976, Trường tổ chức lớp bồi dưỡng đầu tiên, quy tụ gần 100 Hiệu trưởng và Phó Hiệu trưởng đặc trưng của các tỉnh phía Nam. Đây là dấu mốc quan trọng mở ra hoạt động đào tạo, bồi dưỡng cán bộ quản lý giáo dục."
                    icon={<Users className="h-6 w-6 stroke-[2.2]" />}
                    variant="gold"
                  />
                </div>

                <div className="relative z-10 hidden lg:flex lg:flex-col lg:items-center">
                  <YearBadge>05.11.1976</YearBadge>
                  <div className="mt-4 flex h-4 w-4 items-center justify-center rounded-full bg-[#F59E0B] ring-4 ring-[#FFF4DD]" />
                </div>

                <div>
                  <TimelineImage
                    src="/images/lich-su/4.png"
                    alt="Khai giảng khóa đào tạo đầu tiên"
                  />
                </div>
              </div>

              {/* ROW 4 */}
              <div className="relative grid gap-6 lg:grid-cols-[1fr_auto_1fr] lg:items-start">
                <div>
                  <TimelineImage
                    src="/images/lich-su/5.png"
                    alt="Chuyển đổi và mở rộng"
                  />
                </div>

                <div className="relative z-10 hidden lg:flex lg:flex-col lg:items-center">
                  <YearBadge>1990 - 1997</YearBadge>
                  <div className="mt-4 flex h-4 w-4 items-center justify-center rounded-full bg-[#F59E0B] ring-4 ring-[#FFF4DD]" />
                </div>

                <div>
                  <TimelineCard
                    title="Chuyển đổi và mở rộng"
                    desc="Năm 1990, đổi tên thành Trường Cán bộ quản lý giáo dục và đào tạo trực thuộc Bộ Giáo dục và Đào tạo. Năm 1997, sáp nhập Trung tâm bồi dưỡng giáo viên và thông tin quản lý giáo dục vào Nhà trường."
                    icon={
                      <BriefcaseBusiness className="h-6 w-6 stroke-[2.2]" />
                    }
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HIỆN NAY */}
      <section className="pb-14">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="rounded-[28px] border border-[#E5E7EB] bg-[linear-gradient(180deg,#F7F8FD_0%,#EEF2FF_100%)] p-8 shadow-sm md:p-10">
            <div className="mb-8 text-center">
              <YearBadge>2008 - nay</YearBadge>
              <h2 className="mt-5 text-[40px] font-extrabold tracking-[-0.02em] text-[#1E3A8A]">
                HIỆN NAY
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              <div className="flex items-start gap-4 border-[#E5E7EB] md:border-r md:pr-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[#1E3A8A] shadow-sm">
                  <GraduationCap className="h-6 w-6 stroke-[2.2]" />
                </div>
                <p className="text-[15px] leading-7 text-[#4B5563]">
                  Đào tạo, bồi dưỡng hàng chục ngàn cán bộ quản lý giáo dục các
                  cấp học.
                </p>
              </div>

              <div className="flex items-start gap-4 border-[#E5E7EB] md:border-r md:px-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[#1E3A8A] shadow-sm">
                  <Building2 className="h-6 w-6 stroke-[2.2]" />
                </div>
                <p className="text-[15px] leading-7 text-[#4B5563]">
                  Khẳng định đổi mới chương trình, phương pháp đào tạo hiện đại
                  và thực tiễn.
                </p>
              </div>

              <div className="flex items-start gap-4 md:pl-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[#1E3A8A] shadow-sm">
                  <Users className="h-6 w-6 stroke-[2.2]" />
                </div>
                <p className="text-[15px] leading-7 text-[#4B5563]">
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