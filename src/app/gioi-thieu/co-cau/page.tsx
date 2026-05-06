import Link from "next/link";
import { GraduationCap, Building2, Briefcase } from "lucide-react";

export default function CoCauPage() {
  return (
    <main className="bg-[#F8FAFC]">
      {/* HERO */}
      <section className="border-b border-[#E5E7EB] bg-[linear-gradient(180deg,#F7F8FD_0%,#EEF2FF_100%)]">
        <div className="mx-auto max-w-7xl px-4 py-5 md:px-6">
          <div className="text-sm text-[#6B7280]">
            <Link href="/">Trang chủ</Link>
            <span className="mx-2">›</span>
            <Link href="/gioi-thieu">Giới thiệu</Link>
            <span className="mx-2">›</span>
            <span className="font-semibold text-[#1E3A8A]">Cơ cấu tổ chức</span>
          </div>

          <div className="py-14 text-center">
            <h1 className="text-[40px] font-extrabold text-[#1E3A8A] md:text-[52px]">
              CƠ CẤU TỔ CHỨC
            </h1>
            <p className="mt-4 text-[18px] text-[#6B7280]">
              Cơ cấu tổ chức và các đơn vị trực thuộc Nhà trường
            </p>
          </div>
        </div>
      </section>

      {/* ORG CHART */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="rounded-[28px] border border-[#E5E7EB] bg-white p-8 shadow-sm md:p-12">
            {/* DESKTOP */}
            <div className="hidden lg:block">
              <div className="relative mx-auto max-w-305">
                {/* TOP NODE */}
                <div className="flex justify-center">
                  <div className="w-90 rounded-2xl border border-[#A5B4FC] bg-[#EEF2FF] px-8 py-5 text-center shadow-sm">
                    <h3 className="text-[20px] font-extrabold text-[#1E3A8A]">
                      BAN GIÁM HIỆU
                    </h3>
                    <p className="mt-2 text-[14px] text-[#4B5563]">
                      Hiệu trưởng – Phó Hiệu trưởng
                    </p>
                  </div>
                </div>

                {/* LINE SYSTEM */}
                <div className="relative h-32">
                  <svg
                    className="absolute inset-0 h-full w-full"
                    viewBox="0 0 1200 128"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    {/* line dọc từ node trên xuống */}
                    <line
                      x1="600"
                      y1="0"
                      x2="600"
                      y2="56"
                      stroke="#CBD5F5"
                      strokeWidth="2"
                    />

                    {/* line ngang */}
                    <line
                      x1="180"
                      y1="64"
                      x2="1020"
                      y2="64"
                      stroke="#CBD5F5"
                      strokeWidth="2"
                    />

                    {/* dots */}
                    <circle cx="180" cy="64" r="8" fill="#F59E0B" />
                    <circle cx="600" cy="64" r="8" fill="#F59E0B" />
                    <circle cx="1020" cy="64" r="8" fill="#F59E0B" />

                    {/* line dọc xuống card */}
                    <line
                      x1="180"
                      y1="72"
                      x2="180"
                      y2="124"
                      stroke="#CBD5F5"
                      strokeWidth="2"
                    />
                    <line
                      x1="600"
                      y1="72"
                      x2="600"
                      y2="124"
                      stroke="#CBD5F5"
                      strokeWidth="2"
                    />
                    <line
                      x1="1020"
                      y1="72"
                      x2="1020"
                      y2="124"
                      stroke="#CBD5F5"
                      strokeWidth="2"
                    />
                  </svg>
                </div>

                {/* 3 CARD */}
                <div className="grid grid-cols-3 gap-10 -mt-1">
                  {/* PHÒNG BAN */}
                  <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-sm">
                    <div className="flex items-center justify-center gap-2 rounded-t-2xl bg-[#FFF4DD] px-5 py-4">
                      <Briefcase className="h-4 w-4 text-[#F59E0B]" />
                      <h4 className="whitespace-nowrap text-center text-[16px] font-bold text-[#8B6A2B]">
                        PHÒNG BAN
                      </h4>
                    </div>

                    <div className="space-y-3 px-5 py-5 text-[14px] leading-8 text-[#4B5563]">
                      <p>• Phòng Tổ chức hành chính</p>
                      <p>• Phòng Quản lý đào tạo và Khoa học công nghệ</p>
                      <p>• Phòng Tài chính quản trị</p>
                    </div>
                  </div>

                  {/* KHOA */}
                  <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-sm">
                    <div className="flex items-center justify-center gap-2 rounded-t-2xl bg-[#FFF4DD] px-5 py-4">
                      <GraduationCap className="h-4 w-4 text-[#F59E0B]" />
                      <h4 className="whitespace-nowrap text-[16px] font-bold text-[#8B6A2B]">
                        KHOA
                      </h4>
                    </div>

                    <div className="space-y-3 px-5 py-5 text-[14px] leading-8 text-[#4B5563]">
                      <p>• Khoa Khoa học giáo dục</p>
                    </div>
                  </div>

                  {/* TRUNG TÂM */}
                  <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-sm">
                    <div className="flex items-center justify-center gap-2 rounded-t-2xl bg-[#FFF4DD] px-5 py-4">
                      <Building2 className="h-4 w-4 text-[#F59E0B]" />
                      <h4 className="whitespace-nowrap text-[16px] font-bold text-[#8B6A2B]">
                        TRUNG TÂM
                      </h4>
                    </div>

                    <div className="space-y-3 px-5 py-5 text-[14px] leading-8 text-[#4B5563]">
                      <p>• Trung tâm ngoại ngữ, tin học và hợp tác quốc tế</p>
                      <p>• Trung tâm đào tạo và tư vấn giáo dục</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* MOBILE / TABLET */}
            <div className="space-y-6 lg:hidden">
              <div className="rounded-2xl border border-[#A5B4FC] bg-[#EEF2FF] px-6 py-4 text-center shadow-sm">
                <h3 className="text-[20px] font-extrabold text-[#1E3A8A]">
                  BAN GIÁM HIỆU
                </h3>
                <p className="mt-2 text-[14px] text-[#4B5563]">
                  Hiệu trưởng – Phó Hiệu trưởng
                </p>
              </div>

              <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-sm">
                <div className="flex items-center justify-center gap-2 rounded-t-2xl bg-[#FFF4DD] px-5 py-4">
                  <Briefcase className="h-4 w-4 text-[#F59E0B]" />
                  <h4 className="whitespace-nowrap text-center text-[16px] font-bold text-[#8B6A2B]">
                    PHÒNG BAN
                  </h4>
                </div>
                <div className="space-y-3 px-5 py-5 text-[14px] leading-8 text-[#4B5563]">
                  <p>• Phòng Tổ chức hành chính</p>
                  <p>• Phòng Quản lý đào tạo và Khoa học công nghệ</p>
                  <p>• Phòng Tài chính quản trị</p>
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-sm">
                <div className="flex items-center justify-center gap-2 rounded-t-2xl bg-[#FFF4DD] px-5 py-4">
                  <GraduationCap className="h-4 w-4 text-[#F59E0B]" />
                  <h4 className="whitespace-nowrap text-[16px] font-bold text-[#8B6A2B]">
                    KHOA
                  </h4>
                </div>
                <div className="space-y-3 px-5 py-5 text-[14px] leading-8 text-[#4B5563]">
                  <p>• Khoa Khoa học giáo dục</p>
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-sm">
                <div className="flex items-center justify-center gap-2 rounded-t-2xl bg-[#FFF4DD] px-5 py-4">
                  <Building2 className="h-4 w-4 text-[#F59E0B]" />
                  <h4 className="whitespace-nowrap text-[16px] font-bold text-[#8B6A2B]">
                    TRUNG TÂM
                  </h4>
                </div>
                <div className="space-y-3 px-5 py-5 text-[14px] leading-8 text-[#4B5563]">
                  <p>• Trung tâm ngoại ngữ, tin học và hợp tác quốc tế</p>
                  <p>• Trung tâm đào tạo và tư vấn giáo dục</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
