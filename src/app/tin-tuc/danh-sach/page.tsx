import Link from "next/link";
import Image from "next/image";
import { Search, Calendar, ChevronRight } from "lucide-react";

type NewsItem = {
  slug: string;
  title: string;
  date: string;
  desc: string;
  img: string;
  group: "Tin tức" | "Hoạt động" | "Sự kiện";
};

const allNews: NewsItem[] = [
  {
    slug: "nang-tam-nang-luc-cong-bo-quoc-te-tai-truong-quan-ly-giao-duc-thanh-pho-ho-chi-minh",
    title:
      "Nâng tầm năng lực công bố quốc tế tại Trường Cán bộ quản lý giáo dục Thành phố Hồ Chí Minh",
    date: "14/04/2026",
    desc: "Buổi chia sẻ chuyên đề về hội thảo quốc tế và công bố khoa học với sự tham gia của chuyên gia đến từ Đại học Temple và Đại học Sư phạm Malang.",
    img: "/images/tin tuc 1/tin-tuc-2.jpg",
    group: "Tin tức",
  },
  {
    slug: "tap-huan-trien-khai-ung-dung-so-tay-dang-vien",
    title:
      "Đảng uỷ Trường Cán bộ quản lý giáo dục Thành phố Hồ Chí Minh tập huấn triển khai ứng dụng sổ tay Đảng viên điện tử",
    date: "14/04/2026",
    desc: "Hội nghị tập huấn sử dụng ứng dụng Sổ tay đảng viên điện tử nhằm hiện đại hóa công tác quản lý và nâng cao chất lượng sinh hoạt Đảng.",
    img: "/images/tin tuc 2/anh_1.jpg",
    group: "Tin tức",
  },
  {
    slug: "nha-giao-ts-dang-huynh-mai",
    title:
      "NGND. TS Đặng Huỳnh Mai: Nữ Thứ trưởng từ “Cánh đồng tri thức” số 7 Nguyễn Bỉnh Khiêm",
    date: "14/04/2026",
    desc: "Chân dung nhà giáo tiêu biểu gắn bó với hành trình phát triển của giáo dục Việt Nam và dấu ấn tại Trường Cán bộ quản lý giáo dục TP.HCM.",
    img: "/images/tin tuc 3/anh_1.jpg",
    group: "Tin tức",
  },
  {
    slug: "le-ky-niem-50-nam",
    title:
      "Xúc động, tự hào Lễ kỷ niệm 50 năm thành lập Trường Cán bộ quản lý giáo dục Thành phố Hồ Chí Minh",
    date: "24/03/2026",
    desc: "Dấu mốc 50 năm xây dựng và phát triển của Nhà trường với sự tham dự của lãnh đạo Bộ Giáo dục và Đào tạo cùng nhiều thế hệ cán bộ, giảng viên, học viên.",
    img: "/images/tin tuc 4/anh_1.jpg",
    group: "Sự kiện",
  },
  {
    slug: "nghien-cuu-khoa-hoc",
    title:
      "Nghiên cứu khoa học trong hành trình phát triển của Trường Cán bộ quản lý giáo dục Thành phố Hồ Chí Minh",
    date: "24/03/2026",
    desc: "Nhìn lại các giai đoạn phát triển của hoạt động nghiên cứu khoa học gắn với tiến trình đào tạo, bồi dưỡng và hội nhập học thuật của Nhà trường.",
    img: "/images/tin tuc 5/anh_1.png",
    group: "Tin tức",
  },
  {
    slug: "hoi-thao-50-nam",
    title:
      "Hội thao chào mừng 50 năm thành lập Trường Cán bộ quản lý giáo dục Thành phố Hồ Chí Minh",
    date: "24/03/2026",
    desc: "Hoạt động thể thao sôi nổi, gắn kết viên chức và người lao động trong chuỗi sự kiện chào mừng 50 năm thành lập Nhà trường.",
    img: "/images/tin tuc 6/anh_1.jpg",
    group: "Sự kiện",
  },
  {
    slug: "50-nam-phat-trien-csvc",
    title:
      "Từ những phòng học đơn sơ đầu tiên đến hệ thống đào tạo, bồi dưỡng hiện đại: 50 năm phát triển cơ sở vật chất của Trường Cán bộ quản lý giáo dục Thành phố Hồ Chí Minh",
    date: "24/03/2026",
    desc: "Hành trình phát triển cơ sở vật chất của Nhà trường từ giai đoạn đầu khó khăn đến hệ thống đào tạo, bồi dưỡng và nội trú ngày càng hiện đại.",
    img: "/images/tin tuc 7/anh_1.png",
    group: "Tin tức",
  },
];

