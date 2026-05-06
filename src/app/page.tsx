"use client";
import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";

import {
  Building2,
  GraduationCap,
  Users,
  Handshake,
  Eye,
  Target,
  Gem,
  BookOpen,
  BriefcaseBusiness,
  MonitorPlay,
  Globe,
} from "lucide-react";
import { newsList, eventList } from "@/src/data/news";

type StatCardProps = {
  value: string;
  label: string;
  icon: ReactNode;
  labelClassName?: string;
};

function StatCard({ value, label, icon, labelClassName = "" }: StatCardProps) {
  return (
    <div className="flex h-full flex-col items-center rounded-2xl border border-[#E5E7EB] bg-white px-6 py-6 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md">
      <div className="mx-auto mb-5 flex h-18.5 w-18.5 items-center justify-center rounded-full bg-[#EEF2FF]">
        <div className="flex h-13 w-13 items-center justify-center rounded-full bg-[#1E48A8] text-white shadow-sm">
          {icon}
        </div>
      </div>

      <div className="whitespace-nowrap text-[20px] font-extrabold leading-none text-[#1E3A8A]">
        {value}
      </div>

      <p
        className={`mx-auto mt-3 max-w-55 text-center text-[14px] leading-6 text-[#4B5563] ${labelClassName}`}
      >
        {label}
      </p>
    </div>
  );
}

type CourseCardProps = {
  title: string;
  desc: string;
  icon: ReactNode;
};

function CourseCard({ title, desc, icon }: CourseCardProps) {
  return (
    <div className="flex h-full min-h-97.5 flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md">
      <div className="aspect-16/10 bg-[linear-gradient(135deg,#DCEBFF_0%,#F5F7FB_100%)]" />

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#EEF2FF] text-[#1E3A8A]">
          {icon}
        </div>

        <h3 className="min-h-12 max-w-55 text-[17px] font-extrabold leading-6 tracking-[-0.01em] text-[#1E3A8A]">
          {title}
        </h3>

        <p className="mt-2 text-[14px] leading-7 text-[#4B5563]">{desc}</p>

        <div className="mt-auto pt-5">
          <button className="inline-flex min-h-10 items-center rounded-lg border border-[#D1D5DB] px-4 py-2 text-sm font-semibold text-[#1E3A8A] transition hover:bg-[#F9FAFB]">
            Xem chi tiết →
          </button>
        </div>
      </div>
    </div>
  );
}

type EventCardProps = {
  title: string;
  desc: string;
  date: string;
  slug: string;
  img: string;
};

function EventCard({ title, desc, date, slug, img }: EventCardProps) {
  return (
    <Link
      href={`/tin-tuc/${slug}`}
      className="flex h-full min-h-105 flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md"
    >
      <div className="relative aspect-16/10 overflow-hidden bg-[#EEF2FF]">
        <Image src={img} alt={title} fill className="object-cover" />
        <div className="absolute left-4 top-4 rounded-xl bg-[#FACC15] px-3 py-2 text-center text-xs font-bold text-[#1E3A8A]">
          {date}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="min-h-28 text-[22px] font-bold leading-8 text-[#1E3A8A]">
          {title}
        </h3>

        <p className="mt-2 text-sm leading-7 text-[#6B7280]">{desc}</p>

        <span className="mt-auto pt-5 text-left text-sm font-semibold text-[#1D4ED8]">
          Xem chi tiết →
        </span>
      </div>
    </Link>
  );
}

function NewsListItem({
  title,
  date,
  slug,
  img,
}: {
  title: string;
  date: string;
  slug: string;
  img: string;
}) {
  return (
    <Link
      href={`/tin-tuc/${slug}`}
      className="flex items-start gap-4 border-b border-[#F3F4F6] py-5 transition hover:bg-[#F9FAFB] last:border-b-0"
    >
      <div className="relative h-20 w-32 shrink-0 overflow-hidden rounded-xl bg-[#EEF2FF]">
        <Image src={img} alt={title} fill className="object-cover" />
      </div>

      <div className="min-w-0 flex-1">
        <h4 className="line-clamp-2 text-[16px] font-bold leading-7 text-[#1E3A8A]">
          {title}
        </h4>
        <p className="mt-1 text-sm text-[#9CA3AF]">{date}</p>
      </div>
    </Link>
  );
}

