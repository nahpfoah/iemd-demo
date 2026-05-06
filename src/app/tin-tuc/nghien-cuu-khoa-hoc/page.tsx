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
                Nghiên cứu khoa học trong hành trình phát triển của Trường Cán
                bộ quản lý giáo dục Thành phố Hồ Chí Minh
              </h1>

              <p className="mt-2 text-[14px] text-[#6B7280]">24/03/2026</p>
            </div>

            {/* CONTENT */}
            <div className="mt-6 space-y-6">
              <ArticleParagraph>
                <em>
                  Trong tiến trình gần 50 năm xây dựng và trưởng thành, hoạt
                  động nghiên cứu khoa học tại Trường Cán bộ quản lý giáo dục
                  Thành phố Hồ Chí Minh luôn gắn bó chặt chẽ với từng bước phát
                  triển của nhà trường qua các giai đoạn lịch sử. Từ những
                  nghiên cứu ban đầu mang tính tổng kết thực tiễn quản lý giáo
                  dục nhằm phục vụ công tác đào tạo, bồi dưỡng, đến việc từng
                  bước hình thành môi trường học thuật chuyên sâu và mở rộng hợp
                  tác nghiên cứu, nghiên cứu khoa học đã trở thành nền tảng quan
                  trọng góp phần nâng cao chất lượng bồi dưỡng cán bộ quản lý
                  giáo dục và khẳng định vai trò chuyên môn của nhà trường trong
                  lĩnh vực quản lý giáo dục.
                </em>
              </ArticleParagraph>

              <ArticleParagraph>
                <strong>
                  Giai đoạn 1976 – 1990: Hình thành nền tảng nghiên cứu phục vụ
                  đào tạo
                </strong>
                <br /> Ngay sau khi thành lập năm 1976, nhiệm vụ trọng tâm của
                nhà trường là đào tạo, bồi dưỡng đội ngũ cán bộ quản lý giáo dục
                cho các tỉnh phía Nam trong bối cảnh hệ thống giáo dục đang được
                khôi phục và tổ chức lại. Hoạt động nghiên cứu khoa học thời kỳ
                này chủ yếu mang tính tổng kết thực tiễn quản lý giáo dục nhằm
                phục vụ trực tiếp công tác giảng dạy.
                <br /> Các giảng viên vừa tham gia bồi dưỡng vừa khảo sát thực
                tế tại địa phương, xây dựng các chuyên đề về tổ chức nhà trường,
                quản lý nhân sự, lập kế hoạch giáo dục và điều hành hoạt động
                dạy học. Nhiều tài liệu bồi dưỡng được biên soạn từ kết quả
                nghiên cứu thực tiễn, tạo cơ sở khoa học ban đầu cho chương
                trình đào tạo cán bộ quản lý giáo dục.
                <br /> Trong ba năm đầu, cùng với việc mở 29 lớp bồi dưỡng cho
                3.010 học viên, hoạt động nghiên cứu đã góp phần chuẩn hóa nội
                dung đào tạo và từng bước hình thành phương pháp tiếp cận quản
                lý giáo dục dựa trên cơ sở khoa học.
              </ArticleParagraph>
              <ArticleImage
                src="/images/tin tuc 5/anh_1.png"
                alt="Chuyên gia Đức tại lớp Bồi dưõng Giám đốc các sở giáo dục năm 1982"
                caption="Chuyên gia Đức tại lớp Bồi dưõng Giám đốc các sở giáo dục năm 1982"
              />
              <ArticleImage
                src="/images/tin tuc 5/anh_2.png"
                alt="GS.Murakami tại Hội thảo tin học trong quản lý giáo dục năm 1990"
                caption="GS.Murakami tại Hội thảo tin học trong quản lý giáo dục năm 1990"
              />
              <ArticleImage
                src="/images/tin tuc 5/anh_3.png"
                alt="Các chuyên gia Đức trao đổi kinh nghiệm quản lý giáo dục với cán bộ giảng dạy của trường"
                caption="Các chuyên gia Đức trao đổi kinh nghiệm quản lý giáo dục với cán bộ giảng dạy của trường"
              />
              <ArticleParagraph>
                <strong>
                  Giai đoạn 1990 – 2008: Phát triển nghiên cứu theo hướng hệ
                  thống và đổi mới
                </strong>
                <br /> Bước sang giai đoạn đổi mới giáo dục, cùng với việc kiện
                toàn tổ chức và đổi tên trường vào năm 1990, hoạt động nghiên
                cứu khoa học của nhà trường được phát triển theo hướng hệ thống
                và bài bản hơn. Nghiên cứu dần được triển khai dưới hình thức
                các đề tài chuyên môn, chú trọng tổng kết lý luận gắn với thực
                tiễn quản lý giáo dục trong bối cảnh đất nước thực hiện công
                cuộc đổi mới. Nội dung nghiên cứu tập trung vào các vấn đề trọng
                tâm như quản lý nhà trường trong cơ chế mới, phát triển đội ngũ
                giáo viên và cán bộ quản lý, đổi mới phương thức điều hành giáo
                dục và nâng cao hiệu quả quản lý ở cơ sở giáo dục. Cùng với đó,
                nhiều hội thảo khoa học và sinh hoạt học thuật được tổ chức
                thường xuyên, góp phần hình thành môi trường nghiên cứu chuyên
                môn trong đội ngũ giảng viên. Kết quả nghiên cứu được chuyển hóa
                thành tài liệu bồi dưỡng và nội dung giảng dạy, qua đó nâng cao
                tính khoa học, tính cập nhật và tính thực tiễn của các chương
                trình đào tạo, bồi dưỡng cán bộ quản lý giáo dục.
              </ArticleParagraph>
              <ArticleImage
                src="/images/tin tuc 5/anh_4.png"
                alt="Hội thảo về công tác đào tạo, bồi dưỡng cán bộ quản lý giáo dục năm 1991"
                caption="Hội thảo về công tác đào tạo, bồi dưỡng cán bộ quản lý giáo dục năm 1991"
              />
              <ArticleImage
                src="/images/tin tuc 5/anh_5.png"
                alt="Thứ trưởng Trần Chí Đáo phát biểu tại Hội thảo của Trường năm 1991"
                caption="Thứ trưởng Trần Chí Đáo phát biểu tại Hội thảo của Trường năm 1991"
              />
              <ArticleImage
                src="/images/tin tuc 5/anh_6.png"
                alt="Hội thảo về nghiên cứu và viết dự án năm 1993"
                caption="Hội thảo về nghiên cứu và viết dự án năm 1993"
              />
              <ArticleImage
                src="/images/tin tuc 5/anh_7.png"
                alt="Tổng thanh tra giáo dục Pháp chia sẻ tại Hội thảo thanh tra giáo dục"
                caption="Tổng thanh tra giáo dục Pháp chia sẻ tại Hội thảo thanh tra giáo dục"
              />
              <ArticleImage
                src="/images/tin tuc 5/anh_8.png"
                alt="Hội thảo quốc tế thực hiện đổi mới giáo dục năm 2002"
                caption="Hội thảo quốc tế thực hiện đổi mới giáo dục năm 2002"
              />
              <ArticleImage
                src="/images/tin tuc 5/anh_9.png"
                alt="Nghiên cứu khoa học"
              />
              <ArticleImage
                src="/images/tin tuc 5/anh_10.png"
                alt="Nghiên cứu khoa học"
              />
              <ArticleParagraph>
                <strong>
                  Giai đoạn 2008 đến nay: Chuyên nghiệp hóa và hội nhập học
                  thuật
                </strong>
                <br /> Từ năm 2008 đến nay, cùng với định hướng phát triển mới,
                hoạt động nghiên cứu khoa học của Trường Cán bộ quản lý giáo dục
                Thành phố Hồ Chí Minh bước sang giai đoạn chuyên nghiệp hóa,
                chuyển từ phục vụ giảng dạy sang đóng góp tri thức cho lĩnh vực
                quản lý giáo dục. Nhà trường duy trì triển khai các đề tài
                nghiên cứu cấp cơ sở, tham gia nhiệm vụ khoa học công nghệ cấp
                Bộ và tăng cường gắn kết nghiên cứu với đổi mới chương trình bồi
                dưỡng và thực tiễn quản lý giáo dục.
                <br /> Hoạt động nghiên cứu được tổ chức ngày càng bài bản với
                100% giảng viên bảo đảm định mức giờ nghiên cứu khoa học hằng
                năm. Tổng số giờ nghiên cứu đạt 14.768,2 giờ năm 2023 và
                10.612,18 giờ năm 2025, cho thấy năng suất nghiên cứu được duy
                trì ổn định. Năng lực công bố khoa học ngày càng nâng cao: năm
                2023 có 34 bài báo, trong đó 07 bài thuộc nhóm tạp chí quốc tế
                Q2, Q3; đến năm 2025 tổng số công bố đạt 59 bài trong và ngoài
                nước.
                <br /> Dấu mốc quan trọng của giai đoạn này là sự ra đời của Tạp
                chí Khoa học quản lý giáo dục năm 2014 đã tạo diễn đàn học thuật
                chuyên ngành và thúc đẩy công bố nghiên cứu khoa học. Tạp chí
                xuất bản định kỳ 4-6 số mỗi năm, áp dụng quy trình phản biện kín
                và kiểm tra đạo văn, với điểm công trình khoa học tăng từ 0,25
                trước năm 2019 lên 0,75 từ năm 2023; đồng thời đã xuất bản các
                số chuyên đề tiếng Anh và thu hút ngày càng nhiều tác giả quốc
                tế.
                <br /> Song song với hoạt động công bố khoa học, nhà trường
                thường xuyên tổ chức các hội thảo khoa học quốc gia và quốc tế
                về quản trị giáo dục, chuyển đổi số và phát triển nguồn nhân lực
                giáo dục. Giai đoạn 2020-2025 ghi nhận nhiều hội thảo có kỷ yếu
                ISBN; riêng năm 2025 tổ chức 09 buổi sinh hoạt chuyên môn và 09
                chuyên đề khoa học, góp phần hình thành môi trường nghiên cứu
                thường xuyên trong đội ngũ giảng viên.
                <br /> Những kết quả này cho thấy từ năm 2008 đến nay, nghiên
                cứu khoa học đã trở thành một trụ cột phát triển của nhà trường,
                góp phần nâng cao chất lượng bồi dưỡng cán bộ quản lý giáo dục
                và từng bước khẳng định vị thế học thuật trong lĩnh vực quản lý
                giáo dục.
              </ArticleParagraph>
              <ArticleImage
                src="/images/tin tuc 5/anh_11.jpg"
                alt="TS.GVCC. Vũ Quảng – Hiệu trưởng cùng đại biểu tham dự Hội thảo khoa học quốc tế về ứng dụng công nghệ tự động hóa và trí tuệ nhân tạo trong giáo dục năm 2024"
                caption="TS.GVCC. Vũ Quảng – Hiệu trưởng cùng đại biểu tham dự Hội thảo khoa học quốc tế về ứng dụng công nghệ tự động hóa và trí tuệ nhân tạo trong giáo dục năm 2024"
              />
              <ArticleImage
                src="/images/tin tuc 5/anh_12.jpg"
                alt="TS.GVCC. Vũ Quảng - Hiệu trưởng tại Hội thảo khoa học năm 2025"
                caption="TS.GVCC. Vũ Quảng - Hiệu trưởng tại Hội thảo khoa học năm 2025"
              />
              <ArticleImage
                src="/images/tin tuc 5/anh_13.jpg"
                alt="Nghiệm thu đề tài nghiên cứu khoa học cấp Bộ  năm 2025 của TS.GVCC. Vũ Quảng"
                caption="Nghiệm thu đề tài nghiên cứu khoa học cấp Bộ  năm 2025 của TS.GVCC. Vũ Quảng"
              />
              <ArticleImage
                src="/images/tin tuc 5/anh_14.jpg"
                alt="Nghiệm thu đề tài khoa học và công nghệ cấp trường do TS. Lê Đình Huấn làm chủ nhiệm"
                caption="Nghiệm thu đề tài khoa học và công nghệ cấp trường do TS. Lê Đình Huấn làm chủ nhiệm"
              />
              <ArticleParagraph>
                <strong>
                  Nghiên cứu khoa học – sợi dây xuyên suốt hành trình phát triển
                </strong>
                <br /> Nhìn lại ba giai đoạn phát triển, có thể thấy hoạt động
                nghiên cứu khoa học luôn song hành cùng quá trình trưởng thành
                của Trường Cán bộ quản lý giáo dục Thành phố Hồ Chí Minh: từ
                những nghiên cứu ban đầu phục vụ trực tiếp công tác đào tạo, đến
                giai đoạn hệ thống hóa lý luận quản lý giáo dục và hiện nay là
                nghiên cứu hướng tới đổi mới, ứng dụng và hội nhập học thuật.
                <br /> Sự gắn kết chặt chẽ giữa nghiên cứu khoa học, đào tạo,
                bồi dưỡng và thực tiễn quản lý giáo dục đã tạo nên bản sắc phát
                triển riêng của nhà trường, nơi tri thức khoa học được hình
                thành từ thực tiễn và quay trở lại phục vụ thực tiễn. Trên chặng
                đường phát triển tiếp theo, nghiên cứu khoa học tiếp tục được
                xác định là động lực cốt lõi nhằm nâng cao chất lượng bồi dưỡng
                cán bộ quản lý giáo dục, góp phần đáp ứng yêu cầu đổi mới giáo
                dục và phát triển nguồn nhân lực quản lý giáo dục trong bối cảnh
                mới.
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
