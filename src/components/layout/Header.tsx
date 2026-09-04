"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, ChevronDown, ExternalLink } from "lucide-react";
import { usePathname } from "next/navigation";

type DropdownItem = {
  label: string;
  href: string;
  isExternal?: boolean;
};

type NavItem = {
  label: string;
  href: string;
  isExternal?: boolean;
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
  { label: "Chiêu sinh", href: "/chieu-sinh" },
  {
    label: "Đơn vị",
    href: "/#",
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
      { label: "Cơ sở vật chất", href: "/ho-tro-hoc-vien/co-so-vat-chat" },
      { label: "Đăng ký dịch vụ", href: "/ho-tro-hoc-vien/dang-ky-dich-vu" },
    ],
  },
  { label: "Tin tức", href: "/tin-tuc" },
  { 
    label: "Tạp chí", 
    href: "http://tapchikhqlgd.edu.vn/",
    isExternal: true 
  },
  { label: "Liên hệ", href: "/lien-he" },
];

export default function Header() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 flex flex-col bg-white shadow-sm">
      <div className="border-b border-gray-100 py-3 lg:py-5">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 md:px-6 lg:px-8">
          
          {/* CỘT TRÁI (LOGO) */}
          <div className="flex shrink-0 w-[60px] justify-start sm:w-[70px] lg:w-[100px]">
            <Link href="/" className="relative h-14 w-14 sm:h-16 sm:w-16 lg:h-[85px] lg:w-[85px]">
              <Image
                src="/images/LOGO-01.jpg"
                alt="Logo IEMH"
                fill
                className="object-contain"
                priority
              />
            </Link>
          </div>

          {/* CỘT GIỮA (TÊN TRƯỜNG) */}
          <div className="flex flex-1 flex-col items-center justify-center px-2 text-center sm:px-4">
            <Link href="/" className="group flex flex-col items-center">
              <h2 className="mb-1 text-[11px] font-black uppercase tracking-[0.1em] text-[#bf1e2e] sm:text-[14px] md:text-[16px] lg:text-[20px] xl:text-[22px]">
                BỘ GIÁO DỤC VÀ ĐÀO TẠO
              </h2>
              <h1 className="text-[12px] font-black uppercase leading-[1.3] tracking-tight text-[#283890] transition-colors group-hover:text-[#bf1e2e] sm:whitespace-nowrap sm:text-[16px] lg:text-[24px] xl:text-[28px]">
                TRƯỜNG CÁN BỘ QUẢN LÝ GIÁO DỤC
              </h1>
              <h1 className="text-[12px] font-black uppercase leading-[1.3] tracking-tight text-[#283890] transition-colors group-hover:text-[#bf1e2e] sm:whitespace-nowrap sm:text-[16px] lg:text-[24px] xl:text-[28px]">
                THÀNH PHỐ HỒ CHÍ MINH
              </h1>
            </Link>
          </div>

          {/* CỘT PHẢI (MENU MOBILE) */}
          <div className="flex shrink-0 w-[60px] justify-end sm:w-[70px] lg:w-[100px]">
            <button
              aria-label="Mở menu"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 bg-white transition-colors hover:border-[#283890] xl:hidden"
            >
              <Menu className="h-5 w-5 text-[#283890]" />
            </button>
          </div>

        </div>
      </div>

      <div className="hidden border-b-2 border-gray-100 bg-white xl:block">
        <div className="mx-auto max-w-[1440px] px-4 md:px-6 lg:px-8">
          <nav className="flex items-center justify-center gap-1 2xl:gap-3">
            {navItems.map((item) => {
              const active = !item.isExternal && isActive(item.href);
              const hasDropdown = !!item.dropdown;

              return (
                <div key={item.label} className="group relative">
                  {hasDropdown ? (
                    <button
                      type="button"
                      className={`relative flex h-[52px] items-center gap-1.5 px-3 text-[14px] font-bold uppercase tracking-tight transition-colors duration-300 2xl:px-4 2xl:text-[15px] ${
                        active ? "text-[#bf1e2e]" : "text-[#283890] hover:text-[#bf1e2e]"
                      }`}
                    >
                      <span className="whitespace-nowrap">{item.label}</span>
                      <ChevronDown className={`h-4 w-4 transition-transform duration-300 group-hover:rotate-180 ${active ? "text-[#bf1e2e]" : "text-[#283890] group-hover:text-[#bf1e2e]"}`} />
                      <span className={`absolute bottom-0 left-0 h-[3px] rounded-t-md bg-[#bf1e2e] transition-all duration-300 ${active ? "w-full" : "w-0 group-hover:w-full"}`} />
                    </button>
                  ) : item.isExternal ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative flex h-[52px] items-center gap-1.5 px-3 text-[14px] font-bold uppercase tracking-tight text-[#283890] transition-colors duration-300 hover:text-[#bf1e2e] 2xl:px-4 2xl:text-[15px]"
                    >
                      <span className="whitespace-nowrap">{item.label}</span>
                      <ExternalLink className="h-3.5 w-3.5 opacity-60" />
                      <span className="absolute bottom-0 left-0 h-[3px] w-0 rounded-t-md bg-[#bf1e2e] transition-all duration-300 group-hover:w-full" />
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      className={`relative flex h-[52px] items-center px-3 text-[14px] font-bold uppercase tracking-tight transition-colors duration-300 2xl:px-4 2xl:text-[15px] ${
                        active ? "text-[#bf1e2e]" : "text-[#283890] hover:text-[#bf1e2e]"
                      }`}
                    >
                      <span className="whitespace-nowrap">{item.label}</span>
                      <span className={`absolute bottom-0 left-0 h-[3px] rounded-t-md bg-[#bf1e2e] transition-all duration-300 ${active ? "w-full" : "w-0 group-hover:w-full"}`} />
                    </Link>
                  )}

                  {hasDropdown && (
                    <div className="pointer-events-none absolute left-0 top-full z-50 min-w-[260px] translate-y-2 opacity-0 transition-all duration-300 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100">
                      <div className="overflow-hidden rounded-xl border border-gray-200 border-t-[4px] border-t-[#bf1e2e] bg-white p-2.5 shadow-[0_10px_40px_rgba(0,0,0,0.08)]">
                        {item.dropdown!.map((subItem) => (
                          <Link
                            key={subItem.href}
                            href={subItem.href}
                            className="block rounded-lg px-4 py-3 text-[14px] font-bold text-[#283890] transition-colors hover:bg-[#F8FAFC] hover:text-[#bf1e2e] 2xl:text-[15px]"
                          >
                            {subItem.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}