function PartnerSlider() {
  const partners = Array.from({ length: 8 }, () => "/images/LOGO-01.jpg");
  const loopPartners = [...partners, ...partners];

  return (
    <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm">
      <div className="partner-marquee flex w-max gap-4">
        {loopPartners.map((src, index) => (
          <div
            key={index}
            className="flex h-24 w-44 shrink-0 items-center justify-center rounded-xl border border-[#EEF2F7] bg-[#F9FAFB] p-4 transition duration-300 hover:-translate-y-1 hover:shadow-md"
          >
            <div className="relative h-full w-full">
              <Image
                src={src}
                alt={`Đối tác ${index + 1}`}
                fill
                className="object-contain"
              />
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        .partner-marquee {
          animation: partner-marquee 28s linear infinite;
        }

        .partner-marquee:hover {
          animation-play-state: paused;
        }

        @keyframes partner-marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(calc(-50% - 8px));
          }
        }
      `}</style>
    </div>
  );
}

export default function Home() {
  const featuredNews = newsList.slice(0, 4);
  const featuredEvents = eventList.slice(0, 2);

  return (
    <main className="bg-white">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="relative overflow-hidden bg-[#F5F7FB]">
            <div className="absolute inset-0 bg-[linear-gradient(135deg,#DCEBFF_0%,#F8FBFF_100%)]" />
            <div className="absolute inset-y-0 left-0 w-[62%] bg-[linear-gradient(90deg,rgba(15,60,151,0.96)_0%,rgba(24,77,184,0.88)_38%,rgba(24,77,184,0.55)_62%,rgba(24,77,184,0.18)_82%,rgba(24,77,184,0)_100%)]" />
            <div className="absolute bottom-0 right-0 h-14 w-[32%] bg-[#FACC15] [clip-path:polygon(18%_100%,100%_100%,100%_0)]" />

            <div className="relative z-10 grid items-center gap-8 px-6 py-12 lg:grid-cols-[0.95fr_1.05fr] lg:px-8 lg:py-14">
              <div className="pt-2 text-white">
                <h1 className="max-w-140 text-[45px] font-extrabold leading-[1.08] tracking-[-0.02em] text-white">
                  Trường Cán bộ quản lý giáo dục TP.Hồ Chí Minh
                </h1>

                <p className="mt-6 max-w-130 text-[17px] leading-8 text-white/85">
                  Đơn vị tiên phong trong đào tạo, bồi dưỡng và nghiên cứu khoa
                  học phục vụ sự phát triển của ngành giáo dục và đội ngũ cán bộ
                  quản lý giáo dục.
                </p>

                <div className="mt-8 flex flex-wrap gap-4">
                  <Link
                    href="/gioi-thieu"
                    className="rounded-xl border border-white/30 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
                  >
                    Tìm hiểu về trường ⓘ
                  </Link>
                </div>
              </div>

              <div className="pl-4">
                <div className="relative aspect-16/10 overflow-hidden rounded-[28px] shadow-lg">
                  <Image
                    src="/images/tin tuc 7/anh_6.jpg"
                    alt="IEMH"
                    fill
                    priority
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DOI NET */}
      <section className="bg-[#F9FAFB] py-14">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <h2 className="mb-8 text-4xl font-bold text-[#1E3A8A]">
            Đôi nét về IEMH
          </h2>

          <div className="grid gap-6 lg:grid-cols-[1.1fr_3fr]">
            <div className="rounded-2xl bg-transparent p-2">
              <div className="flex h-full flex-col">
                <p className="text-base leading-8 text-[#374151]">
                  Trường Cán bộ Quản lý Giáo dục TP.HCM (IEMH) là đơn vị sự
                  nghiệp công lập trực thuộc Sở Giáo dục và Đào tạo TP.HCM,
                  được giao nhiệm vụ đào tạo, bồi dưỡng cán bộ quản lý, giáo
                  viên và viên chức ngành giáo dục, góp phần nâng cao chất lượng
                  nguồn nhân lực và sự phát triển bền vững của nền giáo dục đô
                  thị.
                </p>

                <Link
                  href="/gioi-thieu"
                  className="mt-6 inline-flex w-fit rounded-xl bg-[#1E3A8A] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#16327A]"
                >
                  Tìm hiểu thêm →
                </Link>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4 xl:items-stretch">
              <StatCard
                value="50+ năm"
                label="Hình thành và phát triển"
                labelClassName="whitespace-nowrap"
                icon={<Building2 className="h-6 w-6 stroke-[2.2]" />}
              />
              <StatCard
                value="10.000+"
                label="Học viên đã tham gia đào tạo, bồi dưỡng"
                icon={<GraduationCap className="h-6 w-6 stroke-[2.2]" />}
              />
              <StatCard
                value="200+"
                label="Giảng viên, chuyên gia và nhà quản lý giàu kinh nghiệm"
                icon={<Users className="h-6 w-6 stroke-[2.2]" />}
              />
              <StatCard
                value="Đồng hành"
                label="Cùng sự phát triển của ngành giáo dục"
                icon={<Handshake className="h-6 w-6 stroke-[2.2]" />}
              />
            </div>
          </div>
        </div>
      </section>

      {/* TAM NHIN */}
      <section className="bg-[#F5F7FB] pb-12">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="rounded-3xl border border-[#E5E7EB] bg-white px-6 py-6 shadow-sm md:px-8 md:py-7">
            <div className="mb-6">
              <div className="mb-3 h-1 w-12 rounded-full bg-[#F59E0B]" />
              <h2 className="text-[28px] font-extrabold tracking-[-0.02em] text-[#1E3A8A] md:text-[30px]">
                Tầm nhìn – Sứ mệnh – Giá trị cốt lõi
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-3 md:gap-0">
              <div className="md:border-r md:border-[#E5E7EB] md:pr-8">
                <div className="flex items-start gap-5">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] text-[#1E3A8A]">
                    <Eye className="h-7 w-7 stroke-[2.2]" />
                  </div>

                  <div>
                    <h3 className="text-[18px] font-extrabold text-[#1E3A8A]">
                      Tầm nhìn
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.8] text-[#4B5563]">
                      Trở thành trung tâm đào tạo, bồi dưỡng và nghiên cứu khoa
                      học uy tín hàng đầu trong lĩnh vực quản lý giáo dục ở Việt
                      Nam, hội nhập khu vực và quốc tế.
                    </p>
                  </div>
                </div>
              </div>

              <div className="md:border-r md:border-[#E5E7EB] md:px-8">
                <div className="flex items-start gap-5">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] text-[#1E3A8A]">
                    <Target className="h-7 w-7 stroke-[2.2]" />
                  </div>

                  <div>
                    <h3 className="text-[18px] font-extrabold text-[#1E3A8A]">
                      Sứ mệnh
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.8] text-[#4B5563]">
                      Nâng cao năng lực đội ngũ cán bộ quản lý, giáo viên và
                      viên chức ngành giáo dục thông qua các chương trình đào
                      tạo, bồi dưỡng chất lượng, thiết thực, hiệu quả.
                    </p>
                  </div>
                </div>
              </div>

              <div className="md:pl-8">
                <div className="flex items-start gap-5">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] text-[#1E3A8A]">
                    <Gem className="h-7 w-7 stroke-[2.2]" />
                  </div>

                  <div>
                    <h3 className="text-[18px] font-extrabold text-[#1E3A8A]">
                      Giá trị cốt lõi
                    </h3>

                    <ul className="mt-2 space-y-2 text-[14px] leading-7 text-[#4B5563]">
                      <li className="flex items-start gap-2">
                        <span className="mt-2 h-2 w-2 rounded-full bg-[#F59E0B]" />
                        <span>Chất lượng – Uy tín</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="mt-2 h-2 w-2 rounded-full bg-[#F59E0B]" />
                        <span>Đổi mới – Sáng tạo</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="mt-2 h-2 w-2 rounded-full bg-[#F59E0B]" />
                        <span>Trách nhiệm – Tận tâm</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="mt-2 h-2 w-2 rounded-full bg-[#F59E0B]" />
                        <span>Hợp tác – Phát triển</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DAO TAO */}
      <section className="bg-white py-10">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="text-4xl font-bold text-[#1E3A8A]">
              Đào tạo & Bồi dưỡng
            </h2>
            <Link
              href="/dao-tao"
              className="text-sm font-semibold text-[#1D4ED8]"
            >
              Xem tất cả chương trình →
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            <CourseCard
              title="Bồi dưỡng Quản lý giáo dục"
              desc="Các chương trình bồi dưỡng dành cho cán bộ quản lý giáo dục các cấp."
              icon={<BookOpen className="h-5 w-5 stroke-[2.2]" />}
            />
            <CourseCard
              title="Nghiệp vụ Sư phạm"
              desc="Bồi dưỡng kỹ năng, nghiệp vụ chuyên môn cho giáo viên và viên chức ngành giáo dục."
              icon={<BriefcaseBusiness className="h-5 w-5 stroke-[2.2]" />}
            />
            <CourseCard
              title="Chức danh Nghề nghiệp"
              desc="Chương trình bồi dưỡng tiêu chuẩn chức danh nghề nghiệp trong ngành giáo dục."
              icon={<MonitorPlay className="h-5 w-5 stroke-[2.2]" />}
            />
            <CourseCard
              title="Ngoại ngữ - Tin học"
              desc="Các khóa học ngoại ngữ, tin học phục vụ công tác chuyên môn và quản lý."
              icon={<Globe className="h-5 w-5 stroke-[2.2]" />}
            />
          </div>
        </div>
      </section>

      {/* SU KIEN + TIN TUC */}
      <section className="bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="flex flex-col">
              <div className="mb-6 flex min-h-16 items-start justify-between">
                <h2 className="text-4xl font-bold leading-tight text-[#1E3A8A]">
                  Sự kiện nổi bật
                </h2>
                <Link
                  href="/tin-tuc/danh-sach"
                  className="pt-2 text-sm font-semibold text-[#1D4ED8]"
                >
                  Xem tất cả →
                </Link>
              </div>

              <div className="grid flex-1 gap-6 md:grid-cols-2">
                <EventCard
                  title={featuredEvents[0].title}
                  desc="Lễ kỷ niệm trọng đại đánh dấu chặng đường 50 năm xây dựng, phát triển và cống hiến của Nhà trường cho sự nghiệp giáo dục."
                  date={featuredEvents[0].date}
                  slug={featuredEvents[0].slug}
                  img={featuredEvents[0].img}
                />
                <EventCard
                  title={featuredEvents[1].title}
                  desc="Hoạt động thể thao sôi nổi, đoàn kết và đầy khí thế trong chuỗi sự kiện chào mừng 50 năm thành lập Trường."
                  date={featuredEvents[1].date}
                  slug={featuredEvents[1].slug}
                  img={featuredEvents[1].img}
                />
              </div>
            </div>

            <div className="flex flex-col">
              <div className="mb-6 flex min-h-16 items-start justify-between">
                <h2 className="text-4xl font-bold leading-tight text-[#1E3A8A]">
                  Tin tức - Hoạt động
                </h2>
                <Link
                  href="/tin-tuc/danh-sach"
                  className="pt-2 text-sm font-semibold text-[#1D4ED8]"
                >
                  Xem tất cả →
                </Link>
              </div>

              <div className="flex-1 rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-sm">
                {featuredNews.map((item) => (
                  <NewsListItem
                    key={item.slug}
                    title={item.title}
                    date={item.date}
                    slug={item.slug}
                    img={item.img}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DOI TAC */}
      <section className="bg-white py-10">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <h2 className="mb-8 text-4xl font-bold text-[#1E3A8A]">
            Đối tác tiêu biểu
          </h2>

          <PartnerSlider />
        </div>
      </section>
    </main>
  );
}