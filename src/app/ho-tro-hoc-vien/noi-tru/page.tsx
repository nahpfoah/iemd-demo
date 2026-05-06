import Link from "next/link";

const posts = [
  {
    slug: "gioi-thieu-ky-tuc-xa",
    title:
      "Nhà khách - Khu nội trú Trường Cán bộ quản lý giáo dục TP.HCM",
    desc: "Nhà khách và Khu nội trú Trường Cán bộ quản lý giáo dục Thành phố Hồ Chí Minh tọa lạc tại số 7 Nguyễn Bỉnh Khiêm, phường Bến Nghé, Quận 1, Thành phố Hồ Chí Minh.",
    img: "/images/noi-tru-1.jpg",
  },
  {
    slug: "gioi-thieu-khu-noi-tru",
    title:
      "Khu nội trú Trường Cán bộ quản lý giáo dục TP.HCM chào đón học viên",
    desc: "Được sự quan tâm của Bộ Giáo dục và Đào tạo, nhiều năm qua, khu Nội trú nhà C của trường đã được nâng cấp, sửa chữa để đón chào các đoàn cán bộ, giảng viên, học viên, sinh viên từ nhiều vùng miền trên cả nước tham gia kiến tập, thực tế tại Thành phố mang tên Bác.",
    img: "/images/noi-tru-2.jpg",
  },
  {
    slug: "noi-quy-ky-tuc-xa",
    title: "Nội quy ký túc xá (Nội trú)",
    desc: "Đến với ký túc xá và nhà khách Trường Cán bộ quản lý giáo dục TP.HCM, quý khách (học viên, sinh viên nội trú và khách thuê phòng) vui lòng thực hiện một số quy định sau:",
    img: "/images/noi-tru-3.jpg",
  },
];

export default function NoiTruListPage() {
  return (
    <main className="bg-[#F8FAFC]">
      {/* HERO */}
      <section className="border-b border-[#E5E7EB] bg-[linear-gradient(180deg,#F6F6FD_0%,#EEF2FF_100%)]">
        <div className="mx-auto max-w-7xl px-4 py-5 md:px-6">
          {/* breadcrumb */}
          <div className="text-sm text-[#6B7280]">
            <Link href="/">Trang chủ</Link>
            <span className="mx-2">›</span>
            <Link href="/ho-tro-hoc-vien">Hỗ trợ học viên</Link>
            <span className="mx-2">›</span>
            <span className="font-semibold text-[#1E3A8A]">Nội trú</span>
          </div>

          {/* title */}
          <div className="py-14 text-center md:py-16">
            <h1 className="text-[42px] font-extrabold tracking-[-0.02em] text-[#1E3A8A] md:text-[56px]">
              THÔNG TIN KÝ TÚC XÁ
            </h1>

            {/* <p className="mx-auto mt-4 max-w-3xl text-[18px] leading-8 text-[#4B5563]">
              Danh sách thông tin về khu nội trú, nhà khách và các quy định lưu
              trú dành cho học viên
            </p> */}
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="py-12 pb-16">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="overflow-hidden rounded-[28px] border border-[#E5E7EB] bg-white shadow-sm">
            {/* HEADER */}
            <div className="border-b border-[#EEF2F7] px-6 py-5 md:px-8">
              <h2 className="text-[26px] font-extrabold text-[#1E3A8A]">
                Thông tin ký túc xá
              </h2>
            </div>

            {/* LIST */}
            <div className="px-6 py-6 md:px-8">
              <div className="space-y-8">
                {posts.map((item, index) => (
                  <div
                    key={item.slug}
                    className={`flex flex-col gap-5 pb-8 md:flex-row ${
                      index !== posts.length - 1
                        ? "border-b border-dashed border-[#D1D5DB]"
                        : ""
                    }`}
                  >
                    {/* IMAGE */}
                    <div className="h-32.5 w-full shrink-0 overflow-hidden rounded-2xl bg-[#EEF2FF] md:w-55">
                      <img
                        src={item.img}
                        alt={item.title}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    {/* CONTENT */}
                    <div className="flex min-w-0 flex-1 flex-col">
                      <h3 className="text-[22px] font-bold leading-8 text-[#1E3A8A]">
                        {item.title}
                      </h3>

                      <p className="mt-3 text-[15px] leading-7 text-[#4B5563]">
                        {item.desc}
                      </p>

                      <div className="mt-5 flex justify-end">
                        <Link
                          href={`/ho-tro-hoc-vien/noi-tru/${item.slug}`}
                          className="inline-flex items-center rounded-xl bg-[#1E3A8A] px-5 py-3 text-sm font-semibold text-white transition hover:opacity-95"
                        >
                          Xem chi tiết...
                        </Link>
                      </div>
                    </div>
                  </div>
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