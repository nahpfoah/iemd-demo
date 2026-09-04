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
  Calendar,
} from "lucide-react";
import { newsList, eventList } from "@/src/data/news";

// DỮ LIỆU SIDEBAR KHÓA HỌC
const upcomingCourses = [
  {
    title: "Bồi dưỡng Hiệu trưởng trường tiểu học, trung học",
    date: "15/05/2026",
    status: "Đang tuyển",
    isHot: true,
  },
  {
    title: "Bồi dưỡng lãnh đạo cấp phòng giáo dục và đào tạo",
    date: "25/05/2026",
    status: "Đang tuyển",
    isHot: true,
  },
  {
    title: "Bồi dưỡng theo tiêu chuẩn chức danh GVTH Hạng II",
    date: "10/05/2026",
    status: "Đang tuyển",
    isHot: true,
  },
];

// COMPONENT 1: HERO SLIDER
const heroSlides = [
  { id: 1, img: "/images/tin tuc 7/anh_6.jpg", alt: "Banner 1" },
  { id: 2, img: "/images/tin tuc 7/anh_7.jpg", alt: "Banner 2" },
  { id: 3, img: "/images/tin tuc 7/anh_8.jpg", alt: "Banner 3" },
];

function HeroSlider() {
  const [current, setCurrent] = useState(0);

  const prevSlide = () => setCurrent((prev) => (prev === 0 ? heroSlides.length - 1 : prev - 1));
  const nextSlide = () => setCurrent((prev) => (prev === heroSlides.length - 1 ? 0 : prev + 1));

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [current]);

  return (
    <section className="group relative w-full overflow-hidden bg-[#E5E7EB] aspect-[3/2]">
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
              quality={100} 
              unoptimized
              // Dùng object-cover lấp đầy khung tỷ lệ chuẩn. 
              // Nếu bạn KIÊN QUYẾT không muốn cắt 1 pixel nào dù khung hình như thế nào, hãy đổi chữ "object-cover" thành "object-contain"
              className="object-cover object-center" 
            />
            <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
          </div>
        ))}
      </div>

      <button onClick={prevSlide} className="absolute left-4 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/40 text-[#283890] opacity-0 backdrop-blur-md transition-all duration-300 hover:bg-[#bf1e2e] hover:text-white group-hover:opacity-100 md:left-8 lg:h-14 lg:w-14">
        <ChevronLeft className="h-6 w-6 stroke-[2.5] lg:h-8 lg:w-8" />
      </button>

      <button onClick={nextSlide} className="absolute right-4 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/40 text-[#283890] opacity-0 backdrop-blur-md transition-all duration-300 hover:bg-[#bf1e2e] hover:text-white group-hover:opacity-100 md:right-8 lg:h-14 lg:w-14">
        <ChevronRight className="h-6 w-6 stroke-[2.5] lg:h-8 lg:w-8" />
      </button>

      {/* DẤU CHẤM TRÒN */}
      <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 gap-3 md:bottom-10 lg:gap-4">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-3 w-3 rounded-full transition-colors duration-300 md:h-3.5 md:w-3.5 ${
              current === index ? "bg-[#bf1e2e]" : "bg-white/80 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </section>
  );
}


// COMPONENT 2: SLIDER "ĐÔI NÉT VỀ IEMH"
const introItems = [
  { title: "Tổng quan về Trường", img: "/images/tin tuc 7/anh_6.jpg", href: "/gioi-thieu" },
  { title: "Tầm nhìn - Sứ mệnh", img: "/images/tin tuc 7/anh_7.jpg", href: "/gioi-thieu/tam-nhin" },
  { title: "Sơ đồ cơ cấu tổ chức", img: "/images/tin tuc 7/anh_8.jpg", href: "/gioi-thieu/co-cau" },
  { title: "Lịch sử hình thành", img: "/images/tin tuc 7/anh_1.png", href: "/gioi-thieu/lich-su" },
  { title: "Đội ngũ Ban Lãnh đạo", img: "/images/tin tuc 7/anh_3.png", href: "/gioi-thieu/ban-lanh-dao" },
];

