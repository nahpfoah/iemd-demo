"use client";

import Link from "next/link";
import Image from "next/image";
import { History, Target, Users, Network, ChevronRight, Home } from "lucide-react";

type FeatureCardProps = {
  title: string;
  desc: string;
  href: string;
  icon: React.ReactNode;
};

function FeatureCard({ title, desc, href, icon }: FeatureCardProps) {
  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 border-t-[4px] border-t-[#bf1e2e] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#bf1e2e] hover:shadow-lg md:p-8">
      <div className="mb-5 flex items-center gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#fecc4f]/30 text-[#283890] transition-colors duration-300 group-hover:bg-[#bf1e2e] group-hover:text-white">
          {icon}
        </div>
        <h3 className="text-[20px] font-bold uppercase tracking-tight text-[#283890] transition-colors duration-300 group-hover:text-[#bf1e2e] lg:text-[22px]">
          {title}
        </h3>
      </div>

      <p className="flex-1 text-[15px] leading-relaxed text-[#4B5563] lg:text-[16px]">
        {desc}
      </p>

      <div className="mt-6 border-t border-gray-100 pt-6">
        <Link
          href={href}
          className="inline-flex w-fit items-center gap-2 rounded-xl bg-[#bf1e2e] px-5 py-2.5 text-[14px] font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#9e1826] hover:shadow-md"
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
      {/* THANH BREADCRUMB - GIỐNG TRANG ĐÀO TẠO */}
      <div className="border-b border-gray-100 bg-[#F8FAFC] py-3 md:py-4">
        <div className="mx-auto max-w-[1440px] px-4 md:px-6 lg:px-8">
          <nav className="flex text-[14px] text-[#4B5563] md:text-[15px]">
            <ol className="scrollbar-hide flex items-center space-x-1.5 overflow-x-auto whitespace-nowrap md:space-x-2">
              <li>
                <Link href="/" className="flex items-center transition-colors hover:text-[#283890]">
                  <Home className="mb-0.5 mr-1.5 h-4 w-4" />
                  Trang chủ
                </Link>
              </li>
              <li><ChevronRight className="h-4 w-4 text-gray-400" /></li>
              <li className="font-semibold text-[#bf1e2e]">Giới thiệu</li>
            </ol>
          </nav>
        </div>
      </div>

      <article className="mx-auto max-w-[1440px] px-4 py-10 md:px-6 lg:px-8 lg:py-16">
        
        {/* TIÊU ĐỀ TRANG - GIỐNG TRANG ĐÀO TẠO */}
        <div className="mb-10 lg:mb-14">
          <h2 className="text-[22px] font-bold uppercase tracking-tight text-[#283890] md:text-[26px]">
            Giới thiệu về trường
          </h2>
          <div className="mt-3 h-[3px] w-16 bg-[#bf1e2e]"></div>
          <p className="mt-6 max-w-4xl text-[16px] leading-relaxed text-[#4B5563] lg:text-[18px]">
            Tìm hiểu về lịch sử, sứ mệnh và cơ cấu tổ chức của Trường Cán bộ Quản lý Giáo dục Thành phố Hồ Chí Minh - đơn vị tiên phong trong công tác bồi dưỡng cán bộ ngành giáo dục.
          </p>
        </div>

        {/* NỘI DUNG TỔNG QUAN */}
        <div className="overflow-hidden rounded-[32px] border border-gray-200 bg-white shadow-sm">
          <div className="grid lg:grid-cols-2">
            <div className="relative aspect-square w-full overflow-hidden bg-[#F8FAFC] lg:aspect-auto lg:h-full">
              <Image 
                src="/images/tin tuc 7/anh_6.jpg" 
                alt="Trường Cán bộ Quản lý Giáo dục Thành phố Hồ Chí Minh" 
                fill 
                className="object-cover"
                priority
              />
            </div>

            <div className="flex flex-col justify-center p-8 md:p-10 lg:p-12 xl:p-14">
              <h3 className="flex flex-col font-black uppercase leading-[1.3] tracking-tight text-[#283890]">
                <span className="whitespace-nowrap text-[20px] sm:text-[24px] lg:text-[26px] xl:text-[32px]">
                  TRƯỜNG CÁN BỘ QUẢN LÝ GIÁO DỤC
                </span>
                <span className="whitespace-nowrap text-[20px] sm:text-[24px] lg:text-[26px] xl:text-[32px]">
                  THÀNH PHỐ HỒ CHÍ MINH
                </span>
              </h3>

              <p className="mt-6 text-[15px] leading-relaxed text-[#4B5563] lg:text-[15px]">
                Trường Cán Bộ Quản Lý Giáo Dục Thành phố Hồ Chí Minh là đơn vị đào tạo và bồi
                dưỡng hàng đầu cho cán bộ quản lý giáo dục từ năm 1976, đã đào tạo hơn 10.000 lượt cán bộ, giáo
                viên nâng cao năng lực quản lý giáo dục.
              </p>

              <div className="mt-8 rounded-2xl border-l-[4px] border-l-[#fecc4f] bg-[#F8FAFC] px-6 py-6">
                <div className="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
                  <div className="grid flex-1 gap-6 md:grid-cols-2 xl:items-start">
                    <div className="min-w-0">
                      <p className="text-[15px] font-bold text-[#283890]">
                        Thành lập năm{" "}
                        <span className="text-[22px] font-black text-[#bf1e2e]">
                          1976
                        </span>
                      </p>
                      <p className="mt-2 text-[14px] leading-relaxed text-[#6B7280]">
                        7-9 Nguyễn Bỉnh Khiêm,
                        <br />
                        P. Bến Nghé, Quận 1, TP. Hồ Chí Minh
                      </p>
                    </div>

                    <div className="min-w-0 border-t border-gray-200 pt-6 md:border-l md:border-t-0 md:pl-6 md:pt-0">
                      <p className="text-[15px] font-bold text-[#283890]">
                        <span className="text-[22px] font-black text-[#bf1e2e]">
                          50+
                        </span>{" "}
                        năm phát triển
                      </p>
                      <p className="mt-2 text-[14px] leading-relaxed text-[#6B7280]">
                        Luôn tiên phong đổi mới nội dung và phương pháp đào tạo.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CÁC THẺ CARD CHUYÊN MỤC */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:gap-8 xl:mt-12">
          <FeatureCard
            title="Lịch sử hình thành"
            desc="Các cột mốc quan trọng trong quá trình phát triển của trường suốt chặng đường hơn 50 năm."
            href="/gioi-thieu/lich-su"
            icon={<History className="h-7 w-7 stroke-[2]" />}
          />

          <FeatureCard
            title="Tầm nhìn - Sứ mệnh"
            desc="Định hướng phát triển, sứ mệnh và các giá trị cốt lõi làm nền tảng cho mọi hoạt động."
            href="/gioi-thieu/tam-nhin"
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
            href="/gioi-thieu/co-cau"
            icon={<Network className="h-7 w-7 stroke-[2]" />}
          />
        </div>
      </article>

      {/* BANNER KÊU GỌI HÀNH ĐỘNG BÊN DƯỚI */}
      <section className="pb-16 lg:pb-24">
        <div className="mx-auto max-w-[1440px] px-4 md:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[32px] bg-[#283890] shadow-2xl">
            <div className="absolute right-0 top-0 z-0 h-full w-[40%] bg-[#bf1e2e] opacity-90 [clip-path:polygon(20%_0,100%_0,100%_100%,0%_100%)]" />
            <div className="absolute bottom-0 left-0 z-0 h-[15px] w-[30%] bg-[#fecc4f]" />

            <div className="relative z-10 grid items-stretch lg:grid-cols-[1.3fr_1fr]">
              <div className="flex flex-col justify-center p-8 md:p-12 lg:py-16 lg:pl-16 lg:pr-8">
                
                <h2 className="whitespace-nowrap text-[26px] font-black uppercase tracking-tight text-white md:text-[32px] lg:text-[36px] xl:text-[40px]">
                  TÌM HIỂU CHƯƠNG TRÌNH ĐÀO TẠO
                </h2>

                <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-white/90 lg:text-[16px]">
                  Khám phá các chương trình đào tạo và bồi dưỡng linh hoạt tại
                  Trường Cán Bộ Quản Lý Giáo Dục Thành phố Hồ Chí Minh. Nơi cung cấp kiến thức và kỹ
                  năng quản lý giáo dục hàng đầu.
                </p>

                <div className="mt-8">
                  <Link
                    href="/dao-tao"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#fecc4f] px-8 py-4 text-[15px] font-bold uppercase text-[#283890] shadow-lg transition hover:-translate-y-1 hover:bg-white"
                  >
                    Xem khóa học
                    <ChevronRight className="h-5 w-5" />
                  </Link>
                </div>
              </div>
              
              <div className="relative hidden h-full min-h-[400px] w-full lg:block [clip-path:polygon(15%_0,100%_0,100%_100%,0%_100%)]">
                <Image 
                  src="/images/tin tuc 7/anh_6.jpg" 
                  alt="Đào tạo" 
                  fill 
                  className="object-cover"
                />
                <div className="absolute inset-y-0 left-0 w-2 bg-[#bf1e2e]" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}