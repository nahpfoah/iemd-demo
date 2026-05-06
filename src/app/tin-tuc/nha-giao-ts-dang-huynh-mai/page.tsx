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
                NGND. TS Đặng Huỳnh Mai: Nữ Thứ trưởng từ “Cánh đồng tri thức”
                số 7 Nguyễn Bỉnh Khiêm
              </h1>

              <p className="mt-2 text-[14px] text-[#6B7280]">14/04/2026</p>
            </div>

            {/* CONTENT */}
            <div className="mt-6 space-y-6">
              <ArticleParagraph>
                Trong dòng chảy của giáo dục Việt Nam sau ngày đất nước thống
                nhất, có những nhà giáo mà hành trình cá nhân gắn liền với sự
                trưởng thành của cả một ngành. NGND. TS Đặng Huỳnh Mai - nguyên
                Thứ trưởng Bộ Giáo dục và Đào tạo, là một chân dung tiêu biểu
                như thế. Từ một học viên chuyên tu tại Trường Cán bộ quản lý
                giáo dục Thành phố Hồ Chí Minh, Bà đã từng bước trưởng thành
                bằng nghị lực, tri thức và tinh thần phụng sự, để rồi trở thành
                người tham gia hoạch định những chính sách quan trọng của nền
                giáo dục nước nhà.
              </ArticleParagraph>
              <ArticleImage
                src="/images/tin tuc 3/anh_1.jpg"
                alt="NGND. TS Đặng Huỳnh Mai – nguyên Thứ trưởng Bộ Giáo dục và Đào tạo"
                caption="NGND. TS Đặng Huỳnh Mai – nguyên Thứ trưởng Bộ Giáo dục và Đào tạo"
              />
              <ArticleParagraph>
                <strong>
                  Từ lớp học hậu chiến đến nền tảng khoa học quản lý giáo dục
                </strong>
                <br />
                Ngay sau giải phóng miền Nam, Bà Đặng Huỳnh Mai là học viên khóa
                đầu tiên lớp Trưởng phòng Tổ chức cán bộ dành cho các tỉnh phía
                Nam, tại ngôi trường số 7 Nguyễn Bỉnh Khiêm Thành phố Hồ Chí
                Minh. Tại đây, Bà được học với những trí thức lớn như Thầy Đức
                Minh - Phó Viện trưởng Viện Khoa học Giáo dục Việt Nam, người đã
                truyền cảm hứng về vai trò của khoa học giáo dục trong quản lý
                đội ngũ nhà giáo.
                <br />
                Dấu ấn đặc biệt của Bà là khóa Chuyên tu Toán 1, khai giảng
                4/10/1980. Trong 3 năm, Bà và đồng nghiệp phải hoàn thành chương
                trình 4 năm của Đại học Sư phạm với cường độ học tập khắt khe,
                từ giải tích đến lý luận quản lý. Đây không chỉ là nơi rèn kiến
                thức mà còn mài giũa nhân cách lãnh đạo: học thật, thi thật,
                không xin điểm, sẵn sàng phản biện thầy cô khi cần.
              </ArticleParagraph>
              <ArticleParagraph>
                <strong>
                  1.000 ngày chuyên tu hun đúc nghị lực và bản lĩnh
                </strong>
                <br />
                Thời bao cấp, Bà vừa theo học chuyên tu, vừa nuôi con nhỏ ngay
                tại ký túc xá trường trong suốt 1.000 ngày khóa học. Những lời
                dạy của Thầy Hiệu trưởng Năm Diêu: “Điều lớn lao nhất không phải
                nơi ta đứng mà là hướng ta đi” trở thành kim chỉ nam cho cuộc
                đời Bà.
                <br />
                Từ việc len lén bán gạo để cải thiện cuộc sống đến những bữa cơm
                sân trường ngập khói bếp, Bà đã vượt qua gian khó bằng nghị lực
                và quyết tâm. Chính sự nghiêm túc ấy khiến những người thầy khó
                tính nhất như Thầy Trần Tráng cũng xúc động trong ngày lễ bế
                giảng khóa học.
              </ArticleParagraph>
              <ArticleParagraph>
                <strong>Những quyết sách gắn với thực tiễn giáo dục</strong>
                <br />
                Trên cương vị lãnh đạo, Bà đặc biệt chú trọng công tác quản lý
                đội ngũ thông qua việc hoàn thiện chính sách cán bộ, nâng lương
                và đào tạo lực lượng nòng cốt cho các địa phương. Đồng thời, Bà
                tích cực tham gia chỉ đạo đổi mới giáo dục tiểu học và phổ
                thông, từ chương trình đến phương pháp dạy học, luôn tâm niệm
                rằng “mọi lý thuyết đều là màu xám, chỉ có cây đời là mãi mãi
                xanh tươi”. Không chỉ để lại dấu ấn trong các quyết sách giáo
                dục, hành trình của Bà còn trở thành biểu tượng của tinh thần
                hiếu học, ý chí vượt khó và sự tri ân sâu sắc đối với nghề
                “trồng người”, tiếp nối truyền thống của Trường Cán bộ quản lý
                giáo dục Thành phố Hồ Chí Minh.
              </ArticleParagraph>
              <ArticleParagraph>
                <strong>Truyền cảm hứng và sự tiếp nối của các thế hệ</strong>
                <br />
                Thành công của NGND. TS Đặng Huỳnh Mai không chỉ được ghi nhận
                bằng những danh hiệu hay cương vị lãnh đạo, mà còn ở giá trị lan
                tỏa đối với các thế hệ làm giáo dục hôm nay. Từ ký túc xá giản
                dị những năm bao cấp đến diễn đàn quản lý giáo dục quốc gia,
                hành trình của Bà là minh chứng rằng tri thức chỉ thực sự có ý
                nghĩa khi gắn với trách nhiệm xã hội và khát vọng cống hiến. Câu
                chuyện cuộc đời Bà cũng chính là hình ảnh thu nhỏ của truyền
                thống Trường Cán bộ quản lý giáo dục Thành phố Hồ Chí Minh, nơi
                biến khó khăn thành động lực và nuôi dưỡng những người làm giáo
                dục bằng niềm tin bền bỉ vào tương lai.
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