function GroupBadge({ group }: { group: NewsItem["group"] }) {
  const styles =
    group === "Tin tức"
      ? "border-[#DBEAFE] bg-[#EFF6FF] text-[#2563EB]"
      : group === "Hoạt động"
        ? "border-[#FDE68A] bg-[#FFFBEB] text-[#D97706]"
        : "border-[#E9D5FF] bg-[#FAF5FF] text-[#7C3AED]";

  return (
    <span
      className={`rounded-full border px-3 py-1 text-xs font-semibold ${styles}`}
    >
      {group}
    </span>
  );
}

function NewsItemCard({ item }: { item: NewsItem }) {
  return (
    <article className="overflow-hidden rounded-[24px] border border-[#E5E7EB] bg-white shadow-sm transition hover:shadow-md">
      <div className="flex flex-col md:flex-row">
        <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#EEF2FF] md:w-[320px]">
          <Image
            src={item.img}
            alt={item.title}
            fill
            className="object-cover"
          />
        </div>

        <div className="flex flex-1 flex-col p-5 md:p-6">
          <div className="flex flex-wrap items-center gap-3">
            <GroupBadge group={item.group} />

            <div className="flex items-center gap-2 text-sm text-[#9CA3AF]">
              <Calendar className="h-4 w-4" />
              <span>{item.date}</span>
            </div>
          </div>

          <h2 className="mt-4 text-[22px] font-bold leading-8 text-[#1E3A8A]">
            {item.title}
          </h2>

          <p className="mt-3 text-[15px] leading-7 text-[#4B5563]">
            {item.desc}
          </p>

          <div className="mt-5">
            <Link
              href={`/tin-tuc/${item.slug}`}
              className="inline-flex items-center gap-2 rounded-xl bg-[#EEF2FF] px-4 py-2 text-sm font-semibold text-[#4F67D8] transition hover:bg-[#E2E8FF]"
            >
              Xem chi tiết
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function NewsListPage() {
  return (
    <main className="bg-[#F6F8FC]">
      {/* HERO */}
      <section className="border-b border-[#E5E7EB] bg-[linear-gradient(180deg,#F6F6FD_0%,#EEF2FF_100%)]">
        <div className="mx-auto max-w-7xl px-4 py-5 md:px-6">
          <div className="text-sm text-[#6B7280]">
            <Link href="/">Trang chủ</Link>
            <span className="mx-2">›</span>
            <Link href="/tin-tuc">Tin tức</Link>
            <span className="mx-2">›</span>
            <span className="font-semibold text-[#1E3A8A]">
              Danh sách bài viết
            </span>
          </div>

          <div className="py-12 md:py-14">
            <h1 className="text-[38px] font-extrabold tracking-[-0.02em] text-[#1E3A8A] md:text-[52px]">
              DANH SÁCH TIN TỨC
            </h1>

            <p className="mx-auto mt-4 max-w-4xl text-[17px] leading-8 text-[#4B5563]">
              Tổng hợp toàn bộ các bài viết, hoạt động và sự kiện nổi bật của
              Trường Cán bộ quản lý giáo dục Thành phố Hồ Chí Minh.
            </p>
          </div>
        </div>
      </section>

      {/* SEARCH BAR UI ONLY */}
      <section className="py-8">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="rounded-[20px] border border-[#E5E7EB] bg-white p-4 shadow-sm">
            <div className="flex items-center gap-3 rounded-xl border border-[#E5E7EB] px-4 py-3">
              <Search className="h-4 w-4 text-[#9CA3AF]" />
              <input
                type="text"
                placeholder="Tìm kiếm bài viết..."
                className="w-full bg-transparent text-sm outline-none placeholder:text-[#9CA3AF]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* LIST */}
      <section className="pb-16">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-[28px] font-extrabold text-[#1E3A8A]">
              Tất cả bài viết
            </h2>
            <p className="text-sm text-[#6B7280]">{allNews.length} bài viết</p>
          </div>

          <div className="space-y-6">
            {allNews.map((item) => (
              <NewsItemCard key={item.slug} item={item} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
