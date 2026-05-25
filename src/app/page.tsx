"use client";
import { type ReactNode, useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";

import {
  Building2,
  GraduationCap,
  Users,
  BookOpen,
  BriefcaseBusiness,
  MonitorPlay,
  Globe,
  ChevronLeft,
  ChevronRight,
  Star,
} from "lucide-react";
import { newsList, eventList } from "@/src/data/news";

// ==========================================
// COMPONENT 1: HERO SLIDER FULL WIDTH
// ==========================================
const heroSlides = [
  {
    id: 1,
    img: "/images/tin tuc 7/anh_6.jpg",
    alt: "Banner 1",
  },
  {
    id: 2,
    img: "/images/tin tuc 7/anh_7.jpg",
    alt: "Banner 2",
  },
  {
    id: 3,
    img: "/images/tin tuc 7/anh_8.jpg",
    alt: "Banner 3",
  },
];

function HeroSlider() {
  const [current, setCurrent] = useState(0);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? heroSlides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev === heroSlides.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(timer);
  }, [current]);

  return (
    // THÊM CLASS 'group' ĐỂ NHẬN DIỆN HOVER VÀO CONTAINER NÀY
    <section className="group relative w-full overflow-hidden bg-[#f4f5f7] aspect-[16/10] sm:aspect-[16/8] md:aspect-[21/9] xl:aspect-[25/9]">
      <div
        className="flex h-full w-full transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {heroSlides.map((slide) => (
          <div key={slide.id} className="relative h-full w-full shrink-0">
            <Image
              src={slide.img}
              alt={slide.alt}
              fill
              priority
              className="object-cover" 
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40 pointer-events-none" />
          </div>
        ))}
      </div>

      {/* MŨI TÊN TRÁI: Nhỏ lại và ẩn đi (opacity-0), hiện khi hover (group-hover:opacity-100) */}
      <button
        onClick={prevSlide}
        className="absolute left-3 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/30 text-white opacity-0 backdrop-blur-md transition-all duration-300 hover:bg-[#bf1e2e] group-hover:opacity-100 md:left-6 lg:h-10 lg:w-10"
      >
        <ChevronLeft className="h-5 w-5 stroke-[2.5] lg:h-6 lg:w-6" />
      </button>

      {/* MŨI TÊN PHẢI: Nhỏ lại và ẩn đi, hiện khi hover */}
      <button
        onClick={nextSlide}
        className="absolute right-3 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/30 text-white opacity-0 backdrop-blur-md transition-all duration-300 hover:bg-[#bf1e2e] group-hover:opacity-100 md:right-6 lg:h-10 lg:w-10"
      >
        <ChevronRight className="h-5 w-5 stroke-[2.5] lg:h-6 lg:w-6" />
      </button>

      <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-2 md:bottom-8 lg:gap-3">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-2.5 transition-all duration-300 md:h-3 ${
              current === index
                ? "w-10 rounded-full bg-[#bf1e2e] md:w-12"
                : "w-2.5 rounded-full bg-white/60 hover:bg-white md:w-3"
            }`}
          />
        ))}
      </div>
    </section>
  );
}

// ==========================================
// COMPONENT 2: SLIDER "ĐÔI NÉT VỀ IEMH"
// ==========================================
const introItems = [
  {
    title: "Tổng quan về Trường Cán bộ quản lý giáo dục",
    img: "/images/tin tuc 7/anh_6.jpg",
    href: "/gioi-thieu",
  },
  {
    title: "Tầm nhìn, Sứ mạng và Giá trị cốt lõi",
    img: "/images/tin tuc 7/anh_7.jpg",
    href: "/gioi-thieu/tam-nhin",
  },
  {
    title: "Sơ đồ cơ cấu tổ chức",
    img: "/images/tin tuc 7/anh_8.jpg",
    href: "/gioi-thieu/co-cau",
  },
  {
    title: "Lịch sử hình thành và phát triển",
    img: "/images/tin tuc 7/anh_1.png",
    href: "/gioi-thieu/lich-su",
  },
  {
    title: "Đội ngũ Ban Lãnh đạo Nhà trường",
    img: "/images/tin tuc 7/anh_3.png",
    href: "/gioi-thieu/ban-lanh-dao",
  },
];

function IntroSlider() {
  const sliderRef = useRef<HTMLDivElement>(null);

  const slide = (direction: "left" | "right") => {
    if (sliderRef.current) {
      const clientWidth = sliderRef.current.clientWidth;
      const scrollAmount = window.innerWidth >= 1024 ? clientWidth / 3 : window.innerWidth >= 768 ? clientWidth / 2 : clientWidth;

      sliderRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      if (sliderRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = sliderRef.current;
        if (scrollLeft + clientWidth >= scrollWidth - 10) {
          sliderRef.current.scrollTo({ left: 0, behavior: "smooth" });
        } else {
          const scrollAmount = window.innerWidth >= 1024 ? clientWidth / 3 : window.innerWidth >= 768 ? clientWidth / 2 : clientWidth;
          sliderRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
        }
      }
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    // THÊM CLASS 'group' CHO CONTAINER NÀY
    <div className="group relative w-full">
      {/* MŨI TÊN TRÁI: Ẩn đi, chỉ hiện khi hover. Nhỏ lại (w-10 h-10) */}
      <button
        onClick={() => slide("left")}
        className="absolute -left-4 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-[#f4f5f7] text-[#1d44b8] opacity-0 shadow-[0_4px_20px_rgba(0,0,0,0.15)] transition-all duration-300 hover:scale-110 hover:bg-[#bf1e2e] hover:text-white group-hover:opacity-100 md:-left-5 lg:-left-6 lg:h-10 lg:w-10"
      >
        <ChevronLeft className="h-5 w-5 stroke-[2.5]" />
      </button>

      <div
        ref={sliderRef}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 pt-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:gap-6 lg:gap-8"
      >
        {introItems.map((item, index) => (
          <Link
            key={index}
            href={item.href}
            className="group/card flex flex-col overflow-hidden rounded-[20px] bg-[#3056c3] p-4 transition-transform duration-300 hover:-translate-y-2 hover:shadow-[0_15px_40px_rgba(0,0,0,0.2)] 
            min-w-[90%] snap-center shrink-0 md:min-w-[calc(50%-12px)] lg:min-w-[calc(33.333333%-21px)]"
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg bg-white/10">
              <Image
                src={item.img}
                fill
                className="object-cover transition-transform duration-700 group-hover/card:scale-105"
                alt={item.title}
              />
            </div>
            <div className="flex flex-1 items-center justify-center pt-5 pb-2 text-center">
              <h3 className="text-[16px] font-bold text-white lg:text-[18px]">
                {item.title}
              </h3>
            </div>
          </Link>
        ))}
      </div>

      {/* MŨI TÊN PHẢI: Ẩn đi, chỉ hiện khi hover. Nhỏ lại */}
      <button
        onClick={() => slide("right")}
        className="absolute -right-4 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-[#f4f5f7] text-[#1d44b8] opacity-0 shadow-[0_4px_20px_rgba(0,0,0,0.15)] transition-all duration-300 hover:scale-110 hover:bg-[#bf1e2e] hover:text-white group-hover:opacity-100 md:-right-5 lg:-right-6 lg:h-10 lg:w-10"
      >
        <ChevronRight className="h-5 w-5 stroke-[2.5]" />
      </button>
    </div>
  );
}

// ==========================================
// CÁC COMPONENT THẺ CÒN LẠI
// ==========================================

type CourseCardProps = {
  title: string;
  desc: string;
  icon: ReactNode;
};

function CourseCard({ title, desc, icon }: CourseCardProps) {
  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-2xl border-2 border-[#E5E7EB] border-t-[4px] border-t-[#bf1e2e] bg-white shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-[#bf1e2e] hover:shadow-lg">
      <div className="aspect-16/10 shrink-0 bg-[#f4f5f7]" />

      <div className="flex flex-1 flex-col p-6 xl:p-8">
        <div className="mb-5 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#f4f5f7] text-[#1E3A8A] transition-colors duration-300 group-hover:bg-[#bf1e2e] group-hover:text-white">
          {icon}
        </div>

        <h3 className="line-clamp-2 text-[18px] font-black uppercase leading-snug tracking-tight text-[#1E3A8A] transition-colors duration-300 group-hover:text-[#bf1e2e] lg:text-[20px]">
          {title}
        </h3>

        <p className="mt-3 text-[15px] leading-[1.7] text-[#4B5563]">{desc}</p>

        <div className="mt-auto pt-6">
          <button className="inline-flex items-center rounded-xl bg-[#bf1e2e] px-6 py-3 text-[15px] font-bold text-white transition hover:bg-[#9e1826]">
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
      className="group flex h-full flex-col overflow-hidden rounded-2xl border-2 border-[#E5E7EB] bg-white shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-[#bf1e2e] hover:shadow-lg"
    >
      <div className="relative aspect-16/10 shrink-0 overflow-hidden bg-[#f4f5f7]">
        <Image src={img} alt={title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
        <div className="absolute left-5 top-5 rounded-xl bg-[#fecc4f] px-4 py-2.5 text-center text-[13px] font-black text-[#1E3A8A] shadow-md">
          {date}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6 xl:p-8">
        <h3 className="line-clamp-3 text-[20px] font-bold leading-[1.5] text-[#1E3A8A] transition-colors duration-300 group-hover:text-[#bf1e2e] lg:text-[22px]">
          {title}
        </h3>

        <p className="mt-3 line-clamp-3 text-[15px] leading-[1.7] text-[#6B7280]">{desc}</p>

        <span className="mt-auto pt-6 text-left text-[15px] font-bold text-[#bf1e2e] transition-colors group-hover:text-[#9e1826]">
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
      className="group flex items-start gap-5 border-b border-[#F3F4F6] py-6 transition hover:bg-[#f8f9fa] last:border-b-0"
    >
      <div className="relative h-24 w-36 shrink-0 overflow-hidden rounded-xl bg-[#f4f5f7]">
        <Image src={img} alt={title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
      </div>

      <div className="min-w-0 flex-1">
        <h4 className="line-clamp-2 text-[16px] font-bold leading-[1.6] text-[#1E3A8A] transition-colors duration-300 group-hover:text-[#bf1e2e] lg:text-[18px]">
          {title}
        </h4>
        <p className="mt-2 text-[14px] font-medium text-[#9CA3AF] group-hover:text-[#bf1e2e]/70 transition-colors">{date}</p>
      </div>
    </Link>
  );
}

function PartnerSlider() {
  const partners = Array.from({ length: 8 }, () => "/images/LOGO-01.jpg");
  const loopPartners = [...partners, ...partners];

  return (
    <div className="overflow-hidden rounded-2xl border-2 border-[#E5E7EB] border-t-[4px] border-t-[#bf1e2e] bg-white p-6 shadow-sm lg:p-10">
      <div className="partner-marquee flex w-max gap-6 lg:gap-8">
        {loopPartners.map((src, index) => (
          <div
            key={index}
            className="flex h-28 w-48 shrink-0 items-center justify-center rounded-2xl border-2 border-[#EEF2F7] bg-[#f8f9fa] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#fecc4f] hover:shadow-md lg:h-32 lg:w-56"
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
          animation: partner-marquee 30s linear infinite;
        }

        .partner-marquee:hover {
          animation-play-state: paused;
        }

        @keyframes partner-marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(calc(-50% - 12px));
          }
        }
      `}</style>
    </div>
  );
}

