"use client";

import Link from "next/link";
import Image from "next/image";
import { ChevronRight, Megaphone, Newspaper } from "lucide-react";
import { newsList, eventList, type NewsItem } from "@/src/data/news";

const featuredPosts = eventList;
const activityPosts = newsList.slice(0, 4);
const noticePosts = newsList.slice(4, 6);

const hotNews = newsList.slice(0, 3);
const latestNews = newsList.slice(3, 6);

function SectionTitle({ title }: { title: string }) {
  return (
    <div className="mb-8 border-l-4 border-[#bf1e2e] pl-5">
      <h2 className="text-[28px] font-black uppercase tracking-tight text-[#283890] md:text-[32px] lg:text-[36px]">
        {title}
      </h2>
    </div>
  );
}

function CardLarge({ post }: { post: NewsItem }) {
  return (
    <Link
      href={`/tin-tuc/${post.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border-2 border-[#E5E7EB] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#bf1e2e] hover:shadow-lg"
    >
      <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#f8f9fa]">
        <Image 
          src={post.img} 
          alt={post.title} 
          fill 
          className="object-cover transition-transform duration-700 group-hover:scale-105" 
        />
        {/* Nhãn nhỏ trên ảnh */}
        <div className="absolute left-4 top-4 rounded bg-[#bf1e2e] px-2.5 py-1 text-[12px] font-bold uppercase tracking-wider text-white shadow-sm">
          {post.date}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="line-clamp-3 text-[18px] font-bold leading-[1.6] text-[#283890] transition-colors duration-300 group-hover:text-[#bf1e2e] lg:text-[20px]">
          {post.title}
        </h3>

        <div className="mt-auto pt-6">
          <span className="inline-flex items-center gap-2 text-[15px] font-bold text-[#bf1e2e]">
            Xem chi tiết
            <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </Link>
  );
}

function SidebarList({
  title,
  items,
  icon,
}: {
  title: string;
  items: NewsItem[];
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-[24px] border-t-[6px] border-t-[#283890] bg-white p-6 shadow-md md:p-8">
      <div className="mb-6 flex items-center gap-4 border-b border-[#E5E7EB] pb-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#fecc4f]/30 text-[#bf1e2e]">
          {icon}
        </div>
        <h3 className="text-[20px] font-black uppercase text-[#283890] lg:text-[24px]">
          {title}
        </h3>
      </div>

      <div className="space-y-6">
        {items.map((item, index) => (
          <Link
            key={`${item.slug}-${index}`}
            href={`/tin-tuc/${item.slug}`}
            className="group block"
          >
            <div className="flex items-start gap-4">
              <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-lg bg-[#f8f9fa]">
                <Image
                  src={item.img}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between py-0.5">
                <h4 className="line-clamp-2 text-[15px] font-bold leading-[1.5] text-[#4B5563] transition-colors group-hover:text-[#bf1e2e]">
                  {item.title}
                </h4>
                <p className="mt-2 text-[13px] font-medium text-[#9CA3AF] group-hover:text-[#283890]">
                  {item.date}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function TinTucPage() {
  return (
    <main className="bg-[#f8f9fa]">
      {/* HERO SECTION */}
      <section className="border-b border-[#E5E7EB] bg-white">
        <div className="mx-auto max-w-[1440px] px-4 py-6 md:px-6 lg:px-8">
          <div className="text-[15px] font-medium text-[#6B7280]">
            <Link href="/" className="transition-colors hover:text-[#bf1e2e]">
              Trang chủ
            </Link>
            <span className="mx-2">›</span>
            <span className="font-bold text-[#283890]">Tin tức</span>
          </div>

          <div className="py-16 text-center md:py-20 lg:py-24">
            <h1 className="text-[40px] font-black uppercase tracking-tight text-[#283890] md:text-[56px] lg:text-[64px]">
              TIN TỨC & SỰ KIỆN
            </h1>

            <div className="mt-6 flex items-center justify-center gap-4">
              <div className="h-1.5 w-16 rounded-full bg-[#bf1e2e]" />
              <span className="text-[20px] text-[#fecc4f]">★</span>
              <div className="h-1.5 w-16 rounded-full bg-[#bf1e2e]" />
            </div>

            {/* MỞ RỘNG MAX-W VÀ DÙNG TEXT-BALANCE ĐỂ CÂU KHÔNG BỊ RỚT CHỮ LẺ LOI */}
            <p className="mx-auto mt-6 max-w-[1100px] text-balance text-[18px] leading-[1.8] text-[#4B5563] md:text-[20px] lg:text-[22px]">
              Cập nhật các hoạt động, sự kiện và thông báo mới nhất từ Trường Cán bộ Quản lý Giáo dục TP.HCM
            </p>
          </div>
        </div>
      </section>

      {/* CONTENT CHÍNH */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-4 md:px-6 lg:grid-cols-[1fr_360px] lg:gap-12 lg:px-8 xl:grid-cols-[1fr_420px]">
          
          {/* CỘT TRÁI - DANH SÁCH TIN TỨC */}
          <div className="space-y-16">
            
            {/* Sự kiện nổi bật */}
            <section>
              <SectionTitle title="Sự kiện nổi bật" />
              <div className="grid gap-6 md:grid-cols-2">
                {featuredPosts.map((post) => (
                  <CardLarge key={post.slug} post={post} />
                ))}
              </div>
            </section>

            {/* Tin hoạt động */}
            <section>
              <SectionTitle title="Tin hoạt động" />
              <div className="grid gap-6 md:grid-cols-2">
                {activityPosts.map((post) => (
                  <CardLarge key={post.slug} post={post} />
                ))}
              </div>
            </section>

            {/* Thông báo */}
            <section>
              <SectionTitle title="Thông báo" />
              <div className="grid gap-6 md:grid-cols-2">
                {noticePosts.map((post) => (
                  <CardLarge key={post.slug} post={post} />
                ))}
              </div>
            </section>

          </div>

          {/* CỘT PHẢI - SIDEBAR STICKY */}
          <aside className="relative">
            <div className="sticky top-32 flex flex-col gap-8">
              <SidebarList
                title="Tin nổi bật"
                items={hotNews}
                icon={<Newspaper className="h-6 w-6 stroke-[2]" />}
              />

              <SidebarList
                title="Bài mới nhất"
                items={latestNews}
                icon={<Megaphone className="h-6 w-6 stroke-[2]" />}
              />
            </div>
          </aside>
          
        </div>
      </section>
    </main>
  );
}