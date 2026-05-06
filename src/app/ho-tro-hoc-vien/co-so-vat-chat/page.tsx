import Link from "next/link";
import PageHero from "@/src/components/Pagehero";

const posts = [
  {
    slug: "phong-quan-tri-thiet-bi-to-chuc-toa-dam",
    title:
      "Phòng Quản trị - Thiết bị tổ chức tọa đàm: “Công tác quản lý nội trú, cơ sở vật chất và y tế của Trường Cán bộ quản lý giáo dục TP. Hồ Chí Minh trong bối cảnh mới”",
    desc: "Thực hiện chương trình công tác năm học 2018-2019 của Trường Cán bộ quản lý giáo dục Thành phố Hồ Chí Minh, chiều ngày 19/12/2018, tại phòng hội thảo B, Phòng Quản trị - Thiết bị tổ chức tọa đàm: “Công tác quản lý nội trú, cơ sở vật chất và y tế của Trường Cán bộ quản lý giáo dục Thành phố Hồ Chí Minh trong bối cảnh mới”.",
    img: "/images/co-so-vat-chat-1.jpg",
  },
  {
    slug: "cham-soc-suc-khoe-dinh-ky",
    title:
      "Chăm sóc sức khỏe định kỳ cho công chức, viên chức và người lao động Trường Cán bộ quản lý giáo dục Thành phố Hồ Chí Minh",
    desc: "Thực hiện chương trình công tác năm học 2017-2018, trong tháng 5 và tháng 6 năm 2018, Trường Cán bộ quản lý giáo dục Thành phố Hồ Chí Minh tổ chức khám sức khỏe định kỳ cho toàn thể công chức, viên chức và người lao động (CC,VC&NLĐ).",
    img: "/images/co-so-vat-chat-2.jpg",
  },
  {
    slug: "giang-duong-thong-minh",
    title: "Giảng đường thông minh và xu thế dạy học bằng công nghệ cao",
    desc: "Khu giảng đường mới của Trường Cán bộ quản lý giáo dục Thành phố Hồ Chí Minh sau thời gian cải tạo, sửa chữa đã trở nên độc đáo và đầy đủ tiện nghi hiện đại hơn.",
    img: "/images/co-so-vat-chat-3.jpg",
  },
  {
    slug: "thong-tin-hinh-anh-nha-khach",
    title: "Thông tin, hình ảnh nhà khách",
    desc: "Thông tin, hình ảnh nhà khách.",
    img: "/images/co-so-vat-chat-4.jpg",
  },
  {
    slug: "thong-tin-hinh-anh-ve-ky-tuc-xa",
    title: "Thông tin, hình ảnh về ký túc xá",
    desc: "Thông tin, hình ảnh về ký túc xá.",
    img: "/images/co-so-vat-chat-5.jpg",
  },
  {
    slug: "thong-tin-hinh-anh-ve-hoi-truong",
    title: "Thông tin, hình ảnh về hội trường",
    desc: "Thông tin, hình ảnh về hội trường.",
    img: "/images/co-so-vat-chat-6.jpg",
  },
];

function FacilityListItem({
  slug,
  title,
  desc,
  img,
  isLast,
}: {
  slug: string;
  title: string;
  desc: string;
  img: string;
  isLast: boolean;
}) {
  return (
    <div
      className={`flex flex-col gap-5 pb-8 md:flex-row ${
        !isLast ? "border-b border-dashed border-[#D1D5DB]" : ""
      }`}
    >
      {/* IMAGE */}
      <div className="h-32.5 w-full shrink-0 overflow-hidden rounded-2xl bg-[#EEF2FF] md:w-55">
        <img
          src={img}
          alt={title}
          className="h-full w-full object-cover"
        />
      </div>

      {/* CONTENT */}
      <div className="flex min-w-0 flex-1 flex-col">
        <h3 className="text-[22px] font-bold leading-8 text-[#1E3A8A]">
          {title}
        </h3>

        <p className="mt-3 text-[15px] leading-7 text-[#4B5563]">{desc}</p>

        <div className="mt-5 flex justify-end">
          <Link
            href={`/ho-tro-hoc-vien/co-so-vat-chat/${slug}`}
            className="inline-flex items-center rounded-xl bg-[#1E3A8A] px-5 py-3 text-sm font-semibold text-white transition hover:opacity-95"
          >
            Xem chi tiết...
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function CoSoVatChatPage() {
  return (
    <main className="bg-[#F8FAFC]">
      <PageHero
        title="CƠ SỞ VẬT CHẤT"
        breadcrumbs={[
          { label: "Trang chủ", href: "/" },
          { label: "Hỗ trợ học viên", href: "/ho-tro-hoc-vien" },
          { label: "Cơ sở vật chất" },
        ]}
      />

      {/* CONTENT */}
      <section className="py-12 pb-16">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="overflow-hidden rounded-[28px] border border-[#E5E7EB] bg-white shadow-sm">
            {/* HEADER */}
            <div className="border-b border-[#EEF2F7] px-6 py-5 md:px-8">
              <h2 className="text-[26px] font-extrabold text-[#1E3A8A]">
                Thông tin hình ảnh
              </h2>
            </div>

            {/* LIST */}
            <div className="px-6 py-6 md:px-8">
              <div className="space-y-8">
                {posts.map((item, index) => (
                  <FacilityListItem
                    key={item.slug}
                    slug={item.slug}
                    title={item.title}
                    desc={item.desc}
                    img={item.img}
                    isLast={index === posts.length - 1}
                  />
                ))}
              </div>

              {/* PAGINATION */}
              <div className="mt-8 flex items-center justify-center gap-4 text-sm">
                <span className="text-[#6B7280]">(Hiển thị 10 bài/trang)</span>

                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1E3A8A] font-semibold text-white">
                  1
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}