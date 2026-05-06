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
                Từ những phòng học đơn sơ đầu tiên đến hệ thống đào tạo, bồi
                dưỡng hiện đại: 50 năm phát triển cơ sở vật chất của Trường Cán
                bộ quản lý giáo dục Thành phố Hồ Chí Minh
              </h1>

              <p className="mt-2 text-[14px] text-[#6B7280]">24/03/2026</p>
            </div>

            {/* CONTENT */}
            <div className="mt-6 space-y-6">
              <ArticleParagraph>
                Trong hành trình gần 50 năm xây dựng và phát triển, cùng với
                nhiệm vụ đào tạo và bồi dưỡng cán bộ quản lý giáo dục, Trường
                Cán bộ quản lý giáo dục Thành phố Hồ Chí Minh luôn chú trọng đầu
                tư cơ sở vật chất như một yếu tố nền tảng bảo đảm chất lượng đào
                tạo, bồi dưỡng. Từ những ngày đầu, nhiều thử thách đến hệ thống
                cơ sở đào tạo khang trang hiện nay, mỗi công trình đều phản ánh
                một bước chuyển mình của nhà trường.
              </ArticleParagraph>
              <ArticleParagraph>
                <strong>Xây dựng nền tảng trong giai đoạn đầu</strong>
                <br /> Những năm đầu sau khi thành lập, cơ sở vật chất của nhà
                trường còn hạn chế, chủ yếu tận dụng các phòng học sẵn có để tổ
                chức các lớp bồi dưỡng cán bộ quản lý giáo dục cho các tỉnh phía
                Nam. Trong bối cảnh đất nước vừa thống nhất, nhiệm vụ ưu tiên là
                duy trì hoạt động đào tạo liên tục, từng bước ổn định môi trường
                học tập và làm việc.
                <br /> Dù điều kiện còn khó khăn, việc hình thành các khu học
                tập và sinh hoạt ban đầu đã tạo nền móng cho hoạt động đào tạo,
                bồi dưỡng lâu dài, đáp ứng nhu cầu cấp thiết về xây dựng đội ngũ
                cán bộ quản lý giáo dục thời kỳ khôi phục hệ thống giáo dục.
              </ArticleParagraph>

              <ArticleParagraph>
                <strong>Mở rộng cơ sở đào tạo cùng tiến trình đổi mới</strong>
                <br /> Bước sang giai đoạn đổi mới từ những năm 1990, cùng với
                việc kiện toàn tổ chức và mở rộng nhiệm vụ đào tạo, nhà trường
                từng bước đầu tư nâng cấp các hạng mục cơ sở vật chất phục vụ
                giảng dạy và nghiên cứu. Các khu nhà chức năng được cải tạo, bổ
                sung phòng học và không gian sinh hoạt chuyên môn, góp phần nâng
                cao điều kiện học tập cho học viên đến từ nhiều địa phương.
              </ArticleParagraph>
              <ArticleImage
                src="/images/tin tuc 7/anh_1.png"
                alt="Học viên lớp bồi dưỡng nữ cán bộ quản lý giáo dục chương trình 4 năm 1998 chụp ảnh tại trường"
                caption="Học viên lớp bồi dưỡng nữ cán bộ quản lý giáo dục chương trình 4 năm 1998 chụp ảnh tại trường"
              />
              <ArticleImage
                src="/images/tin tuc 7/anh_2.png"
                alt="GS Murakami hướng dẫn kỹ thuật máy vi tính"
                caption="GS Murakami hướng dẫn kỹ thuật máy vi tính"
              />
              <ArticleImage
                src="/images/tin tuc 7/anh_3.png"
                alt="Phòng máy tính"
                caption="Phòng máy tính"
              />
              <ArticleImage
                src="/images/tin tuc 7/anh_4.png"
                alt="Phòng học ngoại ngữ năm 2000"
                caption="Phòng học ngoại ngữ năm 2000"
              />

              <ArticleParagraph>
                Việc phát triển cơ sở vật chất trong giai đoạn này gắn liền với
                định hướng nâng cao chất lượng bồi dưỡng, chuyển từ đào tạo, bồi
                dưỡng mang tính tình thế sang đào tạo, bồi dưỡng có hệ thống,
                chú trọng trao đổi học thuật và thực hành quản lý giáo dục.
              </ArticleParagraph>
              <ArticleImage
                src="/images/tin tuc 7/anh_5.png"
                alt="Bộ trưởng Nguyễn Minh Hiển và Hiệu trưởng Hoàng Tâm Sơn cắt băng khánh thành nhà A"
                caption="Bộ trưởng Nguyễn Minh Hiển và Hiệu trưởng Hoàng Tâm Sơn cắt băng khánh thành nhà A"
              />
              <ArticleParagraph>
                <strong>
                  Hiện đại hóa cơ sở vật chất trong giai đoạn phát triển mới
                </strong>
                <br /> Từ năm 2008 đến nay, cùng với định hướng phát triển theo
                hướng chuyên nghiệp và hội nhập, nhà trường đẩy mạnh cải tạo và
                hiện đại hóa hệ thống cơ sở đào tạo, bồi dưỡng. Các khu nhà A,
                B, C được đầu tư cải tạo thường xuyên nhằm đáp ứng đồng thời nhu
                cầu giảng dạy, lưu trú và tổ chức hoạt động học thuật.
              </ArticleParagraph>
              <ArticleImage
                src="/images/tin tuc 7/anh_6.jpg"
                alt="Cán bộ viên chức và người lao động trước khu nhà C năm 2026"
                caption="Cán bộ viên chức và người lao động trước khu nhà C năm 2026"
              />
              <ArticleParagraph>
                Cùng với việc nâng cấp cơ sở vật chất, nhà trường đẩy mạnh đầu
                tư hệ thống công nghệ thông tin phục vụ giảng dạy và quản lý đào
                tạo. Nhiều phòng học được trang bị hệ thống dạy học trực tuyến,
                góp phần triển khai mô hình đào tạo, bồi dưỡng linh hoạt, kết
                hợp trực tiếp và trực tuyến, phù hợp với xu hướng chuyển đổi số
                trong giáo dục.
              </ArticleParagraph>
              <ArticleImage
                src="/images/tin tuc 7/anh_7.jpg"
                alt="Phòng họp 2 được trang bị đầy đủ thiết bị kết nối trực tuyến"
                caption="Phòng họp 2 được trang bị đầy đủ thiết bị kết nối trực tuyến"
              />
              <ArticleParagraph>
                Hoạt động dịch vụ nội trú cũng ghi nhận sự phát triển rõ nét.
                Nếu năm 2022 nhà trường phục vụ 3.925 lượt khách nội trú, thì
                đến năm 2025 con số này đã tăng lên 7.849 lượt, gần gấp đôi sau
                ba năm. Khu ký túc xá được cải tạo đồng bộ, phục vụ học viên các
                lớp bồi dưỡng, học sinh tham gia chương trình đào tạo và sinh
                viên lưu trú dài hạn.
              </ArticleParagraph>
              <ArticleImage
                src="/images/tin tuc 7/anh_8.jpg"
                alt="Cơ sở vật chất khang trang tại số 7 Nguyễn Bỉnh Khiêm, Phường Sài Gòn"
                caption="Cơ sở vật chất khang trang tại số 7 Nguyễn Bỉnh Khiêm, Phường Sài Gòn"
              />
              <ArticleParagraph>
                Bên cạnh đó, thư viện nhà trường hiện quản lý khoảng 10.000 đầu
                sách, đồng thời từng bước chuyển đổi sang mô hình thư viện số
                mở, tạo điều kiện cho giảng viên và học viên tiếp cận nguồn học
                liệu linh hoạt hơn trong môi trường học tập hiện đại.
              </ArticleParagraph>
              <ArticleParagraph>
                <strong>
                  Cơ sở vật chất – động lực nâng cao chất lượng đào tạo, bồi
                  dưỡng
                </strong>
                <br /> Quá trình đầu tư xây dựng cơ sở vật chất của Trường Cán
                bộ quản lý giáo dục Thành phố Hồ Chí Minh không chỉ nhằm mở rộng
                quy mô đào tạo mà còn phản ánh định hướng phát triển chiến lược
                qua từng giai đoạn. Từ việc bảo đảm điều kiện đào tạo, bồi dưỡng
                trong thời kỳ đầu, nâng cấp phục vụ đổi mới giáo dục, đến hiện
                đại hóa đáp ứng chuyển đổi số, mỗi bước phát triển đều gắn chặt
                với mục tiêu nâng cao chất lượng bồi dưỡng cán bộ quản lý giáo
                dục.
              </ArticleParagraph>
              <ArticleImage
                src="/images/tin tuc 7/anh_9.jpg"
                alt="Khu nhà C"
                caption="Khu nhà C"
              />
              <ArticleParagraph>
                Trong giai đoạn phát triển mới, việc tiếp tục hoàn thiện hạ tầng
                đào tạo, bồi dưỡng theo hướng hiện đại, linh hoạt và số hóa được
                xem là nền tảng quan trọng để nhà trường nâng cao năng lực đào
                tạo, bồi dưỡng đáp ứng yêu cầu đổi mới quản trị giáo dục và hội
                nhập.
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
