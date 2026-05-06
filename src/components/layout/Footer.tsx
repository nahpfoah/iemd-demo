"use client";

import Link from "next/link";
import { Globe, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-16 bg-[#0F172A] text-white">
      <div className="mx-auto max-w-7xl px-6 py-12">
        {/* GRID */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* LOGO + INTRO */}
          <div>
            <h3 className="text-lg font-bold">
              Trường Cán bộ quản lý giáo dục TP.Hồ Chí Minh
            </h3>
          </div>

          {/* LIÊN KẾT */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-400">
              Liên kết nhanh
            </h4>

            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/" className="hover:text-blue-400">
                  Trang chủ
                </Link>
              </li>
              <li>
                <Link href="/gioi-thieu" className="hover:text-blue-400">
                  Giới thiệu
                </Link>
              </li>
              <li>
                <Link href="/dao-tao" className="hover:text-blue-400">
                  Đào tạo
                </Link>
              </li>
              <li>
                <Link href="/tin-tuc" className="hover:text-blue-400">
                  Tin tức
                </Link>
              </li>
              <li>
                <Link href="/lien-he" className="hover:text-blue-400">
                  Liên hệ
                </Link>
              </li>
            </ul>
          </div>

          {/* THÔNG TIN LIÊN HỆ */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-400">
              Liên hệ
            </h4>

            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex gap-2">
                <MapPin size={16} />7 Nguyễn Bỉnh Khiêm, Quận 1, TP.HCM
              </li>

              <li className="flex gap-2">
                <Phone size={16} />
                (028) 3829 1234
              </li>

              <li className="flex gap-2">
                <Mail size={16} />
                info@iemh.edu.vn
              </li>
            </ul>
          </div>

          {/* SOCIAL */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-400">
              Kết nối
            </h4>

            <div className="flex gap-4">
              <a
                href="#"
                className="rounded-full bg-white/10 p-3 hover:bg-blue-500"
              >
                <Globe size={18} />
              </a>

              <a
                href="#"
                className="rounded-full bg-white/10 p-3 hover:bg-blue-500"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* LINE */}
        <div className="my-8 h-px w-full bg-white/10" />

        {/* COPYRIGHT */}
        <div className="flex flex-col items-center justify-between gap-4 text-sm text-gray-400 md:flex-row">
          <p>
            © {new Date().getFullYear()} Trường Cán bộ Quản lý Giáo dục TP.HCM
          </p>
        </div>
      </div>
    </footer>
  );
}
