"use client";

import Link from "next/link";
import {
  Building2,
  MapPin,
  Phone,
  Mail,
  Clock3,
  Headphones,
  MessagesSquare,
  ArrowRight,
  Home,
  ChevronRight,
} from "lucide-react";

function InfoItem({
  icon,
  title,
  content,
}: {
  icon: React.ReactNode;
  title: string;
  content: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-4">
      {/* Icon dùng nền vàng nhạt, màu Xanh Navy */}
      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#FFF4CC] text-[#283890] transition-colors hover:bg-[#283890] hover:text-white">
        {icon}
      </div>

      <div className="pt-1">
        <h3 className="text-[17px] font-bold text-[#283890]">{title}</h3>
        <div className="mt-1 text-[16px] leading-7 text-[#4B5563]">
          {content}
        </div>
      </div>
    </div>
  );
}

function ContactChannel({
  icon,
  label,
  href = "#",
}: {
  icon: React.ReactNode;
  label: string;
  href?: string;
}) {
  return (
    <Link
      href={href}
      className="group flex items-center justify-between rounded-2xl border border-gray-200 bg-white px-6 py-5 transition-all hover:-translate-y-1 hover:border-[#283890]"
    >
      <div className="flex items-center gap-4">
        {/* Icon dùng nền vàng nhạt, màu Xanh Navy */}
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FFF4CC] text-[#283890] transition-colors group-hover:bg-[#283890] group-hover:text-white">
          {icon}
        </div>
        <span className="text-[18px] font-bold text-[#283890] transition-colors group-hover:text-[#bf1e2e]">{label}</span>
      </div>

      <ArrowRight className="h-5 w-5 text-[#4B5563] transition-transform group-hover:translate-x-1 group-hover:text-[#bf1e2e]" />
    </Link>
  );
}

