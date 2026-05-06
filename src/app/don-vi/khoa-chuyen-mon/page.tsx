import Link from "next/link";
import { ChevronRight, GraduationCap } from "lucide-react";

export default function KhoaChuyenMonPage() {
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
            <span className="font-semibold text-[#1E3A8A]">
              Khoa chuyên môn
            </span>
          </div>

          {/* title */}
          <div className="py-14 text-center md:py-16">
            <h1 className="text-[42px] font-extrabold tracking-[-0.02em] text-[#1E3A8A] md:text-[56px]">
              KHOA CHUYÊN MÔN
            </h1>

            <p className="mx-auto mt-4 max-w-3xl text-[18px] leading-8 text-[#4B5563]">
              Danh sách các khoa chuyên môn của Nhà trường
            </p>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="py-12 pb-16">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="grid gap-8">
            <div className="rounded-3xl border border-[#E5E7EB] bg-white p-8 shadow-sm transition hover:shadow-md md:p-10">
              <div className="flex flex-col items-start gap-6 md:flex-row md:items-center">
                {/* ICON */}
                <div className="flex h-25 w-25 shrink-0 items-center justify-center rounded-full bg-[#F5F7FB] text-[#3B82F6]">
                  <GraduationCap className="h-12 w-12 stroke-[1.8]" />
                </div>

                {/* TEXT */}
                <div className="flex-1">
                  <h3 className="text-[26px] font-extrabold leading-[1.4] text-[#1E3A8A] md:text-[28px]">
                    KHOA KHOA HỌC QUẢN LÝ
                  </h3>

                  <p className="mt-3 text-[17px] leading-8 text-[#4B5563]">
                    Đào tạo, nghiên cứu và bồi dưỡng trong lĩnh vực quản lý giáo dục
                  </p>
                </div>
              </div>

              {/* ACTION */}
              <div className="mt-8 border-t border-[#EEF2F7] pt-6">
                <Link
                  href="/don-vi/khoa/khoa-hoc-quan-ly"
                  className="inline-flex items-center gap-2 text-[16px] font-semibold text-[#2563EB] transition hover:gap-3"
                >
                  Xem chi tiết
                  <ChevronRight className="h-5 w-5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
