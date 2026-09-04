"use client";

import Link from "next/link";
import Image from "next/image";
import { ChevronRight, Home, Megaphone, Newspaper } from "lucide-react";
import { newsList, eventList, type NewsItem } from "@/src/data/news";

const featuredPosts = eventList;
const activityPosts = newsList.slice(0, 4);
const noticePosts = newsList.slice(4, 6);

const hotNews = newsList.slice(0, 3);
const latestNews = newsList.slice(3, 6);

// COMPONENT: Tiêu đề Section (Nút Xem tất cả được bo tròn dạng pill)
function SectionHeader({ title, href }: { title: string; href: string }) {
  return (
    <div className="mb-6 flex flex-col gap-3 border-b-2 border-gray-100 pb-3 sm:flex-row sm:items-end sm:justify-between">
      <h2 className="border-l-4 border-[#bf1e2e] pl-4 text-[22px] font-bold uppercase tracking-tight text-[#283890] md:text-[26px]">
        {title}
      </h2>
      <Link 
        href={href} 
        className="inline-flex items-center gap-1 rounded-full bg-[#fef2f2] px-4 py-1.5 text-[14px] font-bold text-[#bf1e2e] transition-colors hover:bg-[#fee2e2] hover:text-[#9e1826]"
      >
        Xem tất cả <ChevronRight className="h-4 w-4" strokeWidth={2.5} />
      </Link>
    </div>
  );
}

// COMPONENT: Card Tin tức lớn (Bo góc rounded-2xl, không shadow)
function CardLarge({ post }: { post: NewsItem }) {
  return (
    <Link
      href={`/tin-tuc/${post.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#bf1e2e]"
    >
      <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-gray-100">
        <Image 
          src={post.img} 
          alt={post.title} 
          fill 
          className="object-cover transition-transform duration-700 group-hover:scale-105" 
        />
        {/* Nhãn ngày tháng bo góc nhẹ */}
        <div className="absolute left-4 top-4 rounded-lg bg-[#bf1e2e] px-3 py-1.5 text-[12px] font-bold uppercase tracking-wider text-white">
          {post.date}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="line-clamp-3 text-[18px] font-bold leading-[1.4] text-[#283890] transition-colors duration-300 group-hover:text-[#bf1e2e] lg:text-[20px]">
          {post.title}
        </h3>

        <div className="mt-auto pt-5">
          <span className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#bf1e2e]">
            Xem chi tiết
            <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={2.5} />
          </span>
        </div>
      </div>
    </Link>
  );
}

// COMPONENT: Sidebar Tin tức (Bo góc rounded-2xl)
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
    <div className="rounded-2xl border border-gray-200 bg-[#FAFAFA] p-6 md:p-8">
      <div className="mb-6 flex items-center gap-3 border-b border-gray-200 pb-4">
        {/* Box chứa icon bo tròn */}
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF4CC] text-[#bf1e2e]">
          {icon}
        </div>
        <h3 className="text-[18px] font-bold uppercase text-[#283890] lg:text-[20px]">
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
              {/* Ảnh thu nhỏ bo góc */}
              <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-xl bg-gray-200">
                <Image
                  src={item.img}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between py-0.5">
                <h4 className="line-clamp-2 text-[14px] font-bold leading-[1.4] text-[#4B5563] transition-colors group-hover:text-[#bf1e2e]">
                  {item.title}
                </h4>
                <p className="mt-1.5 text-[12px] font-semibold text-[#9CA3AF] group-hover:text-[#283890]">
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
    <main className="bg-white">
      
      {/* BREADCRUMB BAR */}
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
              <li className="font-semibold text-[#bf1e2e]">
                Tin tức & Sự kiện
              </li>
            </ol>
          </nav>
        </div>
      </div>

      {/* NỘI DUNG CHÍNH */}
      <article className="mx-auto max-w-[1440px] px-4 py-10 md:px-6 lg:px-8 lg:py-16">
        
        {/* HEADER SECTION */}
        <div className="mb-10 lg:mb-14">
          <h1 className="text-[24px] font-bold uppercase tracking-tight text-[#283890] md:text-[28px] lg:text-[32px]">
            Tin tức & Sự kiện
          </h1>
          <div className="mt-3 h-[3px] w-16 bg-[#bf1e2e]"></div>
          <p className="mt-4 max-w-3xl text-[16px] leading-relaxed text-[#4B5563]">
            Cập nhật các hoạt động, sự kiện và thông báo mới nhất từ Trường Cán bộ Quản lý Giáo dục TP.HCM.
          </p>
        </div>

        {/* LAYOUT CHÍNH: 2 CỘT */}
        <div className="grid gap-10 lg:grid-cols-[1fr_360px] lg:gap-12 xl:grid-cols-[1fr_420px]">
          
          {/* CỘT TRÁI - DANH SÁCH TIN TỨC */}
          <div className="space-y-16">
            
            {/* Sự kiện nổi bật */}
            <section>
              <SectionHeader title="Sự kiện nổi bật" href="/tin-tuc/danh-sach" />
              <div className="grid gap-6 md:grid-cols-2">
                {featuredPosts.map((post) => (
                  <CardLarge key={post.slug} post={post} />
                ))}
              </div>
            </section>

            {/* Tin hoạt động */}
            <section>
              <SectionHeader title="Tin hoạt động" href="/tin-tuc/danh-sach" />
              <div className="grid gap-6 md:grid-cols-2">
                {activityPosts.map((post) => (
                  <CardLarge key={post.slug} post={post} />
                ))}
              </div>
            </section>

            {/* Thông báo */}
            <section>
              <SectionHeader title="Thông báo" href="/tin-tuc/danh-sach" />
              <div className="grid gap-6 md:grid-cols-2">
                {noticePosts.map((post) => (
                  <CardLarge key={post.slug} post={post} />
                ))}
              </div>
            </section>

          </div>

          {/* CỘT PHẢI - SIDEBAR STICKY */}
          <aside className="relative">
            <div className="sticky top-24 flex flex-col gap-8">
              <SidebarList
                title="Tin nổi bật"
                items={hotNews}
                icon={<Newspaper className="h-6 w-6 stroke-[1.5]" />}
              />

              <SidebarList
                title="Bài mới nhất"
                items={latestNews}
                icon={<Megaphone className="h-6 w-6 stroke-[1.5]" />}
              />
            </div>
          </aside>
          
        </div>
      </article>

    </main>
  );
}