// ==========================================
// TRANG CHỦ (MAIN PAGE)
// ==========================================

export default function Home() {
  const featuredNews = newsList.slice(0, 4);
  const featuredEvents = eventList.slice(0, 2);

  return (
    <main className="bg-white">
      
      {/* 1. HERO SLIDER */}
      <HeroSlider />

      {/* 2. SECTION HIGHLIGHT BOX */}
      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-[1440px] px-4 md:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl">
            <div className="flex items-start gap-5 rounded-[20px] bg-[#fff7ed] p-6 md:p-8 shadow-sm">
              <Star className="mt-1 h-10 w-10 shrink-0 fill-[#ea580c] text-[#ea580c] lg:h-12 lg:w-12" />
              <p className="text-[18px] font-bold leading-[1.6] text-[#ea580c] lg:text-[22px]">
                Nơi đào tạo, bồi dưỡng cán bộ quản lý giáo dục chất lượng cao, tiên phong trong nghiên cứu khoa học, đổi mới sáng tạo và chuyển giao công nghệ.
              </p>
            </div>

            <p className="mt-8 text-[16px] leading-[1.9] text-[#283890] md:text-[18px] lg:text-[20px]">
              Trường Cán bộ Quản lý Giáo dục TP.HCM hướng đến việc xây dựng môi trường học tập và nghiên cứu toàn diện, nơi mỗi học viên được phát triển không chỉ về chuyên môn quản lý mà còn về tư duy chiến lược, kỹ năng và giá trị cộng đồng. Nhà trường đề cao tinh thần sáng tạo, chuyên nghiệp trong mọi hoạt động, đồng thời gắn kết tri thức với trách nhiệm xã hội – hướng đến sự phát triển bền vững của nền giáo dục nước nhà.
            </p>

            <div className="mt-8 flex justify-end">
              <Link
                href="/gioi-thieu"
                className="group flex items-center gap-4 text-[18px] font-black text-black transition-colors hover:text-[#bf1e2e] lg:text-[22px]"
              >
                Tìm hiểu thêm về chúng tôi
                <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border border-[#E5E7EB] bg-white shadow-sm transition-transform group-hover:scale-110">
                  <Image src="/images/LOGO-01.jpg" width={32} height={32} alt="IEMH Logo" className="object-contain" />
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SECTION ĐÔI NÉT VỀ TRƯỜNG */}
      <section className="bg-[#1d44b8] py-16 lg:py-20 xl:py-24 overflow-hidden">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-12">
          
          <div className="mb-10 text-center md:mb-14">
            <h2 className="text-[32px] font-bold text-white md:text-[36px] lg:text-[44px]">
              Đôi nét về IEMH
            </h2>
            <p className="mt-3 text-[15px] text-white/80 md:text-[16px] lg:text-[18px]">
              Cột mốc đáng nhớ trên suốt hành trình 50+ năm xây dựng và phát triển
            </p>
          </div>

          <IntroSlider />

          <div className="mt-8 grid gap-4 md:mt-10 md:grid-cols-4 lg:gap-6">
            
            <div className="relative flex min-h-[140px] flex-col justify-center bg-[#294fb8] p-6 shadow-sm [clip-path:polygon(0_0,90%_0,100%_50%,90%_100%,0_100%)] md:min-h-[160px] lg:p-8">
              <span className="mb-1 text-[11px] font-bold uppercase tracking-widest text-white/60 md:text-[12px] lg:mb-2 lg:text-[13px]">
                IEMH - TP.HCM
              </span>
              <h3 className="text-[18px] font-bold leading-tight text-white md:text-[20px] lg:text-[24px]">
                Khám phá<br/>các cột mốc
              </h3>
            </div>

            <div className="flex flex-col items-center justify-center rounded-lg bg-[#3056c3] p-6 text-center transition-colors hover:bg-[#3860cf] md:rounded-xl lg:p-8">
              <Building2 className="mb-3 h-8 w-8 text-white lg:mb-4 lg:h-10 lg:w-10" />
              <div className="text-[28px] font-bold text-white lg:text-[36px]">50+</div>
              <div className="mt-1 text-[13px] text-white/80 lg:mt-2 lg:text-[15px]">Năm hình thành và phát triển</div>
            </div>

            <div className="flex flex-col items-center justify-center rounded-lg bg-[#3056c3] p-6 text-center transition-colors hover:bg-[#3860cf] md:rounded-xl lg:p-8">
              <GraduationCap className="mb-3 h-8 w-8 text-white lg:mb-4 lg:h-10 lg:w-10" />
              <div className="text-[28px] font-bold text-white lg:text-[36px]">10.000+</div>
              <div className="mt-1 text-[13px] text-white/80 lg:mt-2 lg:text-[15px]">Người học tốt nghiệp</div>
            </div>

            <div className="flex flex-col items-center justify-center rounded-lg bg-[#3056c3] p-6 text-center transition-colors hover:bg-[#3860cf] md:rounded-xl lg:p-8">
              <Users className="mb-3 h-8 w-8 text-white lg:mb-4 lg:h-10 lg:w-10" />
              <div className="text-[28px] font-bold text-white lg:text-[36px]">200+</div>
              <div className="mt-1 text-[13px] text-white/80 lg:mt-2 lg:text-[15px]">Giảng viên và chuyên gia</div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. DAO TAO */}
      <section className="bg-white py-16 lg:py-24 border-b border-[#E5E7EB]">
        <div className="mx-auto max-w-[1440px] px-4 md:px-6 lg:px-8">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <h2 className="border-l-4 border-[#bf1e2e] pl-5 text-[32px] font-black uppercase text-[#283890] lg:text-[36px] xl:text-[40px]">
              Đào tạo & Bồi dưỡng
            </h2>
            <Link
              href="/dao-tao"
              className="mb-1.5 text-[15px] font-bold text-[#bf1e2e] transition hover:text-[#9e1826] lg:text-[16px]"
            >
              Xem tất cả chương trình →
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            <CourseCard
              title="Bồi dưỡng Quản lý giáo dục"
              desc="Các chương trình bồi dưỡng dành cho cán bộ quản lý giáo dục các cấp."
              icon={<BookOpen className="h-6 w-6 stroke-[2]" />}
            />
            <CourseCard
              title="Nghiệp vụ Sư phạm"
              desc="Bồi dưỡng kỹ năng, nghiệp vụ chuyên môn cho giáo viên và viên chức ngành giáo dục."
              icon={<BriefcaseBusiness className="h-6 w-6 stroke-[2]" />}
            />
            <CourseCard
              title="Chức danh Nghề nghiệp"
              desc="Chương trình bồi dưỡng tiêu chuẩn chức danh nghề nghiệp trong ngành giáo dục."
              icon={<MonitorPlay className="h-6 w-6 stroke-[2]" />}
            />
            <CourseCard
              title="Ngoại ngữ - Tin học"
              desc="Các khóa học ngoại ngữ, tin học phục vụ công tác chuyên môn và quản lý."
              icon={<Globe className="h-6 w-6 stroke-[2]" />}
            />
          </div>
        </div>
      </section>

      {/* 5. SU KIEN + TIN TUC */}
      <section className="bg-[#f8f9fa] py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 md:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 xl:gap-14">
            <div className="flex flex-col">
              <div className="mb-8 flex min-h-12 items-end justify-between">
                <h2 className="border-l-4 border-[#bf1e2e] pl-5 text-[28px] font-black uppercase leading-tight text-[#283890] lg:text-[32px] xl:text-[36px]">
                  Sự kiện nổi bật
                </h2>
                <Link
                  href="/tin-tuc/danh-sach"
                  className="mb-1 text-[15px] font-bold text-[#bf1e2e] transition hover:text-[#9e1826]"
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
              <div className="mb-8 flex min-h-12 items-end justify-between">
                <h2 className="border-l-4 border-[#bf1e2e] pl-5 text-[28px] font-black uppercase leading-tight text-[#283890] lg:text-[32px] xl:text-[36px]">
                  Tin tức - Hoạt động
                </h2>
                <Link
                  href="/tin-tuc/danh-sach"
                  className="mb-1 text-[15px] font-bold text-[#bf1e2e] transition hover:text-[#9e1826]"
                >
                  Xem tất cả →
                </Link>
              </div>

              <div className="flex-1 rounded-2xl border-2 border-[#E5E7EB] border-t-[4px] border-t-[#bf1e2e] bg-white p-6 shadow-sm">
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

      {/* 6. DOI TAC */}
      <section className="bg-white py-16 lg:py-20 border-t border-[#E5E7EB]">
        <div className="mx-auto max-w-[1440px] px-4 md:px-6 lg:px-8">
          <h2 className="mb-10 border-l-4 border-[#bf1e2e] pl-5 text-[32px] font-black uppercase text-[#283890] lg:text-[36px] xl:text-[40px]">
            Đối tác tiêu biểu
          </h2>

          <PartnerSlider />
        </div>
      </section>
    </main>
  );
}