export default function LienHePage() {
  return (
    <main className="bg-white">
      
      {/* ========================================================= */}
      {/* THANH BREADCRUMB (Điều hướng) */}
      {/* ========================================================= */}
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
              <li>
                <ChevronRight className="h-4 w-4 text-gray-400" />
              </li>
              <li className="font-semibold text-[#bf1e2e]">
                Liên hệ
              </li>
            </ol>
          </nav>
        </div>
      </div>

      <article className="mx-auto max-w-[1440px] px-4 md:px-6 lg:px-8 py-10 lg:py-16">
        
        {/* ========================================================= */}
        {/* TIÊU ĐỀ TRANG */}
        {/* ========================================================= */}
        <div className="mb-10 lg:mb-14">
          <h2 className="text-[22px] font-bold uppercase tracking-tight text-[#283890] md:text-[26px]">
            Liên hệ
          </h2>
          <div className="mt-3 h-[3px] w-16 bg-[#bf1e2e]"></div>
          <p className="mt-6 text-[16px] leading-relaxed text-[#4B5563] lg:text-[18px]">
            Thông tin liên hệ và hỗ trợ từ Trường Cán bộ Quản lý Giáo dục TP.Hồ Chí Minh.
          </p>
        </div>

        {/* ========================================================= */}
        {/* MAIN CONTENT (CHIA 2 CỘT) */}
        {/* ========================================================= */}
        <div className="grid gap-8 lg:grid-cols-2 lg:items-stretch lg:gap-12">
          
          {/* LEFT - THÔNG TIN LIÊN HỆ */}
          <div className="flex h-full flex-col rounded-3xl border border-gray-200 bg-white p-6 md:p-10">
            <div className="flex items-start gap-5">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#FFF4CC] text-[#283890]">
                <Building2 className="h-8 w-8 stroke-[2]" />
              </div>

              <div className="flex-1 border-b border-gray-100 pb-6">
                <h2 className="text-[24px] font-black uppercase leading-[1.3] text-[#283890] md:text-[24px]">
                  TRƯỜNG CÁN BỘ QUẢN LÝ GIÁO DỤC
                  <br />
                  THÀNH PHỐ HỒ CHÍ MINH
                </h2>
              </div>
            </div>

            <div className="mt-8 space-y-6">
              <InfoItem
                icon={<MapPin className="h-6 w-6" />}
                title="Địa chỉ"
                content={<span>7-9 Nguyễn Bỉnh Khiêm, Quận 1, Tp. Hồ Chí Minh</span>}
              />

              <InfoItem
                icon={<Phone className="h-6 w-6" />}
                title="Điện thoại"
                content={<span>0283 8291718</span>}
              />

              <InfoItem
                icon={<Headphones className="h-6 w-6" />}
                title="Hotline"
                content={<span>0829 84 88 89 - 0764 14 79 79</span>}
              />

              <InfoItem
                icon={<Mail className="h-6 w-6" />}
                title="Email"
                content={
                  <a href="mailto:cbql.hcm@iemh.edu.vn" className="hover:text-[#bf1e2e] transition-colors">
                    cbql.hcm@iemh.edu.vn
                  </a>
                }
              />

              <InfoItem
                icon={<Clock3 className="h-6 w-6" />}
                title="Giờ làm việc"
                content={<span>Thứ 2 – Thứ 6: 08:00 – 17:00</span>}
              />
            </div>

            {/* MAP */}
            <div className="mt-10 flex flex-1 flex-col overflow-hidden rounded-2xl border border-gray-200">
              <iframe
                className="h-full min-h-[300px] w-full flex-1"
                src="https://maps.app.goo.gl/5WuQg2BkyCKVtbVn9"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* RIGHT - FORM LIÊN HỆ */}
          <div className="flex h-full flex-col rounded-3xl border border-gray-200 bg-white p-6 md:p-10">
            <h2 className="text-[24px] font-black uppercase text-[#283890]">
              GỬI LIÊN HỆ
            </h2>

            <p className="mt-3 text-[16px] leading-7 text-[#4B5563]">
              Vui lòng điền thông tin, chúng tôi sẽ phản hồi sớm nhất.
            </p>

            <form className="mt-8 flex flex-1 flex-col space-y-6">
              <div>
                <label className="mb-2 block text-[15px] font-bold text-[#283890]">
                  Họ và tên <span className="text-[#bf1e2e]">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Nhập họ và tên"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3.5 text-[15px] outline-none transition focus:border-[#283890]"
                />
              </div>

              <div>
                <label className="mb-2 block text-[15px] font-bold text-[#283890]">
                  Email <span className="text-[#bf1e2e]">*</span>
                </label>
                <input
                  type="email"
                  placeholder="Nhập email"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3.5 text-[15px] outline-none transition focus:border-[#283890]"
                />
              </div>

              <div>
                <label className="mb-2 block text-[15px] font-bold text-[#283890]">
                  Số điện thoại <span className="text-[#bf1e2e]">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Nhập số điện thoại"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3.5 text-[15px] outline-none transition focus:border-[#283890]"
                />
              </div>

              <div className="flex flex-1 flex-col">
                <label className="mb-2 block text-[15px] font-bold text-[#283890]">
                  Nội dung <span className="text-[#bf1e2e]">*</span>
                </label>
                <textarea
                  placeholder="Nhập nội dung liên hệ..."
                  className="w-full flex-1 rounded-xl border border-gray-200 px-4 py-3.5 text-[15px] min-h-[120px] outline-none transition focus:border-[#283890]"
                />
              </div>

              <button
                type="submit"
                className="mt-auto flex w-full items-center justify-center rounded-xl bg-[#bf1e2e] px-8 py-4 text-[16px] font-bold uppercase tracking-wide text-white transition hover:-translate-y-0.5 hover:bg-[#9e1826]"
              >
                Gửi liên hệ
              </button>
            </form>
          </div>
        </div>

        {/* ========================================================= */}
        {/* CÁC KÊNH LIÊN HỆ KHÁC */}
        {/* ========================================================= */}
        <div className="mt-16 border-t border-gray-100 pt-12">
          <h2 className="text-center text-[24px] font-bold uppercase text-[#283890]">
            Các kênh liên hệ khác
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <ContactChannel
              icon={<MessagesSquare className="h-6 w-6 stroke-[2]" />}
              label="Fanpage Facebook"
              href="#"
            />

            <ContactChannel
              icon={<MessagesSquare className="h-6 w-6 stroke-[2]" />}
              label="Zalo OA"
              href="#"
            />

            <ContactChannel
              icon={<Mail className="h-6 w-6 stroke-[2]" />}
              label="Gửi phản ánh"
              href="mailto:cbql.hcm@iemh.edu.vn"
            />
          </div>
        </div>

      </article>
    </main>
  );
}