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
                Nâng tầm năng lực công bố quốc tế tại Trường Cán bộ quản lý giáo
                dục Thành phố Hồ Chí Minh
              </h1>

              <p className="mt-2 text-[14px] text-[#6B7280]">14/04/2026</p>
            </div>

            {/* CONTENT */}
            <div className="mt-6 space-y-6">
              <ArticleParagraph>
                Sáng ngày 14/4/2026, Trường Cán bộ quản lý giáo dục Thành phố Hồ
                Chí Minh đã tổ chức buổi chia sẻ chuyên đề “Nâng cao năng lực
                tham gia hội thảo quốc tế và công bố khoa học trên tạp chí quốc
                tế” tại phòng họp 2, với sự tham dự của TS. GVCC. Vũ Quảng -
                Hiệu trưởng Nhà trường, TS. GVC. Phan Thị Thúy Quyên - Phó Hiệu
                trưởng cùng lãnh đạo các khoa, phòng và đông đảo giảng viên,
                viên chức.
              </ArticleParagraph>

              <ArticleImage
                src="/images/tin tuc 1/tin-tuc-2.jpg"
                alt="Quang cảnh buổi chia sẻ"
                caption="Quang cảnh buổi chia sẻ"
              />

              <ArticleParagraph>
                Chương trình có sự đồng hành của GS. Jacqueline A. Mccafferty
                đến từ Trường Đại học Temple (Philadelphia, Hoa Kỳ); TS.
                Rochmawati, TS. Ibrahim, TS. Evi Eliyanah Trường Đại học Sư phạm
                Malang, Indonesia.
              </ArticleParagraph>

              <ArticleImage
                src="/images/tin tuc 1/tin-tuc-3.jpg"
                alt="Trao tặng quà lưu niệm"
                caption="Trao tặng quà lưu niệm, ghi dấu ấn hợp tác giữa Trường Cán bộ quản lý giáo dục TP. Hồ Chí Minh và Đại học Temple."
              />
              <ArticleImage
                src="/images/tin tuc 1/tin-tuc-4.jpg"
                alt="Trao tặng quà lưu niệm"
                caption="Trao tặng quà lưu niệm, ghi dấu ấn hợp tác giữa Trường Cán bộ quản lý giáo dục TP. Hồ Chí Minh và Đại học Temple."
              />
              <ArticleParagraph>
                Phát biểu khai mạc, TS. GVCC. Vũ Quảng nhấn mạnh vai trò then
                chốt của công bố khoa học quốc tế trong bối cảnh hội nhập giáo
                dục toàn cầu ngày càng sâu rộng. Theo đó, Nhà trường xác định
                việc nâng cao năng lực nghiên cứu và công bố quốc tế cho đội ngũ
                giảng viên không chỉ là nhiệm vụ trọng tâm mà còn là giải pháp
                chiến lược nhằm gia tăng năng lực cạnh tranh học thuật, từng
                bước khẳng định vị thế và uy tín của Trường Cán bộ quản lý giáo
                dục Thành phố Hồ Chí Minh trên bản đồ giáo dục và nghiên cứu khu
                vực, quốc tế.
              </ArticleParagraph>

              <ArticleImage
                src="/images/tin tuc 1/tin-tuc-5.jpg"
                alt="Hiệu trưởng phát biểu khai mạc"
                caption="TS. GVCC. Vũ Quảng - Hiệu trưởng phát biểu khai mạc"
              />

              <ArticleParagraph>
                Diễn giả ThS. Rob Sheppard - Phó Giám đốc Trung tâm Ngôn ngữ và
                Văn hóa, Đại học Temple (Hoa Kỳ) đã đi sâu phân tích các nội
                dung cốt lõi nhằm nâng cao năng lực hội nhập học thuật quốc tế.
              </ArticleParagraph>

              <ArticleParagraph>
                Về chiến lược tham gia hội thảo quốc tế, diễn giả nhấn mạnh kinh
                nghiệm từ Temple University trong việc lựa chọn hội thảo phù hợp
                với hướng nghiên cứu, ưu tiên các diễn đàn có phản biện nghiêm
                ngặt, đồng thời xây dựng lộ trình tham gia theo từng giai đoạn
                phát triển học thuật cá nhân. Việc chuẩn bị bản tóm tắt cần rõ
                ràng, có tính mới và bám sát thông báo mời gửi bài để tăng khả
                năng được chấp nhận.
              </ArticleParagraph>

              <ArticleImage
                src="/images/tin tuc 1/tin-tuc-6.jpg"
                alt="Diễn giả ThS. Rob Sheppard"
                caption="Diễn giả ThS. Rob Sheppard - Phó Giám đốc Trung tâm Ngôn ngữ và Văn hóa, Đại học Temple (Hoa Kỳ) tại buổi chia sẻ"
              />

              <ArticleParagraph>
                Đối với kỹ năng viết và gửi bài cho các hội thảo tại châu Âu và
                Mỹ, diễn giả đặc biệt lưu ý cấu trúc bài viết theo chuẩn IMRaD,
                cách xây dựng lập luận học thuật chặt chẽ, trích dẫn theo các
                chuẩn quốc tế (APA, Harvard…), cũng như quy trình phản biện hai
                chiều. Bên cạnh đó, việc hiểu rõ văn hóa học thuật và yêu cầu
                của từng khu vực giúp tác giả điều chỉnh giọng văn và cách tiếp
                cận phù hợp.
              </ArticleParagraph>

              <ArticleParagraph>
                Về kỹ năng trình bày học thuật, người tham dự được hướng dẫn
                cách thiết kế slide ngắn gọn, nhấn mạnh đóng góp mới, kết hợp kỹ
                năng diễn đạt, quản lý thời gian và xử lý câu hỏi phản biện.
                Diễn giả cũng khẳng định giá trị của việc công bố trong kỷ yếu
                hội thảo quốc tế không chỉ là bước đệm để phát triển thành bài
                báo tạp chí, mà còn là kênh quan trọng để mở rộng mạng lưới học
                thuật, gia tăng trích dẫn và khẳng định vị thế nghiên cứu của cá
                nhân trong cộng đồng khoa học quốc tế.
              </ArticleParagraph>

              <ArticleImage
                src="/images/tin tuc 1/tin-tuc-7.jpg"
                alt="Các đại biểu chụp hình lưu niệm"
                caption="TS. GVCC. Vũ Quảng; ThS. Rob Sheppard cùng các đại biểu chụp hình lưu niệm"
              />

              <ArticleParagraph>
                Buổi chia sẻ không chỉ cung cấp kiến thức chuyên môn mà còn tạo
                nên diễn đàn học thuật cởi mở, thúc đẩy trao đổi hai chiều giữa
                chuyên gia quốc tế và đội ngũ giảng viên của Trường Cán bộ quản
                lý giáo dục TP. Hồ Chí Minh; qua đó, giảng viên có cơ hội tiếp
                cận sâu hơn với các chuẩn mực nghiên cứu và công bố quốc tế,
                đồng thời định hình rõ nét lộ trình phát triển học thuật cá
                nhân. Nhiều câu hỏi chuyên sâu gắn với thực tiễn đã được đặt ra
                và thảo luận sôi nổi, thể hiện tinh thần cầu thị và sự quan tâm
                nghiêm túc của người tham dự đối với hoạt động công bố khoa học
                quốc tế. Đây được xem là hoạt động thiết thực, mang ý nghĩa
                chiến lược, góp phần nâng cao chất lượng đội ngũ và mở rộng cơ
                hội hội nhập học thuật cho Nhà trường trong thời gian tới.
              </ArticleParagraph>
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
