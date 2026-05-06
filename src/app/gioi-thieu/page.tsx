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
    <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EEF2FF] text-[#1E3A8A]">
          {icon}
        </div>
        <h3 className="text-[18px] font-extrabold text-[#1E3A8A]">{title}</h3>
      </div>

      <p className="min-h-14 text-[14px] leading-7 text-[#4B5563]">{desc}</p>

      <div className="mt-6 border-t border-[#F3F4F6] pt-4">
        <Link
          href={href}
          className="inline-flex items-center gap-2 rounded-lg border border-[#D1D5DB] px-4 py-2 text-sm font-semibold text-[#1E3A8A] transition hover:bg-[#F9FAFB]"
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
    <main className="bg-[#F8FAFC]">
      <PageHero
        title="Giới thiệu về Trường"
        description="Tìm hiểu về Trường Cán Bộ Quản Lý Giáo Dục, đơn vị đào tạo và bồi dưỡng hàng đầu dành cho cán bộ quản lý giáo dục tại Thành phố Hồ Chí Minh."
        breadcrumbs={[
          { label: "Trang chủ", href: "/" },
          { label: "Giới thiệu" },
        ]}
      />

      {/* TỔNG QUAN */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="mb-8 flex items-center gap-4">
            <h2 className="text-[40px] font-extrabold text-[#1E3A8A]">
              Tổng quan
            </h2>
            <div className="h-px flex-1 bg-[#E5E7EB]" />
          </div>

          <div className="overflow-hidden rounded-3xl border border-[#E5E7EB] bg-white shadow-sm">
            <div className="grid lg:grid-cols-[0.95fr_1.15fr]">
              {/* IMAGE */}
              <div className="relative h-90 w-full overflow-hidden lg:h-full">
                <div className="absolute inset-0 bg-[linear-gradient(135deg,#DCEBFF_0%,#F5F7FB_100%)]" />
                <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(30,58,138,0.05),transparent)]" />
              </div>

              {/* CONTENT */}
              <div className="flex flex-col justify-center p-8 md:p-10">
                <h3 className="max-w-175 text-[30px] font-extrabold leading-[1.2] tracking-[-0.02em] text-[#1E3A8A]">
                  TRƯỜNG CÁN BỘ QUẢN LÝ GIÁO DỤC
                  <br />
                  TP. HỒ CHÍ MINH
                </h3>

                <p className="mt-6 max-w-180 text-[16px] leading-8 text-[#4B5563]">
                  Trường Cán Bộ Quản Lý Giáo Dục TP.HCM là đơn vị đào tạo và bồi
                  dưỡng hàng đầu cho cán bộ quản lý giáo dục tại Thành phố Hồ
                  Chí Minh từ năm 1976, đã đào tạo hơn 100.000 lượt cán bộ, giáo
                  viên nâng cao năng lực quản lý giáo dục.
                </p>

                <div className="mt-8 rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] px-6 py-5">
                  <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
                    <div className="grid flex-1 gap-5 md:grid-cols-2 xl:items-center">
                      {/* cột trái */}
                      <div className="min-w-0">
                        <p className="text-[16px] font-bold text-[#1E3A8A]">
                          Thành lập năm{" "}
                          <span className="text-[18px] font-extrabold text-[#F59E0B]">
                            1976
                          </span>
                        </p>

                        <p className="mt-2 text-[13px] leading-6 text-[#6B7280]">
                          7-9 Nguyễn Bỉnh Khiêm,
                          <br />
                          P. Bến Nghé, Quận 1, TP.HCM
                        </p>
                      </div>

                      {/* cột phải */}
                      <div className="min-w-0 border-t border-[#E5E7EB] pt-5 md:border-l md:border-t-0 md:pl-6 md:pt-0">
                        <p className="text-[16px] font-bold text-[#1E3A8A]">
                          <span className="text-[18px] font-extrabold text-[#F59E0B]">
                            50+
                          </span>{" "}
                          năm đào tạo & phát triển
                        </p>

                        <p className="mt-2 text-[13px] leading-6 text-[#6B7280]">
                          Luôn tiên phong đổi mới nội dung và phương pháp đào
                          tạo.
                        </p>
                      </div>
                    </div>

                    {/* nút */}
                    <div className="xl:shrink-0">
                      <button className="w-full rounded-xl bg-[#F59E0B] px-5 py-3 text-[14px] font-semibold text-white transition hover:opacity-90 xl:w-auto">
                        Tìm hiểu thêm →
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* FEATURE CARDS */}
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <FeatureCard
              title="Lịch sử hình thành"
              desc="Các cột mốc quan trọng trong quá trình phát triển của trường."
              href="/gioi-thieu/lich-su"
              icon={<History className="h-6 w-6 stroke-[2.2]" />}
            />

            <FeatureCard
              title="Tầm nhìn - Sứ mệnh - Giá trị cốt lõi"
              desc="Định hướng phát triển, sứ mệnh và các giá trị cốt lõi của IEMH."
              href="/gioi-thieu/tam-nhin-su-menh"
              icon={<Target className="h-6 w-6 stroke-[2.2]" />}
            />

            <FeatureCard
              title="Ban lãnh đạo"
              desc="Thông tin và giới thiệu đội ngũ lãnh đạo của Trường Cán Bộ Quản Lý Giáo Dục."
              href="/gioi-thieu/ban-lanh-dao"
              icon={<Users className="h-6 w-6 stroke-[2.2]" />}
            />

            <FeatureCard
              title="Cơ cấu tổ chức"
              desc="Sơ đồ tổ chức và các phòng ban, khoa, trung tâm của trường."
              href="/gioi-thieu/co-cau-to-chuc"
              icon={<Network className="h-6 w-6 stroke-[2.2]" />}
            />
          </div>
        </div>
      </section>

      {/* CTA CUỐI */}
      <section className="pb-14">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-sm">
            <div className="grid items-center lg:grid-cols-[0.95fr_1.4fr]">
              <div className="min-h-65 bg-[linear-gradient(135deg,#DCEBFF_0%,#F5F7FB_100%)]" />

              <div className="p-7 md:p-8">
                <h2 className="text-[34px] font-extrabold tracking-[-0.02em] text-[#1E3A8A]">
                  Tìm hiểu chương trình đào tạo
                </h2>

                <p className="mt-4 max-w-3xl text-[16px] leading-8 text-[#4B5563]">
                  Khám phá các chương trình đào tạo và bồi dưỡng linh hoạt tại
                  Trường Cán Bộ Quản Lý Giáo Dục. Nơi cung cấp kiến thức và kỹ
                  năng quản lý giáo dục hàng đầu tại TP.HCM.
                </p>

                <div className="mt-7">
                  <Link
                    href="/dao-tao"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#F59E0B] px-6 py-3 text-[16px] font-semibold text-white transition hover:opacity-90"
                  >
                    Xem khóa học
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}