"use client";

import Link from "next/link";
import Image from "next/image";
import { ChevronRight, Home, ArrowRight } from "lucide-react";

// Dữ liệu mẫu cho sidebar Bài viết liên quan
const relatedUnits = [
  { title: "Phòng Quản lý Đào tạo và Khoa học công nghệ", href: "/don-vi/phong-ban/quan-ly-dao-tao-khcn" },
  { title: "Phòng Tài chính – Quản trị", href: "/don-vi/phong-ban/tai-chinh-quan-tri" },
  { title: "Tạp chí Khoa học Quản lý Giáo dục", href: "/don-vi/phong-ban/tap-chi" },
  { title: "Khoa Khoa học Quản lý", href: "/don-vi/khoa-chuyen-mon/khoa-hoc-quan-ly" },
  { title: "Trung tâm Đào tạo và Tư vấn giáo dục", href: "/don-vi/trung-tam/dao-tao-tu-van" },
  { title: "Trung tâm Ngoại ngữ - Tin học", href: "/don-vi/trung-tam/ngoai-ngu-tin-hoc" },
];

export default function PhongTaiChinhQuanTriPage() {
  return (
    <main className="bg-white">
      {/* breadcumb */}
      <div className="bg-[#F8FAFC] border-b border-gray-100 py-3 md:py-4">
        <div className="mx-auto max-w-[1440px] px-4 md:px-6 lg:px-8">
          <nav className="flex text-[14px] md:text-[15px] text-[#4B5563]">
            <ol className="flex items-center space-x-1.5 md:space-x-2 overflow-x-auto whitespace-nowrap scrollbar-hide">
              <li>
                <Link href="/" className="flex items-center hover:text-[#283890] transition-colors">
                  <Home className="mb-0.5 mr-1.5 h-4 w-4" />
                  Trang chủ
                </Link>
              </li>
              <li><ChevronRight className="h-4 w-4 text-gray-400" /></li>
              <li>
                <Link href="/don-vi" className="hover:text-[#283890] transition-colors">
                  Đơn vị
                </Link>
              </li>
              <li><ChevronRight className="h-4 w-4 text-gray-400" /></li>
              <li>
                <Link href="/don-vi/phong-ban" className="hover:text-[#283890] transition-colors">
                  Phòng ban
                </Link>
              </li>
              <li><ChevronRight className="h-4 w-4 text-gray-400" /></li>
              <li className="font-semibold text-[#bf1e2e]">
                Phòng Tài chính - Quản trị
              </li>
            </ol>
          </nav>
        </div>
      </div>

      <article className="mx-auto max-w-[1440px] px-4 md:px-6 lg:px-8 py-10 lg:py-16 text-[#333333]">
        <div className="grid gap-10 lg:grid-cols-[1fr_360px] xl:grid-cols-[1fr_400px]">
          
          <div className="min-w-0">
            
            {/* TIÊU ĐỀ TRANG */}
            <div className="mb-8">
              <h1 className="text-[26px] font-black uppercase tracking-tight text-[#283890] md:text-[32px]">
                PHÒNG TÀI CHÍNH - QUẢN TRỊ
              </h1>
              <div className="mt-4 flex gap-2">
                <div className="h-1.5 w-12 rounded-full bg-[#bf1e2e]"></div>
                <div className="h-1.5 w-4 rounded-full bg-[#fecc4f]"></div>
              </div>
            </div>

            {/* HÌNH ẢNH ĐẠI DIỆN PHÒNG BAN */}
            <div className="mb-10 w-full overflow-hidden rounded-md bg-gray-100">
              <div className="relative aspect-[16/9] w-full">
                <Image 
                  src="/images/tin tuc 7/anh_6.jpg" // Đổi link ảnh thực tế ở đây
                  alt="Tập thể Phòng Tài chính - Quản trị" 
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            <div className="space-y-10 text-[16px] leading-[1.8] text-justify">

              {/* 1. GIỚI THIỆU / LÃNH ĐẠO */}
              <section>
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FFF4CC] text-[15px] font-black text-[#283890]">
                    1
                  </div>
                  <h2 className="text-[18px] font-bold uppercase text-[#283890]">
                    Giới thiệu
                  </h2>
                </div>
                <div className="space-y-3 pl-11">
                  <div>
                    <p className="font-semibold text-[#111111]">Quyền Trưởng phòng, Kế toán trưởng:</p>
                    <p className="ml-4">- CN. CVC Đỗ Thị Hải Yến</p>
                  </div>
                  <div>
                    <p className="font-semibold text-[#111111]">Phó Trưởng phòng:</p>
                    <p className="ml-4">- CN. Trương Văn Quân</p>
                  </div>
                </div>
              </section>

              {/* 2. CHỨC NĂNG */}
              <section>
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FFF4CC] text-[15px] font-black text-[#283890]">
                    2
                  </div>
                  <h2 className="text-[18px] font-bold uppercase text-[#283890]">
                    Chức năng
                  </h2>
                </div>
                <p className="pl-11 text-[#111111]">
                  Tham mưu cho Hiệu trưởng tổ chức thực hiện công tác về kế toán, tài chính; phát triển dự án đầu tư, xây dựng, cơ sở vật chất, kỹ thuật, nội trú, vệ sinh, cảnh quan, môi trường làm việc; an toàn lao động, căn tin và khai thác hiệu quả công năng cơ sở vật chất của Trường theo đúng quy định.
                </p>
              </section>

              {/* 3. NHIỆM VỤ */}
              <section>
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FFF4CC] text-[15px] font-black text-[#283890]">
                    3
                  </div>
                  <h2 className="text-[18px] font-bold uppercase text-[#283890]">
                    Nhiệm vụ
                  </h2>
                </div>
                <div className="space-y-3 pl-11 text-[#111111] italic">
                  <p>1. Công tác kế hoạch tài chính, tài sản, đầu tư và xây dựng</p>
                  <p>2. Công tác quản lý tài chính và tài sản</p>
                  <p>3. Công tác tổ chức bộ máy kế toán</p>
                  <p>4. Công tác quy hoạch, xây dựng và quản lý dự án đầu tư, xây</p>
                  <p>5. Công tác nội trú</p>
                  <p>6. Công tác vệ sinh</p>
                </div>
              </section>

              {/* 4. CHUYÊN VIÊN & NGƯỜI LAO ĐỘNG (Thêm vào dựa theo hình) */}
              <section>
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FFF4CC] text-[15px] font-black text-[#283890]">
                    4
                  </div>
                  <h2 className="text-[18px] font-bold uppercase text-[#283890]">
                    Nhân sự phòng ban
                  </h2>
                </div>
                <div className="space-y-6 pl-11 text-[#111111]">
                  <div>
                    <p className="font-semibold mb-2">Chuyên viên:</p>
                    <ul className="list-disc list-inside ml-2 space-y-1">
                      <li>ThS. Cao Tấn Quốc</li>
                      <li>ThS. Đỗ Văn Định</li>
                      <li>CN. Hoàng Văn Hiếu</li>
                      <li>CN. Trần Thị Thơ</li>
                      <li>CN. Nguyễn Thanh Tiền</li>
                      <li>CN. Trần Nguyễn Hà Trang</li>
                      <li>CN. Phan Thị Thu Trang</li>
                      <li>CN. Lê Thị Thùy Dung</li>
                    </ul>
                  </div>

                  <div>
                    <p className="font-semibold mb-2">Người lao động:</p>
                    <ul className="list-disc list-inside ml-2 space-y-2">
                      <li>Nguyễn Thị Bích Phượng - <span className="text-[#6B7280]">Nhân viên phục vụ</span></li>
                      <li>Nguyễn Thị Thu - <span className="text-[#6B7280]">Nhân viên phục vụ</span></li>
                      <li>Phạm Thị Hồng Thoa - <span className="text-[#6B7280]">Nhân viên phục vụ</span></li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* 5. LIÊN HỆ */}
              <section className="mt-12 pt-8 border-t border-gray-100">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FFF4CC] text-[15px] font-black text-[#283890]">
                    5
                  </div>
                  <h2 className="text-[18px] font-bold uppercase text-[#283890]">
                    Liên hệ
                  </h2>
                </div>
                <div className="space-y-2 pl-11 text-[16px] leading-[1.6]">
                  <p><span className="font-semibold text-[#111111]">Địa chỉ:</span> Số 7-9, Nguyễn Bỉnh Khiêm, Phường Sài Gòn, Thành phố Hồ Chí Minh.</p>
                  <p><span className="font-semibold text-[#111111]">Điện thoại:</span> 028 39107709</p>
                  <div>
                    <span className="font-semibold text-[#111111]">Email Liên hệ:</span>
                    <ul className="list-disc list-inside mt-1 ml-4 space-y-1">
                      <li>Trưởng phòng: <a href="mailto:dthyen@iemh.edu.vn" className="text-[#0068FF] hover:underline">dthyen@iemh.edu.vn</a></li>
                      <li>Phó Trưởng phòng: <a href="mailto:tvquan@iemh.edu.vn" className="text-[#0068FF] hover:underline">tvquan@iemh.edu.vn</a></li>
                    </ul>
                  </div>
                </div>
              </section>
            </div>
          </div>

          {/* SIDEBAR BÀI VIẾT LIÊN QUAN */}
          <aside className="relative hidden lg:block">
            <div className="sticky top-28 rounded-3xl border border-gray-200 border-t-[6px] border-t-[#bf1e2e] bg-white p-6 shadow-sm lg:p-8">
              
              <h3 className="mb-6 flex items-center gap-2 border-b border-gray-100 pb-4 text-[20px] font-black uppercase tracking-tight text-[#283890]">
                Bài viết liên quan
              </h3>

              <div className="flex flex-col gap-5">
                {relatedUnits.map((item, index) => (
                  <Link 
                    key={index} 
                    href={item.href}
                    className="group flex items-start gap-4 transition-colors"
                  >
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-gray-100 xl:h-[72px] xl:w-[72px]">
                      <Image 
                        src="/images/tin tuc 7/anh_6.jpg" 
                        alt={item.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-center">
                      <h4 className="line-clamp-3 text-[14px] font-bold leading-snug text-[#333333] transition-colors group-hover:text-[#bf1e2e] xl:text-[12px]">
                        {item.title}
                      </h4>
                    </div>
                  </Link>
                ))}
              </div>
              
              <div className="mt-8 border-t border-gray-100 pt-6 text-center">
                <Link 
                  href="/don-vi"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#bf1e2e] px-6 py-2.5 text-[14px] font-bold text-[#bf1e2e] transition-all hover:-translate-y-0.5 hover:bg-[#bf1e2e] hover:text-white"
                >
                  Xem thêm
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

            </div>
          </aside>

        </div>
      </article>
    </main>
  );
}