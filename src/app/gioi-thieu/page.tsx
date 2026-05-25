"use client";

import Link from "next/link";
import {
  History,
  Target,
  Users,
  Network,
  ChevronRight,
} from "lucide-react";
import PageHero from "@/src/components/Pagehero";

type FeatureCardProps = {
  title: string;
  desc: string;
  href: string;
  icon: React.ReactNode;
};

function FeatureCard({ title, desc, href, icon }: FeatureCardProps) {
  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] border-t-[4px] border-t-[#bf1e2e] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#bf1e2e] hover:shadow-lg lg:p-8">
      <div className="mb-5 flex items-center gap-4">
        {/* Vòng tròn nền Vàng nhạt, Icon Xanh -> Hover Icon Đỏ */}
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#fecc4f]/30 text-[#283890] transition-colors duration-300 group-hover:bg-[#fecc4f]/50 group-hover:text-[#bf1e2e]">
          {icon}
        </div>
        {/* Tiêu đề to rõ */}
        <h3 className="text-[20px] font-extrabold text-[#283890] transition-colors duration-300 group-hover:text-[#bf1e2e] lg:text-[22px]">
          {title}
        </h3>
      </div>

      <p className="flex-1 text-[16px] leading-[1.7] text-[#4B5563]">
        {desc}
      </p>

      <div className="mt-6 border-t border-[#F3F4F6] pt-6">
        {/* Nút bấm đồng bộ màu đỏ */}
        <Link
          href={href}
          className="inline-flex w-fit items-center gap-2 rounded-xl bg-[#bf1e2e] px-5 py-2.5 text-[15px] font-bold text-white transition hover:bg-[#9e1826]"
        >
          Tìm hiểu thêm
          <ChevronRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}

