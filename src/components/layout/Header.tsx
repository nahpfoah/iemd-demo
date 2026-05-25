"use client";

import Link from "next/link";
import Image from "next/image";
import { Search, Menu, ChevronDown } from "lucide-react";
import { usePathname } from "next/navigation";

type DropdownItem = {
  label: string;
  href: string;
};

type NavItem = {
  label: string;
  href: string;
  dropdown?: DropdownItem[];
};

const navItems: NavItem[] = [
  { label: "Trang chủ", href: "/" },
  {
    label: "Giới thiệu",
    href: "/gioi-thieu",
    dropdown: [
      { label: "Tổng quan", href: "/gioi-thieu" },
      { label: "Lịch sử hình thành", href: "/gioi-thieu/lich-su" },
      { label: "Tầm nhìn - Sứ mệnh", href: "/gioi-thieu/tam-nhin" },
      { label: "Cơ cấu tổ chức", href: "/gioi-thieu/co-cau" },
      { label: "Ban lãnh đạo", href: "/gioi-thieu/ban-lanh-dao" },
    ],
  },
  {
    label: "Đào tạo",
    href: "/dao-tao",
  },
  {
    label: "Đơn vị",
    href: "/don-vi",
    dropdown: [
      { label: "Phòng ban", href: "/don-vi/phong-ban" },
      { label: "Khoa chuyên môn", href: "/don-vi/khoa-chuyen-mon" },
      { label: "Trung tâm", href: "/don-vi/trung-tam" },
    ],
  },
  {
    label: "Hỗ trợ học viên",
    href: "/ho-tro-hoc-vien",
    dropdown: [
      { label: "Nội trú", href: "/ho-tro-hoc-vien/noi-tru" },
      {
        label: "Cơ sở vật chất",
        href: "/ho-tro-hoc-vien/co-so-vat-chat",
      },
    ],
  },
  { label: "Tin tức", href: "/tin-tuc" },
  { label: "Liên hệ", href: "/lien-he" },
];

export default function Header() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="border-b-2 border-[#E5E7EB]">
        {/* ĐÃ SỬA: Thay max-w-7xl thành max-w-[1440px] và thêm lg:px-8 để thẳng hàng tuyệt đối với body */}
        <div className="mx-auto flex h-24 max-w-[1440px] items-center justify-between gap-6 px-4 md:px-6 lg:px-8">
          
          {/* LOGO */}
          <Link href="/" className="group flex shrink-0 items-center gap-3">
            <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-full border-2 border-[#E5E7EB] bg-white transition-colors group-hover:border-[#283890]">
              <Image
                src="/images/LOGO-01.jpg"
                alt="Logo IEMH"
                width={100}
                height={40}
                className="object-contain"
              />
            </div>

            <div className="leading-none">
              <p className="max-w-[320px] text-[17px] font-black leading-[1.1] text-[#283890] transition-colors group-hover:text-[#bf1e2e]">
                TRƯỜNG CÁN BỘ QUẢN LÝ GIÁO DỤC
              </p>
              <p className="mt-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-[#6B7280]">
                THÀNH PHỐ HỒ CHÍ MINH
              </p>
            </div>
          </Link>

          {/* NAV DESKTOP */}
          <nav className="hidden flex-1 items-center justify-center gap-2 xl:flex">
            {navItems.map((item) => {
              const active = isActive(item.href);
              const hasDropdown = !!item.dropdown;

              return (
                <div key={item.label} className="group relative h-full">
                  {hasDropdown ? (
                    <button
                      type="button"
                      className={`relative flex h-24 items-center gap-1 px-3 text-[15px] font-bold uppercase tracking-tight transition-colors duration-300 ${
                        active
                          ? "text-[#bf1e2e]"
                          : "text-[#283890] hover:text-[#bf1e2e]"
                      }`}
                    >
                      <span className="whitespace-nowrap">{item.label}</span>

                      <ChevronDown
                        className={`h-4 w-4 translate-y-px transition-colors duration-300 ${
                          active
                            ? "text-[#bf1e2e]"
                            : "text-[#283890] group-hover:text-[#bf1e2e]"
                        }`}
                      />

                      {/* Vạch kẻ Đỏ ở dưới khi hover/active */}
                      <span
                        className={`absolute bottom-0 left-0 h-1 rounded-t-md bg-[#bf1e2e] transition-all duration-300 ${
                          active ? "w-full" : "w-0 group-hover:w-full"
                        }`}
                      />
                    </button>
                  ) : (
                    <Link
                      href={item.href}
                      className={`relative flex h-24 items-center gap-1 px-3 text-[15px] font-bold uppercase tracking-tight transition-colors duration-300 ${
                        active
                          ? "text-[#bf1e2e]"
                          : "text-[#283890] hover:text-[#bf1e2e]"
                      }`}
                    >
                      <span className="whitespace-nowrap">{item.label}</span>

                      {/* Vạch kẻ Đỏ ở dưới khi hover/active */}
                      <span
                        className={`absolute bottom-0 left-0 h-1 rounded-t-md bg-[#bf1e2e] transition-all duration-300 ${
                          active ? "w-full" : "w-0 group-hover:w-full"
                        }`}
                      />
                    </Link>
                  )}

                  {/* DROPDOWN MENU */}
                  {hasDropdown ? (
                    <div className="pointer-events-none absolute left-0 top-full z-50 min-w-64 translate-y-2 opacity-0 transition-all duration-300 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100">
                      {/* Thêm viền đỏ mí trên (border-t-[3px]) để đồng bộ thiết kế */}
                      <div className="overflow-hidden rounded-xl border border-[#E5E7EB] border-t-[3px] border-t-[#bf1e2e] bg-white p-2 shadow-lg">
                        {item.dropdown!.map((subItem) => (
                          <Link
                            key={subItem.href}
                            href={subItem.href}
                            className="block rounded-lg px-4 py-3 text-[14px] font-bold text-[#283890] transition-colors hover:bg-[#fef2f2] hover:text-[#bf1e2e]"
                          >
                            {subItem.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </nav>

          {/* RIGHT ACTION BUTTONS */}
          <div className="hidden shrink-0 items-center gap-4 xl:flex">
            {/* Nút Tìm kiếm (Hover ra màu Vàng) */}
            <button
              aria-label="Tìm kiếm"
              className="group flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#E5E7EB] bg-white text-[#283890] transition-all duration-300 hover:border-[#fecc4f] hover:bg-[#fecc4f]"
            >
              <Search className="h-5 w-5 transition-transform group-hover:scale-110" />
            </button>

            {/* Nút Call to Action Đỏ */}
            <button className="rounded-lg bg-[#bf1e2e] px-6 py-2.5 text-[15px] font-bold text-white transition-all duration-300 hover:bg-[#9e1826] hover:shadow-md">
              Đăng ký học
            </button>
          </div>

          {/* MOBILE MENU TRIGGER */}
          <button
            aria-label="Mở menu"
            className="flex h-11 w-11 items-center justify-center rounded-lg border-2 border-[#E5E7EB] bg-white transition-colors hover:border-[#283890] xl:hidden"
          >
            <Menu className="h-6 w-6 text-[#283890]" />
          </button>
        </div>
      </div>
    </header>
  );
}