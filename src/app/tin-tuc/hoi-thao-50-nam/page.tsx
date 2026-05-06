import Link from "next/link";
import Image from "next/image";
import { Newspaper, Megaphone } from "lucide-react";

type SidePost = {
  title: string;
  date: string;
};

const hotNews: SidePost[] = [
  {
    title: "Khai giảng lớp cao cấp lý luận chính trị khóa 2026 - 2027",
    date: "30/04/2026",
  },
  {
    title: "Hội nghị triển khai hoạt động khoa học và công nghệ",
    date: "29/04/2026",
  },
  {
    title: "Thông báo tiếp nhận viên chức năm 2026",
    date: "24/04/2026",
  },
];

const latestNews: SidePost[] = [
  {
    title: "Thông báo tuyển sinh lớp bồi dưỡng lãnh đạo cấp phòng",
    date: "24/04/2026",
  },
  {
    title: "Thông báo tuyển dụng viên chức năm 2026",
    date: "29/04/2026",
  },
  {
    title: "Hợp tác liên kết đào tạo với đại học quốc tế",
    date: "14/04/2026",
  },
];

function ArticleImage({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption?: string;
}) {
  return (
    <figure className="overflow-hidden rounded-2xl bg-[#EEF2FF]">
      <div className="relative w-full">
        <Image
          src={src}
          alt={alt}
          width={1600}
          height={900}
          className="h-auto w-full object-cover"
        />
      </div>
      {caption ? (
        <figcaption className="border-t border-[#E5E7EB] bg-white px-4 py-3 text-center text-[10px] italic text-[#4B5563]">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

function ArticleParagraph({ children }: { children: React.ReactNode }) {
  return <p className="text-[17px] leading-8 text-[#374151]">{children}</p>;
}

function SidebarList({
  title,
  items,
  icon,
}: {
  title: string;
  items: SidePost[];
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
          <div
            key={index}
            className={
              index !== items.length - 1 ? "border-b border-[#EEF2F7] pb-4" : ""
            }
          >
            <p className="text-sm text-[#9CA3AF]">{item.date}</p>
            <p className="mt-1 text-[15px] leading-6 text-[#4B5563]">
              {item.title}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function NewsDetailPage() {
  return (
    <main className="bg-[#F6F8FC]">
      <section className="py-10">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 md:px-6 lg:grid-cols-[1fr_320px]">
          {/* LEFT */}
          <article className="min-w-0 rounded-3xl border border-[#E5E7EB] bg-white p-6 shadow-sm md:p-10">
            {/* HEADER */}
            <div className="border-b border-[#EEF2F7] pb-5">
              <p className="mb-2 text-[13px] font-semibold text-[#1E3A8A]">
                Tin tức - Sự kiện
              </p>

              <h1 className="text-[24px] font-bold uppercase leading-snug text-[#111827] md:text-[24px]">
                Hội thao chào mừng 50 năm thành lập Trường Cán bộ quản lý giáo
                dục Thành phố Hồ Chí Minh
              </h1>

              <p className="mt-2 text-[14px] text-[#6B7280]">24/03/2026</p>
            </div>

            {/* CONTENT */}
            <div className="mt-6 space-y-6">
              <ArticleParagraph>
                Hướng tới kỷ niệm 50 năm thành lập Trường Cán bộ quản lý giáo
                dục Thành phố Hồ Chí Minh (1976 - 2026), Ban chấp hành Công đoàn
                trường đã tổ chức hoạt động thể dục thể thao trong không khí sôi
                nổi, đoàn kết và hào hứng dành cho đội ngũ viên chức và người
                lao động nhà trường.
              </ArticleParagraph>
              <ArticleParagraph>
                Chương trình Hội thao được tổ chức nhằm tạo sân chơi lành mạnh,
                góp phần nâng cao sức khỏe thể chất, đời sống tinh thần cho đội
                ngũ cán bộ, giảng viên và người lao động, đồng thời tăng cường
                giao lưu, gắn kết giữa các đơn vị trong toàn Trường. Các nội
                dung thi đấu: Pickleball (đôi Nam - Nữ), Ném bóng vào ly, Bịt
                mắt đập bóng và Nhảy bao bố. Buổi Hội thao diễn ra sôi nổi trong
                tinh thần trung thực, đoàn kết, các vận động viên đã thi đấu
                nhiệt tình, cống hiến nhiều phần tranh tài hấp dẫn, thu hút sự
                cổ vũ đông đảo của cổ động viên.
              </ArticleParagraph>
              <ArticleParagraph>
                Kết thúc chương trình, Ban Tổ chức đã trao giải thưởng cho nội
                dung thi đấu gồm 01 giải Nhất, 01 giải Nhì và 02 giải Ba cho 04
                nội dung thi thuộc 04 Tổ Công đoàn, với tổng giá trị giải thưởng
                lên đến 30.000.000 đồng, góp phần động viên tinh thần VC&NLĐ
                tham gia và lan tỏa phong trào rèn luyện thể dục thể thao.
              </ArticleParagraph>
              <ArticleParagraph>
                Hoạt động thể dục thể thao là điểm nhấn ý nghĩa trong chuỗi sự
                kiện chào mừng 50 năm thành lập Nhà trường, đồng thời góp phần
                khẳng định nét đẹp văn hóa công sở, tinh thần đồng đội, nâng cao
                tính năng động, đoàn kết và khát vọng phát triển bền vững của
                tập thể Trường Cán bộ quản lý giáo dục Thành phố Hồ Chí Minh
                trong giai đoạn mới.
              </ArticleParagraph>
              <ArticleParagraph>
                <em>Một số hình ảnh tại Hội thao:</em>
              </ArticleParagraph>
              <ArticleImage
                src="/images/tin tuc 6/anh_1.jpg"
                alt="Hội thao chào mừng 50 năm"
              />
              <ArticleImage
                src="/images/tin tuc 6/anh_2.jpg"
                alt="Hội thao chào mừng 50 năm"
              />
              <ArticleImage
                src="/images/tin tuc 6/anh_3.jpg"
                alt="Hội thao chào mừng 50 năm"
              />
              <ArticleImage
                src="/images/tin tuc 6/anh_4.jpg"
                alt="Hội thao chào mừng 50 năm"
              />
              <ArticleImage
                src="/images/tin tuc 6/anh_5.jpg"
                alt="Hội thao chào mừng 50 năm"
              />
              <ArticleImage
                src="/images/tin tuc 6/anh_6.jpg"
                alt="Hội thao chào mừng 50 năm"
              />
              <ArticleImage
                src="/images/tin tuc 6/anh_7.jpg"
                alt="Hội thao chào mừng 50 năm"
              />
              <ArticleImage
                src="/images/tin tuc 6/anh_8.jpg"
                alt="Hội thao chào mừng 50 năm"
              />
            </div>

            <div className="mt-8">
              <Link
                href="/tin-tuc"
                className="text-sm font-semibold text-[#2563EB]"
              >
                ← Quay lại danh sách
              </Link>
            </div>
          </article>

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
