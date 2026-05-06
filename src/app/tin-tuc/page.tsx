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
    <div className="mb-5 flex items-center gap-4">
      <h2 className="text-[24px] font-extrabold text-[#1E3A8A]">{title}</h2>
      <div className="h-px flex-1 bg-[#E5E7EB]" />
    </div>
  );
}

function CardLarge({ post }: { post: NewsItem }) {
  return (
    <article className="overflow-hidden rounded-[22px] border border-[#E5E7EB] bg-white shadow-sm">
      <div className="relative aspect-video w-full overflow-hidden">
        <Image src={post.img} alt={post.title} fill className="object-cover" />
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold leading-8 text-[#1E3A8A]">
          {post.title}
        </h3>

        <p className="mt-3 text-sm text-[#9CA3AF]">{post.date}</p>

        <Link
          href={`/tin-tuc/${post.slug}`}
          className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#EEF2FF] px-4 py-2 text-[14px] font-semibold text-[#4F67D8] transition hover:bg-[#E4EAFF]"
        >
          Xem chi tiết
          <ChevronRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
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
    <div className="rounded-[20px] border border-[#E5E7EB] bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center gap-3">
        {icon}
        <h3 className="text-[18px] font-bold text-[#1E3A8A]">{title}</h3>
      </div>

      <div className="space-y-4">
        {items.map((item, index) => (
          <Link
            key={`${item.slug}-${index}`}
            href={`/tin-tuc/${item.slug}`}
            className={`block transition hover:opacity-90 ${
              index !== items.length - 1 ? "border-b border-[#EEF2F7] pb-4" : ""
            }`}
          >
            <div className="flex items-start gap-3">
              <div className="relative h-16 w-21 shrink-0 overflow-hidden rounded-xl bg-[#EEF2FF]">
                <Image
                  src={item.img}
                  alt={item.title}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="min-w-0">
                <p className="text-sm text-[#9CA3AF]">{item.date}</p>
                <p className="mt-1 line-clamp-2 text-[15px] leading-6 text-[#4B5563]">
                  {item.title}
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
    <main className="bg-[#F5F7FB]">
      {/* HERO */}
      <section className="border-b border-[#E5E7EB] bg-[#F5F7FB]">
        <div className="mx-auto max-w-7xl px-4 py-5 md:px-6">
          <div className="text-sm text-[#6B7280]">
            <Link href="/">Trang chủ</Link>
            <span className="mx-2">›</span>
            <span className="font-semibold text-[#1E3A8A]">Tin tức</span>
          </div>

          <div className="py-14 text-center md:py-16">
            <h1 className="text-[42px] font-extrabold tracking-[-0.02em] text-[#1E3A8A] md:text-[56px]">
              TIN TỨC
            </h1>

            <p className="mx-auto mt-4 max-w-4xl text-[18px] leading-8 text-[#4B5563]">
              Cập nhật hoạt động, thông báo và các thông tin mới nhất của Nhà
              trường
            </p>
          </div>
        </div>
      </section>

      {/* TABS */}
      {/* <section className="py-8">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="flex flex-wrap gap-3">
            <button className="rounded-lg bg-[#4F67D8] px-6 py-3 text-[15px] font-semibold text-white">
              Tất cả
            </button>
            <button className="rounded-lg bg-white px-6 py-3 text-[15px] font-medium text-[#4B5563] shadow-sm">
              Tin tức
            </button>
          </div>
        </div>
      </section> */}

      {/* CONTENT */}
      <section className="pb-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 md:px-6 lg:grid-cols-[1fr_320px]">
          {/* LEFT */}
          <div className="space-y-10">
            <section>
              <SectionTitle title="Sự kiện nổi bật" />

              <div className="grid gap-6 md:grid-cols-2">
                {featuredPosts.map((post) => (
                  <CardLarge key={post.slug} post={post} />
                ))}
              </div>
            </section>

            <section>
              <SectionTitle title="Tin hoạt động" />

              <div className="grid gap-6 md:grid-cols-2">
                {activityPosts.map((post) => (
                  <CardLarge key={post.slug} post={post} />
                ))}
              </div>
            </section>

            <section>
              <SectionTitle title="Thông báo" />

              <div className="grid gap-6 md:grid-cols-2">
                {noticePosts.map((post) => (
                  <CardLarge key={post.slug} post={post} />
                ))}
              </div>
            </section>
          </div>

          {/* RIGHT */}
          <aside className="space-y-6">
            <SidebarList
              title="Tin nổi bật"
              items={hotNews}
              icon={<Newspaper className="h-5 w-5 text-[#4F67D8]" />}
            />

            <SidebarList
              title="Bài mới nhất"
              items={latestNews}
              icon={<Megaphone className="h-5 w-5 text-[#F59E0B]" />}
            />
          </aside>
        </div>
      </section>
    </main>
  );
}