function IntroSlider() {
  const sliderRef = useRef<HTMLDivElement>(null);

  const slide = (direction: "left" | "right") => {
    if (sliderRef.current) {
      const clientWidth = sliderRef.current.clientWidth;
      const scrollAmount = window.innerWidth >= 1024 ? clientWidth / 3 : window.innerWidth >= 768 ? clientWidth / 2 : clientWidth;
      sliderRef.current.scrollBy({ left: direction === "left" ? -scrollAmount : scrollAmount, behavior: "smooth" });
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
    <div className="group relative w-full">
      <button onClick={() => slide("left")} className="absolute -left-4 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-[#f4f5f7] text-[#1d44b8] opacity-0 transition-all duration-300 hover:scale-110 hover:bg-[#bf1e2e] hover:text-white group-hover:opacity-100 md:-left-5 lg:-left-6 lg:h-10 lg:w-10">
        <ChevronLeft className="h-5 w-5 stroke-[2.5]" />
      </button>

      <div ref={sliderRef} className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 pt-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:gap-6 lg:gap-8">
        {introItems.map((item, index) => (
          <Link key={index} href={item.href} className="group/card flex flex-col overflow-hidden rounded-[20px] bg-[#3056c3] p-4 transition-transform duration-300 hover:-translate-y-2 min-w-[90%] snap-center shrink-0 md:min-w-[calc(50%-12px)] lg:min-w-[calc(33.333333%-21px)]">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg bg-white/10">
              <Image src={item.img} fill className="object-cover transition-transform duration-700 group-hover/card:scale-105" alt={item.title} />
            </div>
            <div className="flex flex-1 items-center justify-center pt-5 pb-2 text-center">
              <h3 className="text-[16px] font-bold text-white lg:text-[18px]">{item.title}</h3>
            </div>
          </Link>
        ))}
      </div>

      <button onClick={() => slide("right")} className="absolute -right-4 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-[#f4f5f7] text-[#1d44b8] opacity-0 transition-all duration-300 hover:scale-110 hover:bg-[#bf1e2e] hover:text-white group-hover:opacity-100 md:-right-5 lg:-right-6 lg:h-10 lg:w-10">
        <ChevronRight className="h-5 w-5 stroke-[2.5]" />
      </button>
    </div>
  );
}

// CÁC COMPONENT THẺ 
function CourseCard({ title, desc, icon }: { title: string; desc: string; icon: ReactNode }) {
  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-2xl border-2 border-[#E5E7EB] border-t-[4px] border-t-[#bf1e2e] bg-white transition duration-300 hover:-translate-y-1.5 hover:border-[#bf1e2e]">
      <div className="flex flex-1 flex-col p-6 lg:p-8">
        <div className="mb-5 flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#FFF4CC] text-[#283890] transition-colors duration-300 group-hover:bg-[#bf1e2e] group-hover:text-white">
          {icon}
        </div>
        
        <h3 className="line-clamp-2 text-[18px] font-black uppercase leading-snug tracking-tight text-[#283890] transition-colors duration-300 group-hover:text-[#bf1e2e] lg:text-[20px]">
          {title}
        </h3>
        <p className="mt-3 text-[15px] leading-[1.7] text-[#4B5563]">{desc}</p>
        
        {/* ĐÃ SỬA THÀNH THẺ LINK DẪN TỚI /CHIEU-SINH */}
        <div className="mt-auto pt-6">
          <Link 
            href="/chieu-sinh" 
            className="inline-flex items-center rounded-xl border-2 border-[#E5E7EB] px-5 py-2.5 text-[14px] font-bold text-[#4B5563] transition group-hover:border-[#bf1e2e] group-hover:bg-[#bf1e2e] group-hover:text-white"
          >
            Xem chi tiết →
          </Link>
        </div>
      </div>
    </div>
  );
}

function EventCard({ title, desc, date, slug, img }: { title: string; desc: string; date: string; slug: string; img: string; }) {
  return (
    <Link href={`/tin-tuc/${slug}`} className="group flex h-full flex-col overflow-hidden rounded-2xl border-2 border-[#E5E7EB] bg-white transition duration-300 hover:-translate-y-1.5 hover:border-[#bf1e2e]">
      <div className="relative aspect-16/10 shrink-0 overflow-hidden bg-[#f4f5f7]">
        <Image src={img} alt={title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
        <div className="absolute left-4 top-4 rounded-lg bg-[#fecc4f] px-3 py-1.5 text-center text-[12px] font-black text-[#283890]">
          {date}
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5 lg:p-6">
        <h3 className="line-clamp-3 text-[18px] font-bold leading-[1.5] text-[#283890] transition-colors duration-300 group-hover:text-[#bf1e2e]">
          {title}
        </h3>
        <p className="mt-3 line-clamp-2 text-[14px] leading-[1.6] text-[#6B7280]">{desc}</p>
      </div>
    </Link>
  );
}

function NewsListItem({ title, date, slug, img }: { title: string; date: string; slug: string; img: string; }) {
  return (
    <Link href={`/tin-tuc/${slug}`} className="group flex items-start gap-4 border-b border-[#E5E7EB] py-5 transition hover:bg-[#f8f9fa] last:border-b-0">
      <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-lg bg-[#f4f5f7]">
        <Image src={img} alt={title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
      </div>
      <div className="min-w-0 flex-1">
        <h4 className="line-clamp-2 text-[15px] font-bold leading-[1.5] text-[#283890] transition-colors duration-300 group-hover:text-[#bf1e2e]">
          {title}
        </h4>
        <p className="mt-1.5 text-[13px] font-medium text-[#9CA3AF]">{date}</p>
      </div>
    </Link>
  );
}

// DỮ LIỆU & COMPONENT: ĐỐI TÁC TIÊU BIỂU
const partnerLogos = [
  { name: "An Giang", src: "/images/logo so giao duc/logo An Giang.png"},
  { name: "Bac Ninh", src: "/images/logo so giao duc/logo Bac Ninh.png"},
  { name: "Ca Mau", src: "/images/logo so giao duc/logo Ca Mau.png"},
  { name: "Can Tho", src: "/images/logo so giao duc/logo Can Tho.png"},
  { name: "Da Nang", src: "/images/logo so giao duc/logo Da Nang.png"},
  { name: "Dak Lak", src: "/images/logo so giao duc/logo Dak Lak.png"},
  { name: "Dien Bien", src: "/images/logo so giao duc/logo Dien Bien.jpeg"},
  { name: "Dong Nai", src: "/images/logo so giao duc/logo Dong Nai.png"},
  { name: "Dong Thap", src: "/images/logo so giao duc/logo Dong Thap.jpeg"},
  { name: "Hà Nội", src: "/images/logo so giao duc/logo Ha Noi.jpg"},
  { name: "Ha Tinh", src: "/images/logo so giao duc/logo Ha Tinh.jpeg"},
  { name: "Hai Phong", src: "/images/logo so giao duc/logo Hai Phong.png"},
  { name: "HCM", src: "/images/logo so giao duc/logo HCM.png"},
  { name: "Hue", src: "/images/logo so giao duc/logo Hue.jpg"},
  { name: "Hung Yen", src: "/images/logo so giao duc/logo Hung Yen.png"},
  { name: "Khanh Hoa", src: "/images/logo so giao duc/logo Khanh Hoa.jpeg"},
  { name: "Lai Chau", src: "/images/logo so giao duc/logo Lai Chau.jpeg"},
  { name: "Lam Dong", src: "/images/logo so giao duc/logo Lam Dong.png"},
  { name: "Lang Son", src: "/images/logo so giao duc/logo Lang Son.jpg"},
  { name: "Lao Cai", src: "/images/logo so giao duc/logo Lao Cai.jpeg"},
  { name: "Nghe An", src: "/images/logo so giao duc/logo Nghe An.jpeg"},
  { name: "Ninh Binh", src: "/images/logo so giao duc/logo Ninh Binh.jpg"},
  { name: "Phu Tho", src: "/images/logo so giao duc/logo Phu Tho.png"},
  { name: "Quang Ngai", src: "/images/logo so giao duc/logo Quang Ngai.png"},
  { name: "Quang Ninh", src: "/images/logo so giao duc/logo Quang Ninh.jpeg"},
  { name: "Quang Tri", src: "/images/logo so giao duc/logo Quang Tri.jpg"},
  { name: "Son La", src: "/images/logo so giao duc/logo Son La.png"},
  { name: "Tay Ninh", src: "/images/logo so giao duc/logo Tay Ninh.png"},
  { name: "Thai Nguyen", src: "/images/logo so giao duc/logo Thai Nguyen.jpeg"},
  { name: "Thanh Hoa", src: "/images/logo so giao duc/logo Thanh Hoa.jpeg"},
  { name: "Tuyen Quang", src: "/images/logo so giao duc/logo Tuyen Quang.jpeg"},
  { name: "Vinh Long", src: "/images/logo so giao duc/logo Vinh Long.jpeg"},
  
];

function PartnerSlider() {
  const loopPartners = [...partnerLogos, ...partnerLogos];

  return (
    <div className="overflow-hidden rounded-2xl border-2 border-[#E5E7EB] border-t-[4px] border-t-[#bf1e2e] bg-white p-6 lg:p-10">
      <div className="partner-marquee flex w-max gap-6 lg:gap-8">
        {loopPartners.map((partner, index) => (
          <div
            key={index}
            className="flex h-24 w-40 shrink-0 items-center justify-center rounded-2xl border-2 border-[#EEF2F7] bg-[#f8f9fa] p-4 transition duration-300 hover:-translate-y-1 hover:border-[#fecc4f] lg:h-28 lg:w-48"
          >
            <div className="relative h-full w-full">
              <Image
                src={partner.src}
                alt={partner.name}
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
  const sidebarNews = newsList.slice(0, 5);

  return (
    <main className="bg-[#f8f9fa]">
      
      {/* 1. HERO SLIDER */}
      <HeroSlider />

      {/* 2. HIGHLIGHT BOX */}
      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-[1440px] px-4 md:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl">
            <div className="flex items-start gap-5 rounded-[20px] bg-[#fff7ed] p-6 md:p-8">
              <Star className="mt-1 h-10 w-10 shrink-0 fill-[#ea580c] text-[#ea580c] lg:h-12 lg:w-12" />
              <p className="text-[18px] font-bold leading-[1.6] text-[#ea580c] lg:text-[22px]">
                Nơi đào tạo, bồi dưỡng cán bộ quản lý giáo dục chất lượng cao, tiên phong trong nghiên cứu khoa học, đổi mới sáng tạo và chuyển giao công nghệ.
              </p>
            </div>
            <p className="mt-8 text-[16px] leading-[1.9] text-[#283890] md:text-[18px] lg:text-[20px]">
              Trường Cán bộ Quản lý Giáo dục TP.HCM hướng đến việc xây dựng môi trường học tập và nghiên cứu toàn diện, nơi mỗi học viên được phát triển không chỉ về chuyên môn quản lý mà còn về tư duy chiến lược, kỹ năng và giá trị cộng đồng. Nhà trường đề cao tinh thần sáng tạo, chuyên nghiệp trong mọi hoạt động, đồng thời gắn kết tri thức với trách nhiệm xã hội – hướng đến sự phát triển bền vững của nền giáo dục nước nhà.
            </p>
            <div className="mt-8 flex justify-end">
              <Link href="/gioi-thieu" className="group flex items-center gap-4 text-[18px] font-black text-black transition-colors hover:text-[#bf1e2e] lg:text-[22px]">
                Tìm hiểu thêm về chúng tôi
                <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border border-[#E5E7EB] bg-white transition-transform group-hover:scale-110">
                  <Image src="/images/LOGO-01.jpg" width={32} height={32} alt="IEMH Logo" className="object-contain" />
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SECTION ĐÔI NÉT VỀ TRƯỜNG */}
      <section className="bg-[#1d44b8] py-16 lg:py-20 xl:py-24 overflow-hidden border-b-8 border-b-[#bf1e2e]">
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
            <div className="relative flex min-h-[140px] flex-col justify-center bg-[#294fb8] p-5 [clip-path:polygon(0_0,90%_0,100%_50%,90%_100%,0_100%)] md:min-h-[160px] lg:p-8">
              <span className="mb-2 w-[85%] text-balance text-[10px] font-black uppercase leading-[1.4] tracking-widest text-[#fecc4f] md:text-[11px] lg:text-[12px]">
                Trường Cán bộ Quản lý Giáo dục TP.HCM
              </span>
              <h3 className="text-[18px] font-bold leading-tight text-white md:text-[20px] lg:text-[24px]">
                Khám phá<br/>các cột mốc
              </h3>
            </div>

            <div className="flex flex-col items-center justify-center rounded-lg bg-[#3056c3] p-6 text-center transition-colors hover:bg-[#3860cf] md:rounded-xl lg:p-8">
              <Building2 className="mb-3 h-8 w-8 text-white lg:mb-4 lg:h-10 lg:w-10" />
              <div className="text-[28px] font-bold text-white lg:text-[36px]">50+</div>
              <div className="mt-1 text-[13px] text-white/80 lg:mt-2 lg:text-[15px]">Năm hình thành</div>
            </div>

            <div className="flex flex-col items-center justify-center rounded-lg bg-[#3056c3] p-6 text-center transition-colors hover:bg-[#3860cf] md:rounded-xl lg:p-8">
              <GraduationCap className="mb-3 h-8 w-8 text-white lg:mb-4 lg:h-10 lg:w-10" />
              <div className="text-[28px] font-bold text-white lg:text-[36px]">10.000+</div>
              <div className="mt-1 text-[13px] text-white/80 lg:mt-2 lg:text-[15px]">Học viên đã đào tạo</div>
            </div>

            <div className="flex flex-col items-center justify-center rounded-lg bg-[#3056c3] p-6 text-center transition-colors hover:bg-[#3860cf] md:rounded-xl lg:p-8">
              <Users className="mb-3 h-8 w-8 text-white lg:mb-4 lg:h-10 lg:w-10" />
              <div className="text-[28px] font-bold text-white lg:text-[36px]">200+</div>
              <div className="mt-1 text-[13px] text-white/80 lg:mt-2 lg:text-[15px]">Giảng viên & Chuyên gia</div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. CẤU TRÚC 2 CỘT TỔNG: TRÁI (NỘI DUNG CUỘN) - PHẢI (SIDEBAR STICKY) */}
      {/* ========================================================================= */}
      <section className="py-16 lg:py-24 border-b border-[#E5E7EB]">
        <div className="mx-auto max-w-[1440px] px-4 md:px-6 lg:px-8">
          
          <div className="grid gap-10 lg:grid-cols-[1fr_320px] xl:grid-cols-[1fr_360px] lg:items-start lg:gap-10 xl:gap-12">
            
            {/* CỘT BÊN TRÁI: ĐÀO TẠO -> SỰ KIỆN -> TIN TỨC -> ĐỐI TÁC */}
            <div className="flex min-w-0 flex-col gap-12 lg:gap-16">
              
              <div className="pb-10 border-b border-[#E5E7EB]">
                <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b-2 border-[#E5E7EB] pb-3">
                  <h2 className="border-l-4 border-[#bf1e2e] pl-4 text-[24px] font-black uppercase text-[#283890] lg:text-[28px]">
                    Đào tạo & Bồi dưỡng
                  </h2>
                  <Link href="/chieu-sinh" className="hidden text-[14px] font-bold text-[#bf1e2e] transition hover:text-[#9e1826] hover:underline sm:block">
                    Xem tất cả →
                  </Link>
                </div>
                <div className="grid gap-5 sm:grid-cols-2 lg:gap-6">
                  <CourseCard title="Quản lý giáo dục" desc="Bồi dưỡng cán bộ quản lý giáo dục các cấp." icon={<BookOpen className="h-6 w-6 stroke-[2]" />} />
                  <CourseCard title="Nghiệp vụ Sư phạm" desc="Kỹ năng, nghiệp vụ chuyên môn cho giáo viên." icon={<BriefcaseBusiness className="h-6 w-6 stroke-[2]" />} />
                  <CourseCard title="Chức danh Nghề nghiệp" desc="Đào tạo tiêu chuẩn chức danh nghề nghiệp." icon={<MonitorPlay className="h-6 w-6 stroke-[2]" />} />
                  <CourseCard title="Ngoại ngữ - Tin học" desc="Khóa học ngoại ngữ, tin học phục vụ chuyên môn." icon={<Globe className="h-6 w-6 stroke-[2]" />} />
                </div>
              </div>

              <div className="pb-10 border-b border-[#E5E7EB]">
                <div className="mb-6 flex items-end justify-between border-b-2 border-[#E5E7EB] pb-3">
                  <h2 className="border-l-4 border-[#bf1e2e] pl-4 text-[24px] font-black uppercase leading-tight text-[#283890] lg:text-[28px]">
                    Sự kiện nổi bật
                  </h2>
                  <Link href="/tin-tuc/danh-sach" className="hidden text-[14px] font-bold text-[#bf1e2e] hover:underline sm:block">
                    Xem tất cả →
                  </Link>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <EventCard title={featuredEvents[0].title} desc="Lễ kỷ niệm trọng đại đánh dấu chặng đường 50 năm xây dựng, phát triển..." date={featuredEvents[0].date} slug={featuredEvents[0].slug} img={featuredEvents[0].img} />
                  <EventCard title={featuredEvents[1].title} desc="Hoạt động thể thao sôi nổi, đoàn kết và đầy khí thế trong chuỗi sự kiện..." date={featuredEvents[1].date} slug={featuredEvents[1].slug} img={featuredEvents[1].img} />
                </div>
              </div>

              <div className="pb-10 border-b border-[#E5E7EB]">
                <div className="mb-6 flex items-end justify-between border-b-2 border-[#E5E7EB] pb-3">
                  <h2 className="border-l-4 border-[#bf1e2e] pl-4 text-[24px] font-black uppercase leading-tight text-[#283890] lg:text-[28px]">
                    Tin tức - Hoạt động
                  </h2>
                  <Link href="/tin-tuc/danh-sach" className="hidden text-[14px] font-bold text-[#bf1e2e] hover:underline sm:block">
                    Xem tất cả →
                  </Link>
                </div>
                <div className="rounded-2xl border-2 border-[#E5E7EB] border-t-[4px] border-t-[#bf1e2e] bg-white p-5 lg:p-6">
                  {featuredNews.map((item) => (
                    <NewsListItem key={item.slug} title={item.title} date={item.date} slug={item.slug} img={item.img} />
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-6 border-b-2 border-[#E5E7EB] pb-3">
                  <h2 className="border-l-4 border-[#bf1e2e] pl-4 text-[24px] font-black uppercase text-[#283890] lg:text-[28px]">
                    Đối tác tiêu biểu
                  </h2>
                </div>
                <PartnerSlider />
              </div>

            </div>

            {/* CỘT BÊN PHẢI: SIDEBAR STICKY */}
            <aside className="sticky top-28 flex flex-col gap-8">
              
              {/* Widget 1: Chiêu sinh */}
              <div className="relative overflow-hidden rounded-[24px] border-t-[6px] border-t-[#bf1e2e] bg-[#1d44b8] p-6 lg:p-8">
                <div className="absolute -left-20 -top-20 h-48 w-48 rounded-full bg-[#bf1e2e] opacity-30 blur-[60px]" />
                <div className="absolute -bottom-20 -right-20 h-48 w-48 rounded-full bg-[#fecc4f] opacity-20 blur-[60px]" />

                <div className="relative z-10">
                  <h2 className="text-[24px] font-black uppercase leading-[1.3] text-white lg:text-[26px]">
                    Chiêu sinh
                  </h2>
                  
                  <div className="mt-8 flex flex-col gap-4">
                    {upcomingCourses.map((course, index) => (
                      <Link key={index} href="/chieu-sinh" className="group block rounded-xl border border-white/10 bg-white/10 p-4 transition-all hover:bg-[#bf1e2e] hover:border-[#bf1e2e]">
                        <h4 className="text-[14px] font-bold leading-[1.5] text-white line-clamp-2 transition-colors lg:text-[15px]">
                          {course.title}
                        </h4>
                        <div className="mt-3 flex items-center gap-2 text-[13px] text-[#fecc4f] font-medium">
                          <Calendar className="h-4 w-4" />
                          <span>Dự kiến: {course.date}</span>
                        </div>
                        <div className="mt-2 flex items-center justify-between">
                          <span className={`inline-block rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${course.isHot ? 'bg-[#bf1e2e] text-white group-hover:bg-white group-hover:text-[#bf1e2e]' : 'bg-white/20 text-white'}`}>
                            {course.status}
                          </span>
                          <ChevronRight className="h-4 w-4 text-white opacity-50 transition-transform group-hover:translate-x-1 group-hover:opacity-100" />
                        </div>
                      </Link>
                    ))}
                  </div>

                  <div className="mt-8 border-t border-white/20 pt-6">
                    <Link
                      href="/chieu-sinh"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#fecc4f] px-6 py-3.5 text-[14px] font-black uppercase text-[#283890] transition hover:bg-white"
                    >
                      Tất cả khóa học
                    </Link>
                  </div>
                </div>
              </div>

              {/* Widget 2: Tin tức mới nhất */}
              <div className="relative overflow-hidden rounded-[24px] border-t-[6px] border-t-[#bf1e2e] bg-[#1d44b8] p-6 lg:p-8">
                <div className="absolute inset-0 bg-black/10 pointer-events-none" />
                
                <div className="relative z-10">
                  <div className="mb-5 border-b border-white/20 pb-3">
                    <h2 className="text-[20px] font-black uppercase text-white lg:text-[22px]">
                      Tin tức mới nhất
                    </h2>
                  </div>
                  
                  <div className="flex flex-col gap-4">
                    {sidebarNews.map((item, index) => (
                      <Link key={index} href={`/tin-tuc/${item.slug}`} className="group flex flex-col gap-1 border-b border-white/10 pb-4 last:border-b-0 last:pb-0">
                        <p className="text-[12px] font-bold text-[#fecc4f] transition-colors group-hover:text-white">{item.date}</p>
                        <h4 className="line-clamp-2 text-[14px] font-bold leading-[1.5] text-white transition-colors group-hover:text-[#bf1e2e] lg:text-[15px]">
                          {item.title}
                        </h4>
                      </Link>
                    ))}
                  </div>
                  
                  <div className="mt-4 pt-2">
                    <Link href="/tin-tuc" className="text-[13px] font-bold text-[#fecc4f] hover:underline hover:text-white">
                      Xem tất cả tin tức →
                    </Link>
                  </div>
                </div>
              </div>

            </aside>
          </div>
        </div>
      </section>

    </main>
  );
}