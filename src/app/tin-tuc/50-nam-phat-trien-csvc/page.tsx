"use client";

import Link from "next/link";
import Image from "next/image";
import { Newspaper, Megaphone, ArrowLeft } from "lucide-react";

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
    <figure className="my-8 overflow-hidden rounded-xl border border-[#E5E7EB] bg-white shadow-sm lg:my-10">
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
        <figcaption className="border-t border-[#E5E7EB] bg-[#f8f9fa] px-6 py-3.5 text-center text-[14px] italic text-[#6B7280]">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

function ArticleParagraph({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[16px] leading-[1.8] text-[#374151] lg:text-[17px] [&>strong]:mb-2 [&>strong]:mt-8 [&>strong]:block [&>strong]:text-[18px] [&>strong]:font-bold [&>strong]:text-[#283890] lg:[&>strong]:text-[20px]">
      {children}
    </p>
  );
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
    <div className="rounded-[24px] border-t-[6px] border-t-[#bf1e2e] bg-white p-6 shadow-md md:p-8">
      <div className="mb-6 flex items-center gap-4 border-b border-[#E5E7EB] pb-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#fecc4f]/30 text-[#283890]">
          {icon}
        </div>
        <h3 className="text-[20px] font-black uppercase text-[#283890] lg:text-[22px]">
          {title}
        </h3>
      </div>

      <div className="space-y-5">
        {items.map((item, index) => (
          <Link
            key={index}
            href="#"
            className={`group block ${
              index !== items.length - 1 ? "border-b border-[#E5E7EB] pb-5" : ""
            }`}
          >
            <p className="text-[14px] font-bold text-[#bf1e2e] transition-colors group-hover:text-[#9e1826]">
              {item.date}
            </p>
            <p className="mt-2 text-[15px] font-bold leading-[1.6] text-[#4B5563] transition-colors group-hover:text-[#283890] lg:text-[16px]">
              {item.title}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function NewsDetailPage() {
  return (
    <main className="bg-[#f8f9fa]">
      <section className="py-10 lg:py-14">
        <div className="mx-auto grid max-w-[1440px] gap-8 px-4 md:px-6 lg:grid-cols-[1fr_360px] lg:gap-10 lg:px-8 xl:grid-cols-[1fr_400px]">
          
          {/* LEFT - ARTICLE CONTENT */}
          <article className="min-w-0 rounded-[28px] border border-[#E5E7EB] border-t-[5px] border-t-[#283890] bg-white p-6 shadow-sm md:p-10 lg:p-12">
            
            {/* BREADCRUMB BÀI VIẾT */}
            <div className="mb-6 flex items-center gap-3">
              <span className="inline-block rounded bg-[#bf1e2e] px-3 py-1 text-[12px] font-bold uppercase tracking-wider text-white shadow-sm">
                Tin tức - Sự kiện
              </span>
              <span className="text-[14px] font-medium text-[#6B7280]">
                24/03/2026
              </span>
            </div>

            {/* HEADER - ĐỔI MÀU ĐEN THÀNH MÀU XANH NAVY (#283890) */}
            <div className="border-b border-[#E5E7EB] pb-6">
              <h1 className="text-[26px] font-bold leading-[1.4] text-[#283890] md:text-[28px] lg:text-[32px]">
                Từ những phòng học đơn sơ đầu tiên đến hệ thống đào tạo, bồi
                dưỡng hiện đại: 50 năm phát triển cơ sở vật chất của Trường Cán
                bộ quản lý giáo dục Thành phố Hồ Chí Minh
              </h1>
            </div>

            {/* CONTENT */}
            <div className="mt-8 space-y-5">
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
                Những năm đầu sau khi thành lập, cơ sở vật chất của nhà
                trường còn hạn chế, chủ yếu tận dụng các phòng học sẵn có để tổ
                chức các lớp bồi dưỡng cán bộ quản lý giáo dục cho các tỉnh phía
                Nam. Trong bối cảnh đất nước vừa thống nhất, nhiệm vụ ưu tiên là
                duy trì hoạt động đào tạo liên tục, từng bước ổn định môi trường
                học tập và làm việc.
                <br /><br />
                Dù điều kiện còn khó khăn, việc hình thành các khu học
                tập và sinh hoạt ban đầu đã tạo nền móng cho hoạt động đào tạo,
                bồi dưỡng lâu dài, đáp ứng nhu cầu cấp thiết về xây dựng đội ngũ
                cán bộ quản lý giáo dục thời kỳ khôi phục hệ thống giáo dục.
              </ArticleParagraph>

              <ArticleParagraph>
                <strong>Mở rộng cơ sở đào tạo cùng tiến trình đổi mới</strong>
                Bước sang giai đoạn đổi mới từ những năm 1990, cùng với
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
                Từ năm 2008 đến nay, cùng với định hướng phát triển theo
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
                Quá trình đầu tư xây dựng cơ sở vật chất của Trường Cán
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

            {/* QUAY LẠI */}
            <div className="mt-12 border-t border-[#E5E7EB] pt-8">
              <Link
                href="/tin-tuc"
                className="group inline-flex items-center gap-2 rounded-xl bg-[#f8f9fa] px-5 py-2.5 text-[15px] font-bold text-[#4B5563] transition hover:bg-[#bf1e2e] hover:text-white"
              >
                <ArrowLeft className="h-5 w-5 transition-transform group-hover:-translate-x-1" />
                Quay lại danh sách Tin tức
              </Link>
            </div>
          </article>

          {/* RIGHT - SIDEBAR STICKY */}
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