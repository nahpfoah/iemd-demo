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
                Xúc động, tự hào Lễ kỷ niệm 50 năm thành lập Trường Cán bộ quản
                lý giáo dục Thành phố Hồ Chí Minh
              </h1>

              <p className="mt-2 text-[14px] text-[#6B7280]">24/03/2026</p>
            </div>

            {/* CONTENT */}
            <div className="mt-6 space-y-6">
              <ArticleParagraph>
                Ngày 24/3/2026, Trường Cán bộ quản lý giáo dục Thành phố Hồ Chí
                Minh long trọng tổ chức Lễ kỷ niệm 50 năm thành lập Trường
                (24/3/1976 - 24/3/2026), đánh dấu chặng đường nửa thế kỷ xây
                dựng, phát triển và đóng góp cho sự nghiệp giáo dục nước nhà.
              </ArticleParagraph>

              <ArticleParagraph>
                Hội nghị có sự tham dự của Đồng chí Lê Hoàng Dũng – Chuyên viên
                Ban xây dựng Đảng Phường Sài Gòn, Báo cáo viên của Hội nghị;
                Đồng chí Vũ Quảng – Bí thư Đảng ủy, Hiệu trưởng Nhà trường. Các
                đồng chí Ủy viên Ban chấp hành Đảng ủy, Cấp ủy các chi bộ trực
                thuộc cùng toàn thể đảng viên thuộc Đảng bộ Trường.
              </ArticleParagraph>
              <ArticleImage
                src="/images/tin tuc 4/anh_1.jpg"
                alt="Quang cảnh buổi lễ"
                caption="Quang cảnh buổi lễ"
              />
              <ArticleParagraph>
                Tham dự buổi lễ có TS. Nguyễn Thị Quyên Thanh - Thứ trưởng Bộ
                Giáo dục và Đào tạo, cùng đại diện lãnh đạo Bộ Giáo dục và Đào
                tạo, Công đoàn Giáo dục Việt Nam, lãnh đạo các sở giáo dục và
                đào tạo, các trường đại học, học viện, đối tác trong và ngoài
                nước; các thế hệ lãnh đạo, cán bộ, giảng viên, viên chức và đông
                đảo cựu học viên của Nhà trường qua nhiều thời kỳ.
              </ArticleParagraph>
              <ArticleImage
                src="/images/tin tuc 4/anh_2.jpg"
                alt="TS. Nguyễn Thị Quyên Thanh - Thứ trưởng Bộ Giáo dục và Đào tạo tại buổi lễ"
                caption="TS. Nguyễn Thị Quyên Thanh - Thứ trưởng Bộ Giáo dục và Đào tạo tại buổi lễ"
              />
              <ArticleParagraph>
                Về phía Nhà trường có TS. GVCC Vũ Quảng - Bí thư Đảng ủy, Hiệu
                trưởng, TS.GVC. Phan Thị Thúy Quyên - Phó Hiệu trưởng, cùng toàn
                thể viên chức và người lao động. Sự hội tụ của nhiều thế hệ thầy
                cô và học viên đã tạo nên không khí trang trọng, ấm áp, thể hiện
                truyền thống gắn bó của một cơ sở đào tạo đã đồng hành cùng sự
                phát triển của đội ngũ quản lý giáo dục Việt Nam suốt 50 năm
                qua.
              </ArticleParagraph>
              <ArticleImage
                src="/images/tin tuc 4/anh_3.jpg"
                alt="Đại biểu tham dự lễ kỷ niệm"
                caption="Đại biểu tham dự lễ kỷ niệm"
              />
              <ArticleParagraph>
                <strong>Từ những ngày đầu gian khổ đến vị thế hôm nay</strong>
                <br /> Được thành lập ngày 24/3/1976, tiền thân là Trường Cán bộ
                quản lý và Nghiệp vụ, Nhà trường ra đời trong bối cảnh đất nước
                vừa thống nhất, với nhiệm vụ đào tạo, bồi dưỡng đội ngũ cán bộ
                quản lý giáo dục phục vụ công cuộc xây dựng nền giáo dục mới.
                <br /> Qua nhiều giai đoạn phát triển và kiện toàn tổ chức,
                Trường Cán bộ quản lý giáo dục Thành phố Hồ Chí Minh từng bước
                khẳng định vai trò là trung tâm đào tạo, bồi dưỡng cán bộ quản
                lý giáo dục quan trọng của ngành giáo dục. Hàng triệu lượt cán
                bộ quản lý giáo dục trên cả nước đã tham gia các chương trình
                đào tạo, bồi dưỡng của Nhà trường, đóng góp vào quá trình đổi
                mới và nâng cao chất lượng giáo dục ở nhiều địa phương.
              </ArticleParagraph>
              <ArticleImage
                src="/images/tin tuc 4/anh_4.jpg"
                alt="TS. Đặng Huỳnh Mai cựu học viên lớp bồi dưỡng Trưởng phòng Tổ chức khóa 1 với các thế hệ lãnh đạo Trường"
                caption="TS. Đặng Huỳnh Mai cựu học viên lớp bồi dưỡng Trưởng phòng Tổ chức khóa 1 với các thế hệ lãnh đạo Trường"
              />
              <ArticleParagraph>
                <strong>Dấu ấn trí tuệ, trách nhiệm và đổi mới</strong>
                <br /> Phát biểu tại buổi lễ, TS. GVCC Vũ Quảng – Bí thư Đảng
                ủy, Hiệu trưởng Nhà trường khẳng định sứ mệnh xuyên suốt của đơn
                vị là đào tạo, bồi dưỡng đội ngũ cán bộ quản lý giáo dục, đáp
                ứng yêu cầu phát triển của ngành qua từng giai đoạn. Nhà trường
                không ngừng đổi mới nội dung, phương thức đào tạo, gắn kết chặt
                chẽ với nghiên cứu khoa học và mở rộng hợp tác nhằm nâng cao
                chất lượng quản trị giáo dục.
                <br /> Nhân dịp này, Hiệu trưởng bày tỏ sự tri ân tới Đảng, Nhà
                nước, Bộ Giáo dục và Đào tạo, các cơ quan quản lý, đối tác cùng
                các thế hệ lãnh đạo, giảng viên, viên chức, người lao động và
                học viên đã đồng hành, đóng góp cho sự phát triển của Nhà
                trường; đồng thời tưởng nhớ những nhà giáo, cán bộ đã đặt nền
                móng cho quá trình xây dựng và trưởng thành.
                <br /> Định hướng thời gian tới, Nhà trường xác định mục tiêu
                trở thành trung tâm đào tạo, bồi dưỡng cán bộ quản lý giáo dục
                có uy tín trong khu vực; xây dựng đội ngũ học viên là những nhà
                lãnh đạo đổi mới, đội ngũ giảng viên giữ vai trò dẫn dắt, lan
                tỏa tri thức và cảm hứng. Với nền tảng đã có, Nhà trường đặt
                quyết tâm tiếp tục phát triển, nâng cao vị thế và đóng góp tích
                cực cho sự nghiệp giáo dục Việt Nam.
              </ArticleParagraph>
              <ArticleImage
                src="/images/tin tuc 4/anh_5.jpg"
                alt="TS. GVCC Vũ Quảng Bí thư Đảng ủy, Hiệu trưởng Nhà trường phát biểu"
                caption="TS. GVCC Vũ Quảng Bí thư Đảng ủy, Hiệu trưởng Nhà trường phát biểu"
              />
              <ArticleParagraph>
                <strong>Sự ghi nhận kỳ vọng cho chặng đường mới</strong>
                <br /> Phát biểu tại buổi lễ, Thứ trưởng Bộ Giáo dục và Đào tạo
                Nguyễn Thị Quyên Thanh đánh giá cao những đóng góp bền bỉ của
                Nhà trường trong công tác đào tạo, bồi dưỡng đội ngũ cán bộ quản
                lý giáo dục, lực lượng giữ vai trò then chốt trong tiến trình
                đổi mới giáo dục quốc gia. Thứ trưởng nhấn mạnh, giáo dục không
                chỉ là lĩnh vực xã hội mà còn là động lực quan trọng thúc đẩy
                tăng trưởng và phát triển bền vững.
                <br /> Trong bối cảnh chuyển đổi số và sự phát triển mạnh mẽ của
                trí tuệ nhân tạo, Thứ trưởng yêu cầu công tác quản trị giáo dục
                cần chuyển mạnh từ hành chính sang phát triển, từ dựa vào kinh
                nghiệm sang dựa trên dữ liệu, từ khép kín sang mở và hội nhập.
                “Đội ngũ cán bộ quản lý chính là những người kiến tạo môi trường
                để chất lượng giáo dục được hình thành và phát triển”, Thứ
                trưởng nhấn mạnh.
                <br /> Trên cơ sở đó, Nhà trường được đề nghị tiếp tục đổi mới
                chương trình đào tạo, chú trọng trang bị năng lực tư duy toàn
                cầu, quản trị sự thay đổi, quản trị số và dữ liệu; đồng thời xây
                dựng đội ngũ giảng viên, cán bộ quản lý có trình độ cao, tăng
                cường thu hút chuyên gia, nhà khoa học tham gia giảng dạy,
                nghiên cứu.
                <br /> Thứ trưởng cũng kỳ vọng Nhà trường trở thành trung tâm
                kết nối giữa đào tạo, nghiên cứu, thực tiễn và chính sách, là
                chỗ dựa chuyên môn cho các cơ sở giáo dục và cơ quan quản lý,
                phát huy vai trò “cánh tay nối dài” của Bộ Giáo dục và Đào tạo
                tại khu vực phía Nam.
                <br /> Bày tỏ tin tưởng vào nền tảng tích lũy và khát vọng đổi
                mới của Nhà trường, Thứ trưởng Nguyễn Thị Quyên Thanh kỳ vọng
                Trường Cán bộ quản lý giáo dục Thành phố Hồ Chí Minh sẽ tiếp tục
                phát triển, giữ vai trò tiên phong trong đào tạo đội ngũ lãnh
                đạo giáo dục Việt Nam trong giai đoạn mới.
              </ArticleParagraph>
              <ArticleImage
                src="/images/tin tuc 4/anh_6.jpg"
                alt="Thứ trưởng Bộ Giáo dục và Đào tạo Nguyễn Thị Quyên Thanh phát biểu tại buổi lễ"
                caption="Thứ trưởng Bộ Giáo dục và Đào tạo Nguyễn Thị Quyên Thanh phát biểu tại buổi lễ"
              />
              <ArticleParagraph>
                <strong>Vinh danh những đóng góp tiêu biểu</strong>
                <br /> Nhân kỷ niệm 50 năm thành lập, Trường Cán bộ quản lý giáo
                dục Thành phố Hồ Chí Minh đã đón nhận nhiều phần thưởng của các
                cấp quản lý nhằm ghi nhận những đóng góp trong quá trình xây
                dựng và phát triển Nhà trường. Trong đó có Bằng khen của Bộ Giáo
                dục và Đào tạo, Cờ truyền thống của Ủy ban nhân dân Thành phố Hồ
                Chí Minh, cùng các hình thức khen thưởng như Kỷ niệm chương Vì
                sự nghiệp giáo dục, Bằng khen của Công đoàn Giáo dục Việt Nam và
                Giấy khen của Hiệu trưởng Nhà trường dành cho các tập thể, cá
                nhân tiêu biểu.
              </ArticleParagraph>
              <ArticleImage
                src="/images/tin tuc 4/anh_7.jpg"
                alt="TS. Nguyễn Thị Quyên Thanh - Thứ trưởng Bộ Giáo dục và Đào tạo trao Bằng khen của Bộ Giáo dục và Đào tạo cho TS. GVCC Vũ Quảng - Bí thư Đảng ủy, Hiệu trưởng Nhà trường"
                caption="TS. Nguyễn Thị Quyên Thanh - Thứ trưởng Bộ Giáo dục và Đào tạo trao Bằng khen của Bộ Giáo dục và Đào tạo cho TS. GVCC Vũ Quảng - Bí thư Đảng ủy, Hiệu trưởng Nhà trường"
              />
              <ArticleParagraph>
                Tại buổi lễ, TS. GVCC Vũ Quảng - Bí thư Đảng ủy, Hiệu trưởng Nhà
                trường đại diện tập thể Trường đón nhận Bằng khen của Bộ Giáo
                dục và Đào tạo do TS. Nguyễn Thị Quyên Thanh - Thứ trưởng Bộ
                Giáo dục và Đào tạo trao tặng.
              </ArticleParagraph>
              <ArticleParagraph>
                <strong>
                  Kết nối các thế hệ, tiếp nối hành trình phụng sự giáo dục
                </strong>
                <br /> Chương trình còn ghi dấu những chia sẻ đầy cảm xúc của
                các thế hệ gắn bó với Nhà trường. Cô Trần Thị Tuyết Mai đã ôn
                lại những kỷ niệm trong quá trình công tác, nhấn mạnh tinh thần
                trách nhiệm và sự tận tâm của các thế hệ cán bộ, giảng viên
                trong việc xây dựng truyền thống Nhà trường.
              </ArticleParagraph>
              <ArticleImage
                src="/images/tin tuc 4/anh_8.jpg"
                alt="TS. Trần Thị Tuyết Mai đại diện cán bộ, giảng viên chia sẻ tại buổi lễ"
                caption="TS. Trần Thị Tuyết Mai đại diện cán bộ, giảng viên chia sẻ tại buổi lễ"
              />
              <ArticleParagraph>
                TS. Đặng Huỳnh Mai - nguyên Thứ trưởng Bộ Giáo dục và Đào tạo,
                cựu học viên lớp bồi dưỡng Trưởng phòng Tổ chức khóa 1 năm 1977
                và lớp Chuyên tu Toán khóa 1 năm 1980, chia sẻ những dấu ấn sâu
                sắc trong thời gian học tập tại Trường, đồng thời khẳng định vai
                trò quan trọng của Nhà trường trong việc đào tạo, bồi dưỡng đội
                ngũ cán bộ quản lý giáo dục qua nhiều thời kỳ.
              </ArticleParagraph>
              <ArticleImage
                src="/images/tin tuc 4/anh_9.jpg"
                alt="TS. Đặng Huỳnh Mai - nguyên Thứ trưởng Bộ Giáo dục và Đào tạo, cựu học viên lớp bồi dưỡng Trưởng phòng Tổ chức khóa 1 năm 1977 chia sẻ tại buổi lễ"
                caption="TS. Đặng Huỳnh Mai - nguyên Thứ trưởng Bộ Giáo dục và Đào tạo, cựu học viên lớp bồi dưỡng Trưởng phòng Tổ chức khóa 1 năm 1977 chia sẻ tại buổi lễ"
              />
              <ArticleParagraph>
                Lễ kỷ niệm 50 năm thành lập không chỉ là dịp nhìn lại chặng
                đường đã qua mà còn mở ra định hướng phát triển mới. Trên nền
                tảng truyền thống, tri thức và tinh thần đổi mới, Trường Cán bộ
                quản lý giáo dục Thành phố Hồ Chí Minh tiếp tục hướng tới mục
                tiêu trở thành trung tâm đào tạo, bồi dưỡng và nghiên cứu quản
                lý giáo dục có uy tín, góp phần nâng cao chất lượng nguồn nhân
                lực giáo dục Việt Nam trong giai đoạn phát triển mới.
              </ArticleParagraph>
              <ArticleParagraph><em>Một số hình ảnh tại buổi lễ:</em></ArticleParagraph>
              <ArticleImage
                src="/images/tin tuc 4/anh_10.jpg"
                alt="TS. Nguyễn Thị Quyên Thanh - Thứ trưởng Bộ Giáo dục và Đào tạo tặng hoa"
                caption="TS. Nguyễn Thị Quyên Thanh - Thứ trưởng Bộ Giáo dục và Đào tạo tặng hoa"
              />
              <ArticleImage
                src="/images/tin tuc 4/anh_11.jpg"
                alt="Ông Nguyễn Văn Hiếu - Giám đốc Sở Giáo dục và Đào tạo TP. Hồ Chí Minh tặng hoa"
                caption="Ông Nguyễn Văn Hiếu - Giám đốc Sở Giáo dục và Đào tạo TP. Hồ Chí Minh tặng hoa"
              />
              <ArticleImage
                src="/images/tin tuc 4/anh_12.jpg"
                alt="TS. Cảnh Chí Dũng - Phó vụ trưởng Vụ Tổ chức Cán bộ, Bộ Giáo dục và Đào tạo công bố các Quyết định khen thưởng"
                caption="TS. Cảnh Chí Dũng - Phó vụ trưởng Vụ Tổ chức Cán bộ, Bộ Giáo dục và Đào tạo công bố các Quyết định khen thưởng"
              />
              <ArticleImage
                src="/images/tin tuc 4/anh_13.jpg"
                alt="TS. Nguyễn Thị Quyên Thanh - Thứ trưởng Bộ Giáo dục và Đào tạo trao bằng khen của Bộ cho 4 cá nhân có thành tích xuất sắc năm học 2024-20025"
                caption="TS. Nguyễn Thị Quyên Thanh - Thứ trưởng Bộ Giáo dục và Đào tạo trao bằng khen của Bộ cho 4 cá nhân có thành tích xuất sắc năm học 2024-20025"
              />
              <ArticleImage
                src="/images/tin tuc 4/anh_14.jpg"
                alt="Ông Hồ Như Duyến, Trưởng Văn phòng phía Nam Công đoàn Giáo dục Việt Nam, trao Bằng khen của Công đoàn cho TS. GVCC Vũ Quảng"
                caption="Ông Hồ Như Duyến, Trưởng Văn phòng phía Nam Công đoàn Giáo dục Việt Nam, trao Bằng khen của Công đoàn cho TS. GVCC Vũ Quảng"
              />
              <ArticleImage
                src="/images/tin tuc 4/anh_15.jpg"
                alt="Ủy ban nhân dân TP.Hồ Chí Minh tặng cờ thi đua cho Trường"
                caption="Ủy ban nhân dân TP.Hồ Chí Minh tặng cờ thi đua cho Trường"
              />
              <ArticleImage
                src="/images/tin tuc 4/anh_16.jpg"
                alt="TS. GVCC Vũ Quảng, Hiệu trưởng trao kỷ niệm chương “Vì sự nghiệp giáo dục” cho các thầy cô đã có những đóng góp tiêu biểu"
                caption="TS. GVCC Vũ Quảng, Hiệu trưởng trao kỷ niệm chương “Vì sự nghiệp giáo dục” cho các thầy cô đã có những đóng góp tiêu biểu"
              />
              <ArticleImage
                src="/images/tin tuc 4/anh_17.jpg"
                alt="hình ảnh trong buổi lễ"
              />
              <ArticleImage
                src="/images/tin tuc 4/anh_18.jpg"
                alt="hình ảnh trong buổi lễ"
              />
              <ArticleImage
                src="/images/tin tuc 4/anh_19.jpg"
                alt="hình ảnh trong buổi lễ"
              />
              <ArticleImage
                src="/images/tin tuc 4/anh_20.jpg"
                alt="hình ảnh trong buổi lễ"
              />
              <ArticleImage
                src="/images/tin tuc 4/anh_21.jpg"
                alt="hình ảnh trong buổi lễ"
              />
              <ArticleImage
                src="/images/tin tuc 4/anh_22.jpg"
                alt="Các tiết mục văn nghệ chào mừng buổi lễ"
                caption="Các tiết mục văn nghệ chào mừng buổi lễ"
              />
              <ArticleImage
                src="/images/tin tuc 4/anh_23.jpg"
                alt="hình ảnh trong buổi lễ"
              />
              <ArticleImage
                src="/images/tin tuc 4/anh_24.jpg"
                alt="hình ảnh trong buổi lễ"
              />
              <ArticleImage
                src="/images/tin tuc 4/anh_25.jpg"
                alt="hình ảnh trong buổi lễ"
              />
              <ArticleImage
                src="/images/tin tuc 4/anh_26.jpg"
                alt="hình ảnh trong buổi lễ"
              />
              <ArticleImage
                src="/images/tin tuc 4/anh_27.jpg"
                alt="hình ảnh trong buổi lễ"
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
