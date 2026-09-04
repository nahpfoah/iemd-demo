"use client";

import Link from "next/link";
import { Globe, Mail, Phone, MapPin } from "lucide-react";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-[#1e293b] text-white pt-16 pb-8 border-t-[8px] border-t-[#bf1e2e]">
      <div className="mx-auto max-w-[1440px] px-4 md:px-6 lg:px-8">
        
        {/* GRID NỘI DUNG */}
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          
          {/* CỘT 1: THƯƠNG HIỆU */}
          <div className="flex flex-col gap-6 pr-4 lg:pr-8">
            <div className="flex items-center gap-4">
              {/* ĐÃ KHÔI PHỤC LOGO GỐC BẰNG NEXT/IMAGE */}
              <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-1 shadow-md">
                <Image
                  src="/images/LOGO-01.jpg"
                  alt="IEMH Logo"
                  width={64}
                  height={64}
                  className="h-full w-full object-contain rounded-full"
                />
              </div>
              <h3 className="text-[20px] font-black uppercase leading-[1.2] text-white lg:text-[18px]">
                TRƯỜNG CÁN BỘ QUẢN LÝ GIÁO DỤC TP.HCM
              </h3>
            </div>
            
            <p className="text-[15px] leading-[1.7] text-gray-300">
              Đơn vị tiên phong trong đào tạo, bồi dưỡng và nghiên cứu khoa học phục vụ sự phát triển của ngành giáo dục và đội ngũ cán bộ quản lý giáo dục.
            </p>

            {/* Khối SOCIAL */}
            <div className="flex gap-4 pt-2">
              <a href="#" aria-label="Facebook" className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-all hover:-translate-y-1 hover:bg-[#bf1e2e]">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </a>
              <a href="#" aria-label="Youtube" className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-all hover:-translate-y-1 hover:bg-[#bf1e2e]">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2.5 7.1A2.9 2.9 0 0 1 5.4 4.3h13.2A2.9 2.9 0 0 1 21.5 7.1a30.8 30.8 0 0 1 0 9.8 2.9 2.9 0 0 1-2.9 2.8H5.4a2.9 2.9 0 0 1-2.9-2.8 30.8 30.8 0 0 1 0-9.8z"></path>
                  <polygon points="9.5 15.5 15.5 12 9.5 8.5 9.5 15.5"></polygon>
                </svg>
              </a>
              <a href="#" aria-label="Website" className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-all hover:-translate-y-1 hover:bg-[#bf1e2e]">
                <Globe size={20} />
              </a>
            </div>
          </div>

          {/* CỘT 2: LIÊN KẾT NHANH */}
          <div>
            <h4 className="mb-6 inline-block border-b-2 border-[#bf1e2e] pb-2 text-[18px] font-black uppercase tracking-wider text-white">
              Liên kết nhanh
            </h4>

            <ul className="space-y-4 text-[15px] font-medium text-gray-300">
              <li>
                <Link href="/" className="transition-colors hover:text-[#fecc4f]">
                  Trang chủ
                </Link>
              </li>
              <li>
                <Link href="/gioi-thieu" className="transition-colors hover:text-[#fecc4f]">
                  Giới thiệu về Trường
                </Link>
              </li>
              <li>
                <Link href="/dao-tao" className="transition-colors hover:text-[#fecc4f]">
                  Chương trình đào tạo
                </Link>
              </li>
              <li>
                <Link href="/tin-tuc" className="transition-colors hover:text-[#fecc4f]">
                  Tin tức & Sự kiện
                </Link>
              </li>
              <li>
                <Link href="/lien-he" className="transition-colors hover:text-[#fecc4f]">
                  Liên hệ
                </Link>
              </li>
            </ul>
          </div>

          {/* CỘT 3: HỖ TRỢ HỌC VIÊN */}
          <div>
            <h4 className="mb-6 inline-block border-b-2 border-[#bf1e2e] pb-2 text-[18px] font-black uppercase tracking-wider text-white">
              Hỗ trợ học viên
            </h4>

            <ul className="space-y-4 text-[15px] font-medium text-gray-300">
              <li>
                <Link href="/ho-tro-hoc-vien/noi-tru" className="transition-colors hover:text-[#fecc4f]">
                  Thông tin nội trú (Ký túc xá)
                </Link>
              </li>
              <li>
                <Link href="/ho-tro-hoc-vien/co-so-vat-chat" className="transition-colors hover:text-[#fecc4f]">
                  Cơ sở vật chất
                </Link>
              </li>
              <li>
                <Link href="/ho-tro-hoc-vien/bieu-mau" className="transition-colors hover:text-[#fecc4f]">
                  Biểu mẫu / Tài liệu
                </Link>
              </li>
              {/* <li>
                <Link href="/ho-tro-hoc-vien/hoi-dap" className="transition-colors hover:text-[#fecc4f]">
                  Hỏi đáp (FAQ)
                </Link>
              </li> */}
            </ul>
          </div>

          {/* CỘT 4: THÔNG TIN LIÊN HỆ */}
          <div>
            <h4 className="mb-6 inline-block border-b-2 border-[#bf1e2e] pb-2 text-[18px] font-black uppercase tracking-wider text-white">
              Thông tin liên hệ
            </h4>

            <ul className="space-y-5 text-[15px] leading-[1.6] text-gray-300">
              <li className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#fecc4f]" />
                <span>Số 7-9 Nguyễn Bỉnh Khiêm, Phường Bến Nghé, Quận 1, TP. Hồ Chí Minh</span>
              </li>

              <li className="flex items-start gap-3">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-[#fecc4f]" />
                <div className="flex flex-col">
                  <span className="font-bold text-white">Phòng Hành chính:</span>
                  <span>(028) 3829 1718</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-1 h-5 w-5 shrink-0 text-[#fecc4f]" />
                <a href="mailto:cbql.hcm@iemh.edu.vn" className="transition-colors hover:text-[#fecc4f]">
                  cbql.hcm@iemh.edu.vn
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-[#fecc4f]" />
                <div className="flex flex-col">
                  <span className="mt-2 font-bold text-white">Tư vấn tuyển sinh:</span>
                  <span>0906431586 - 0906697586 </span>
                  <span>0901890586 - 0906994586</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-1 h-5 w-5 shrink-0 text-[#fecc4f]" />
                <a href="mailto:tuyensinhiemh@iemh.edu.vn" className="transition-colors hover:text-[#fecc4f]">
                  tuyensinhiemh@iemh.edu.vn
                </a>
              </li>
            </ul>
          </div>
        </div>


        {/* LINE PHÂN CÁCH */}
        <div className="mt-16 mb-8 h-px w-full bg-white/10" />

        {/* BẢN QUYỀN (COPYRIGHT) */}
        <div className="flex flex-col items-center justify-between gap-4 text-[14px] font-medium text-gray-400 md:flex-row">
          <p>
            Bản quyền © {new Date().getFullYear()} thuộc về Trường Cán bộ Quản lý Giáo dục TP.HCM.
          </p>
          <div className="flex items-center gap-4">
            <Link href="#" className="transition-colors hover:text-white">Điều khoản sử dụng</Link>
            <span className="h-4 w-px bg-white/20"></span>
            <Link href="#" className="transition-colors hover:text-white">Chính sách bảo mật</Link>
          </div>
        </div>
        
      </div>
    </footer>
  );
}