export default function GioiThieuPage() {
  return (
    <main className="bg-white">
      <PageHero
        title="Giới thiệu về Trường"
        description="Tìm hiểu về Trường Cán Bộ Quản Lý Giáo Dục, đơn vị đào tạo và bồi dưỡng hàng đầu dành cho cán bộ quản lý giáo dục tại Thành phố Hồ Chí Minh."
        breadcrumbs={[
          { label: "Trang chủ", href: "/" },
          { label: "Giới thiệu" },
        ]}
      />

      {/* TỔNG QUAN */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 md:px-6 lg:px-8">
          {/* Tiêu đề đồng bộ trang chủ */}
          <div className="mb-10">
            <h2 className="border-l-4 border-[#bf1e2e] pl-5 text-[32px] font-black text-[#283890] lg:text-[36px] xl:text-[40px]">
              Tổng quan
            </h2>
          </div>

          <div className="overflow-hidden rounded-[32px] border border-[#E5E7EB] bg-white shadow-lg">
            <div className="grid lg:grid-cols-[1fr_1.2fr]">
              {/* IMAGE (Có thể thay bằng thẻ Image thật) */}
              <div className="relative h-96 w-full overflow-hidden bg-[#2a4d9c] lg:h-full">
                <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(40,56,144,0.9),rgba(26,59,133,1))]" />
                {/* Trang trí hình khối */}
                <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-[#bf1e2e] opacity-20 blur-3xl" />
                <div className="absolute -right-10 top-10 h-32 w-32 rounded-full bg-[#fecc4f] opacity-20 blur-2xl" />
              </div>

              {/* CONTENT */}
              <div className="flex flex-col justify-center p-8 md:p-12 lg:p-14">
                <h3 className="text-[28px] font-black leading-[1.2] tracking-tight text-[#283890] lg:text-[32px]">
                  TRƯỜNG CÁN BỘ QUẢN LÝ GIÁO DỤC
                  <br />
                  <span className="text-[#bf1e2e]">TP. HỒ CHÍ MINH</span>
                </h3>

                <p className="mt-6 text-[16px] leading-[1.8] text-[#4B5563] lg:text-[18px]">
                  Trường Cán Bộ Quản Lý Giáo Dục TP.HCM là đơn vị đào tạo và bồi
                  dưỡng hàng đầu cho cán bộ quản lý giáo dục tại Thành phố Hồ
                  Chí Minh từ năm 1976, đã đào tạo hơn 100.000 lượt cán bộ, giáo
                  viên nâng cao năng lực quản lý giáo dục.
                </p>

                {/* Box highlight thông tin */}
                <div className="mt-10 rounded-2xl border-l-4 border-l-[#fecc4f] bg-[#f8f9fa] px-8 py-6">
                  <div className="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
                    <div className="grid flex-1 gap-6 md:grid-cols-2 xl:items-center">
                      {/* cột trái */}
                      <div className="min-w-0">
                        <p className="text-[16px] font-bold text-[#283890] lg:text-[18px]">
                          Thành lập năm{" "}
                          <span className="text-[24px] font-black text-[#bf1e2e]">
                            1976
                          </span>
                        </p>

                        <p className="mt-2 text-[15px] leading-[1.6] text-[#6B7280]">
                          7-9 Nguyễn Bỉnh Khiêm,
                          <br />
                          P. Bến Nghé, Quận 1, TP.HCM
                        </p>
                      </div>

                      {/* cột phải */}
                      <div className="min-w-0 border-t border-[#E5E7EB] pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0">
                        <p className="text-[16px] font-bold text-[#283890] lg:text-[18px]">
                          <span className="text-[24px] font-black text-[#bf1e2e]">
                            50+
                          </span>{" "}
                          năm phát triển
                        </p>

                        <p className="mt-2 text-[15px] leading-[1.6] text-[#6B7280]">
                          Luôn tiên phong đổi mới nội dung và phương pháp đào tạo.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* FEATURE CARDS */}
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:gap-8">
            <FeatureCard
              title="Lịch sử hình thành"
              desc="Các cột mốc quan trọng trong quá trình phát triển của trường suốt chặng đường hơn 50 năm."
              href="/gioi-thieu/lich-su"
              icon={<History className="h-7 w-7 stroke-[2]" />}
            />

            <FeatureCard
              title="Tầm nhìn - Sứ mệnh"
              desc="Định hướng phát triển, sứ mệnh và các giá trị cốt lõi làm nền tảng cho mọi hoạt động của IEMH."
              href="/gioi-thieu/tam-nhin-su-menh"
              icon={<Target className="h-7 w-7 stroke-[2]" />}
            />

            <FeatureCard
              title="Ban lãnh đạo"
              desc="Thông tin và giới thiệu đội ngũ lãnh đạo giàu kinh nghiệm của Trường Cán Bộ Quản Lý Giáo Dục."
              href="/gioi-thieu/ban-lanh-dao"
              icon={<Users className="h-7 w-7 stroke-[2]" />}
            />

            <FeatureCard
              title="Cơ cấu tổ chức"
              desc="Sơ đồ tổ chức chi tiết và hệ thống các phòng ban, khoa, trung tâm chuyên môn của trường."
              href="/gioi-thieu/co-cau-to-chuc"
              icon={<Network className="h-7 w-7 stroke-[2]" />}
            />
          </div>
        </div>
      </section>

      {/* CTA CUỐI - CHUYỂN SANG NỀN ĐẬM ĐỂ TẠO ĐIỂM NHẤN MẠNH MẼ */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 md:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[32px] bg-[#283890] shadow-2xl">
            {/* Họa tiết nền */}
            <div className="absolute right-0 top-0 h-full w-[40%] bg-[#bf1e2e] [clip-path:polygon(20%_0,100%_0,100%_100%,0%_100%)] opacity-90" />
            <div className="absolute bottom-0 left-0 h-[15px] w-[30%] bg-[#fecc4f]" />

            <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[1fr_0.8fr]">
              <div className="p-8 md:p-12 lg:p-16">
                <span className="mb-4 inline-block rounded-md bg-[#fecc4f] px-3 py-1 text-[13px] font-extrabold uppercase tracking-widest text-[#283890]">
                  Khởi đầu tương lai
                </span>
                
                <h2 className="text-[32px] font-black leading-[1.2] tracking-tight text-white md:text-[36px] lg:text-[44px]">
                  Tìm hiểu chương trình đào tạo
                </h2>

                <p className="mt-5 max-w-2xl text-[16px] leading-[1.8] text-white/80 lg:text-[18px]">
                  Khám phá các chương trình đào tạo và bồi dưỡng linh hoạt tại
                  Trường Cán Bộ Quản Lý Giáo Dục. Nơi cung cấp kiến thức và kỹ
                  năng quản lý giáo dục hàng đầu tại TP.HCM.
                </p>

                <div className="mt-8">
                  <Link
                    href="/dao-tao"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#fecc4f] px-8 py-4 text-[16px] font-extrabold text-[#283890] transition hover:bg-[#e6b541] hover:-translate-y-1 shadow-lg"
                  >
                    Xem khóa học
                    <ChevronRight className="h-5 w-5" />
                  </Link>
                </div>
              </div>
              
              {/* Hình ảnh bên phải (Có thể thay bằng Image sau) */}
              <div className="hidden h-full min-h-[300px] w-full bg-black/20 lg:block">
                 <div className="h-full w-full bg-[url('/images/tin-tuc-7/anh_6.jpg')] bg-cover bg-center mix-blend-overlay opacity-50" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}