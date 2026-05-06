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
    <header className="sticky top-0 z-50 bg-white">
      <div className="border-b border-[#E5E7EB]">
        <div className="mx-auto flex h-23 max-w-7xl items-center justify-between gap-6 px-4 md:px-6">
          {/* LOGO */}
          <Link href="/" className="flex shrink-0 items-center gap-3">
            <div className="flex h-14.5 w-14.5 items-center justify-center overflow-hidden rounded-full border border-[#E5E7EB] bg-white">
              <Image
                src="/images/LOGO-01.jpg"
                alt="Logo"
                width={100}
                height={40}
                className="object-contain"
              />
            </div>

            <div className="leading-none">
              <p className="max-w-[320px] text-[16px] font-extrabold leading-[1.08] text-[#1E3A8A]">
                TRƯỜNG CÁN BỘ QUẢN LÝ GIÁO DỤC
              </p>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#6B7280]">
                THÀNH PHỐ HỒ CHÍ MINH
              </p>
            </div>
          </Link>

          {/* NAV DESKTOP */}
          <nav className="hidden flex-1 items-center justify-center gap-1 xl:flex">
            {navItems.map((item) => {
              const active = isActive(item.href);
              const hasDropdown = !!item.dropdown;

              return (
                <div key={item.label} className="group relative h-full">
                  {hasDropdown ? (
                    <button
                      type="button"
                      className={`relative flex h-23 items-center gap-1 px-4 text-[15px] font-semibold transition ${
                        active
                          ? "text-[#1E3A8A]"
                          : "text-[#111827] hover:text-[#1E3A8A]"
                      }`}
                    >
                      <span className="whitespace-nowrap">{item.label}</span>

                      <ChevronDown
                        className={`h-4 w-4 translate-y-px transition ${
                          active
                            ? "text-[#1E3A8A]"
                            : "text-[#9CA3AF] group-hover:text-[#1E3A8A]"
                        }`}
                      />

                      <span
                        className={`absolute bottom-0 left-0 h-0.75 rounded-full bg-[#F59E0B] transition-all duration-300 ${
                          active ? "w-full" : "w-0 group-hover:w-full"
                        }`}
                      />
                    </button>
                  ) : (
                    <Link
                      href={item.href}
                      className={`relative flex h-23 items-center gap-1 px-4 text-[15px] font-semibold transition ${
                        active
                          ? "text-[#1E3A8A]"
                          : "text-[#111827] hover:text-[#1E3A8A]"
                      }`}
                    >
                      <span className="whitespace-nowrap">{item.label}</span>

                      <span
                        className={`absolute bottom-0 left-0 h-0.75 rounded-full bg-[#F59E0B] transition-all duration-300 ${
                          active ? "w-full" : "w-0 group-hover:w-full"
                        }`}
                      />
                    </Link>
                  )}

                  {hasDropdown ? (
                    <div className="pointer-events-none absolute left-0 top-full z-50 min-w-62.5 translate-y-2 opacity-0 transition-all duration-200 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100">
                      <div className="rounded-2xl border border-[#E5E7EB] bg-white p-2 shadow-[0_16px_40px_rgba(17,24,39,0.08)]">
                        {item.dropdown!.map((subItem) => (
                          <Link
                            key={subItem.href}
                            href={subItem.href}
                            className="block rounded-xl px-4 py-3 text-[14px] font-medium text-[#111827] transition hover:bg-[#F9FAFB] hover:text-[#1E3A8A]"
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

          {/* RIGHT */}
          {/* <div className="hidden shrink-0 items-center gap-3 xl:flex">
            <button className="rounded-xl bg-[#F59E0B] px-6 py-3 text-[15px] font-semibold text-white transition hover:opacity-90">
              Đăng ký / Tư vấn
            </button>

            <button
              aria-label="Tìm kiếm"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E5E7EB] text-[#1E3A8A] transition hover:bg-[#F9FAFB]"
            >
              <Search className="h-5 w-5" />
            </button>
          </div> */}

          {/* MOBILE MENU */}
          <button
            aria-label="Mở menu"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E5E7EB] xl:hidden"
          >
            <Menu className="h-5 w-5 text-[#1E3A8A]" />
          </button>
        </div>
      </div>
    </header>
  );
}
