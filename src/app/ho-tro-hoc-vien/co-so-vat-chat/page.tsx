"use client";

import Link from "next/link";
import Image from "next/image";
import PageHero from "@/src/components/Pagehero";
import { ChevronRight } from "lucide-react";

const posts = [
  {
    slug: "phong-quan-tri-thiet-bi-to-chuc-toa-dam",
    title:
      "Phòng Quản trị - Thiết bị tổ chức tọa đàm: “Công tác quản lý nội trú, cơ sở vật chất và y tế của Trường Cán bộ quản lý giáo dục TP. Hồ Chí Minh trong bối cảnh mới”",
    desc: "Thực hiện chương trình công tác năm học 2018-2019 của Trường Cán bộ quản lý giáo dục Thành phố Hồ Chí Minh, chiều ngày 19/12/2018, tại phòng hội thảo B, Phòng Quản trị - Thiết bị tổ chức tọa đàm...",
    img: "/images/tin tuc 7/anh_6.jpg", // Cập nhật đường dẫn ảnh mẫu
  },
  {
    slug: "cham-soc-suc-khoe-dinh-ky",
    title:
      "Chăm sóc sức khỏe định kỳ cho công chức, viên chức và người lao động",
    desc: "Thực hiện chương trình công tác năm học 2017-2018, trong tháng 5 và tháng 6 năm 2018, Trường Cán bộ quản lý giáo dục Thành phố Hồ Chí Minh tổ chức khám sức khỏe định kỳ cho toàn thể công chức, viên chức và người lao động (CC,VC&NLĐ).",
    img: "/images/tin tuc 7/anh_7.jpg",
  },
  {
    slug: "giang-duong-thong-minh",
    title: "Giảng đường thông minh và xu thế dạy học bằng công nghệ cao",
    desc: "Khu giảng đường mới của Trường Cán bộ quản lý giáo dục Thành phố Hồ Chí Minh sau thời gian cải tạo, sửa chữa đã trở nên độc đáo và đầy đủ tiện nghi hiện đại hơn.",
    img: "/images/tin tuc 7/anh_8.jpg",
  },
  {
    slug: "thong-tin-hinh-anh-nha-khach",
    title: "Thông tin, hình ảnh nhà khách",
    desc: "Hệ thống nhà khách tiện nghi, sạch sẽ, đáp ứng nhu cầu lưu trú ngắn ngày cho các chuyên gia và học viên.",
    img: "/images/tin tuc 7/anh_1.png",
  },
  {
    slug: "thong-tin-hinh-anh-ve-ky-tuc-xa",
    title: "Thông tin, hình ảnh về ký túc xá",
    desc: "Ký túc xá thoáng mát, an ninh, trang bị đầy đủ các vật dụng thiết yếu phục vụ quá trình học tập và lưu trú nội trú.",
    img: "/images/tin tuc 7/anh_2.png",
  },
  {
    slug: "thong-tin-hinh-anh-ve-hoi-truong",
    title: "Thông tin, hình ảnh về hội trường",
    desc: "Hội trường lớn với sức chứa hàng trăm chỗ ngồi, hệ thống âm thanh ánh sáng hiện đại phục vụ các hội thảo, hội nghị lớn.",
    img: "/images/tin tuc 7/anh_3.png",
  },
];

function FacilityListItem({
  slug,
  title,
  desc,
  img,
}: {
  slug: string;
  title: string;
  desc: string;
  img: string;
}) {
  return (
    <div className="group flex flex-col gap-6 rounded-[24px] border-2 border-[#E5E7EB] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#bf1e2e] hover:shadow-lg md:flex-row md:items-center lg:gap-8 lg:p-8">
      {/* KHOẢNG ẢNH: Dùng Image component và aspect ratio chuẩn */}
      <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden rounded-xl bg-[#f4f5f7] md:w-[280px] lg:w-[360px]">
        <Image
          src={img}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* NỘI DUNG */}
      <div className="flex min-w-0 flex-1 flex-col justify-center">
        <h3 className="line-clamp-2 text-[20px] font-black uppercase leading-[1.4] tracking-tight text-[#283890] transition-colors duration-300 group-hover:text-[#bf1e2e] lg:text-[24px]">
          {title}
        </h3>

        <p className="mt-4 line-clamp-3 text-[16px] leading-[1.7] text-[#4B5563] lg:text-[17px]">
          {desc}
        </p>

        {/* NÚT BẤM */}
        <div className="mt-8 flex justify-start md:justify-end">
          <Link
            href={`/ho-tro-hoc-vien/co-so-vat-chat/${slug}`}
            className="inline-flex items-center gap-2 rounded-xl bg-[#bf1e2e] px-6 py-3 text-[15px] font-bold text-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-[#9e1826] hover:shadow-md"
          >
            Xem chi tiết
            <ChevronRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function CoSoVatChatPage() {
  return (
    <main className="bg-[#f8f9fa]">
      <PageHero
        title="CƠ SỞ VẬT CHẤT"
        description="Thông tin chi tiết và hình ảnh thực tế về hệ thống cơ sở vật chất, trang thiết bị phục vụ học tập và lưu trú tại Trường."
        breadcrumbs={[
          { label: "Trang chủ", href: "/" },
          { label: "Hỗ trợ học viên", href: "/ho-tro-hoc-vien" },
          { label: "Cơ sở vật chất" },
        ]}
      />

      {/* DANH SÁCH BÀI VIẾT (CARDS) */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 md:px-6 lg:px-8">
          
          <div className="mb-10 border-l-4 border-[#bf1e2e] pl-5">
            <h2 className="text-[32px] font-black uppercase tracking-tight text-[#283890] md:text-[36px] lg:text-[40px]">
              THÔNG TIN & HÌNH ẢNH
            </h2>
            <div className="mt-3 flex items-center gap-3">
              <div className="h-1.5 w-12 rounded-full bg-[#bf1e2e]" />
              <div className="h-1.5 w-4 rounded-full bg-[#fecc4f]" />
            </div>
          </div>

          <div className="space-y-6 lg:space-y-8">
            {posts.map((item) => (
              <FacilityListItem
                key={item.slug}
                slug={item.slug}
                title={item.title}
                desc={item.desc}
                img={item.img}
              />
            ))}
          </div>

          {/* PHÂN TRANG (PAGINATION) */}
          <div className="mt-16 flex flex-col items-center justify-center gap-4 sm:flex-row sm:justify-between border-t-2 border-[#E5E7EB] pt-8">
            <span className="text-[15px] font-medium text-[#6B7280]">
              Hiển thị 1 - 6 của 6 kết quả
            </span>

            <div className="flex items-center gap-2">
              <span className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-xl bg-[#283890] text-[16px] font-bold text-white shadow-md transition-transform hover:-translate-y-1">
                1
              </span>
              {/* Nếu có trang 2, 3 thì render ở đây */}
              {/* <span className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-xl border-2 border-[#E5E7EB] bg-white text-[16px] font-bold text-[#4B5563] transition-colors hover:border-[#283890] hover:text-[#283890]">
                2
              </span> */}
            </div>
          </div>

        </div>
      </section>
    </main>
  );
}