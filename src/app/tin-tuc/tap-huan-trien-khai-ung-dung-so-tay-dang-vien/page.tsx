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
                Đảng uỷ Trường Cán bộ quản lý giáo dục Thành phố Hồ Chí Minh tập
                huấn triển khai úng dụng sổ tay Đảng viên điện tử
              </h1>

              <p className="mt-2 text-[14px] text-[#6B7280]">14/04/2026</p>
            </div>

            {/* CONTENT */}
            <div className="mt-6 space-y-6">
              <ArticleParagraph>
                Sáng ngày 07/4/2026, Đảng ủy Trường Cán bộ quản lý giáo dục
                Thành phố Hồ Chí Minh đã tổ chức Hội nghị tập huấn sử dụng ứng
                dụng &quot;Sổ tay đảng viên điện tử&quot; nhằm hiện đại hóa công
                tác quản lý và nâng cao chất lượng sinh hoạt Đảng trong toàn
                Đảng bộ
              </ArticleParagraph>

              <ArticleParagraph>
                Hội nghị có sự tham dự của Đồng chí Lê Hoàng Dũng – Chuyên viên
                Ban xây dựng Đảng Phường Sài Gòn, Báo cáo viên của Hội nghị;
                Đồng chí Vũ Quảng – Bí thư Đảng ủy, Hiệu trưởng Nhà trường. Các
                đồng chí Ủy viên Ban chấp hành Đảng ủy, Cấp ủy các chi bộ trực
                thuộc cùng toàn thể đảng viên thuộc Đảng bộ Trường.
              </ArticleParagraph>
              <ArticleParagraph>
                Phát biểu khai mạc, đồng chí Vũ Quảng – Bí thư Đảng ủy, Hiệu
                trưởng Nhà trường nhấn mạnh việc ứng dụng công nghệ thông tin là
                yêu cầu tất yếu trong giai đoạn hiện nay. Đồng chí chỉ đạo các
                Chi bộ có trách nhiệm hướng dẫn chi tiết và quản lý chặt chẽ tài
                khoản cá nhân của đảng viên; thường xuyên kiểm tra, báo cáo tiến
                độ và kết quả thực hiện quy định sử dụng ứng dụng tại đơn vị.
                Mỗi cán bộ, đảng viên cần coi việc nghiên cứu, sử dụng thành
                thạo ứng dụng là một trong những nhiệm vụ lớn trong công tác xây
                dựng Đảng.
              </ArticleParagraph>
              <ArticleParagraph>
                Tại buổi tập huấn, đồng chí Lê Hoàng Dũng đã trực tiếp hướng dẫn
                các nội dung chuyên môn kỹ thuật bao gồm:
                <br />- Quy trình thiết lập phần mềm theo phân cấp và sử dụng
                các chức năng cốt lõi của Sổ tay đảng viên điện tử.
                <br />- Hướng dẫn thao tác trên phần mềm Cơ sở dữ liệu đảng viên
                3.0 thông qua cả thiết bị di động (smartphone) và trình duyệt
                web.
                <br />- Trao đổi, giải đáp cụ thể các thắc mắc của đảng viên
                trong quá trình tiếp cận ứng dụng mới.
              </ArticleParagraph>
              <ArticleParagraph>
                Ứng dụng Sổ tay đảng viên điện tử được đánh giá là bước đột phá
                giúp thuận tiện trong việc học tập nghị quyết, tra cứu tài liệu
                và tương tác hai chiều với tổ chức Đảng. Giúp Bí thư chi bộ tối
                ưu hóa công tác quản lý nghiệp vụ, tiếp nhận ý kiến phản hồi và
                truyền đạt thông báo từ Đảng ủy cấp trên đến đảng viên một cách
                nhanh chóng, kịp thời nhất.
              </ArticleParagraph>
              <ArticleParagraph>
                Hội nghị kết thúc với sự nhất trí cao, thể hiện quyết tâm của
                Đảng bộ Trường Cán bộ quản lý giáo dục Thành phố Hồ Chí Minh
                trong việc đổi mới phương thức hoạt động, hướng tới sự minh bạch
                và hiệu quả trong kỷ nguyên số.
              </ArticleParagraph>
              <ArticleImage
                src="/images/tin tuc 2/anh_2.jpg"
                alt="Quang cảnh buổi chia sẻ"
              />
              <ArticleImage
                src="/images/tin tuc 2/anh_3.jpg"
                alt="Quang cảnh buổi chia sẻ"
              />
              <ArticleImage
                src="/images/tin tuc 2/anh_4.jpg"
                alt="Quang cảnh buổi chia sẻ"
              />
              <ArticleImage
                src="/images/tin tuc 2/anh_5.jpg"
                alt="Quang cảnh buổi chia sẻ"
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
