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
      {/* Icon dùng nền xanh nhạt, màu Xanh Navy chủ đạo cho hài hòa */}
      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#EEF2FF] text-[#283890] transition-colors hover:bg-[#283890] hover:text-white">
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
      className="group flex items-center justify-between rounded-2xl border border-[#E5E7EB] bg-white px-6 py-5 shadow-sm transition-all hover:-translate-y-1 hover:border-[#283890] hover:shadow-md"
    >
      <div className="flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EEF2FF] text-[#283890] transition-colors group-hover:bg-[#283890] group-hover:text-white">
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
    <main className="bg-[#f8f9fa]">
      {/* HERO */}
      <section className="border-b border-[#E5E7EB] bg-white">
        <div className="mx-auto max-w-[1440px] px-4 py-6 md:px-6 lg:px-8">
          <div className="text-[15px] font-medium text-[#6B7280]">
            <Link href="/" className="hover:text-[#bf1e2e] transition-colors">Trang chủ</Link>
            <span className="mx-2">›</span>
            <span className="font-bold text-[#283890]">Liên hệ</span>
          </div>

          <div className="py-16 text-center md:py-20">
            <h1 className="text-[40px] font-black uppercase tracking-tight text-[#283890] md:text-[56px]">
              LIÊN HỆ
            </h1>

            <div className="mt-6 flex items-center justify-center gap-4">
              <div className="h-1 w-16 rounded-full bg-[#bf1e2e]" />
              <span className="text-[20px] text-[#fecc4f]">★</span>
              <div className="h-1 w-16 rounded-full bg-[#bf1e2e]" />
            </div>

            <p className="mx-auto mt-6 max-w-3xl text-[18px] leading-8 text-[#4B5563]">
              Thông tin liên hệ và hỗ trợ từ Nhà trường
            </p>
          </div>
        </div>
      </section>

      {/* MAIN */}
      <section className="py-16">
        <div className="mx-auto max-w-[1440px] px-4 md:px-6 lg:px-8">
          {/* SỬA THÀNH CHIA 2 CỘT VÀ KÉO GIÃN CHIỀU CAO (lg:grid-cols-2 lg:items-stretch) */}
          <div className="grid gap-8 lg:grid-cols-2 lg:items-stretch lg:gap-12">
            
            {/* LEFT - CHUYỂN THÀNH FLEX H-FULL ĐỂ BẢN ĐỒ TỰ ĐỘNG GIÃN */}
            <div className="flex h-full flex-col rounded-[28px] border border-[#E5E7EB] bg-white p-6 shadow-sm md:p-10">
              <div className="flex items-start gap-5">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#EEF2FF] text-[#283890]">
                  <Building2 className="h-8 w-8 stroke-[2]" />
                </div>

                <div className="flex-1 border-b border-[#E5E7EB] pb-6">
                  <h2 className="text-[24px] font-black uppercase leading-[1.3] text-[#283890] md:text-[28px]">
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

              {/* MAP - DÙNG FLEX-1 ĐỂ TỰ ĐỘNG LẤP ĐẦY KHOẢNG TRỐNG NẾU FORM BÊN KIA CAO HƠN */}
              <div className="mt-10 flex flex-1 flex-col overflow-hidden rounded-[20px] border border-[#E5E7EB]">
                <iframe
                  className="h-full min-h-[300px] w-full flex-1"
                  src="https://www.google.com/maps?q=7%20Nguyễn%20Bỉnh%20Khiêm%2C%20Quận%201%2C%20TP.HCM&output=embed"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* RIGHT - BỎ H-FIT, THÊM FLEX H-FULL VÀ FLEX-1 CHO FORM ĐỂ TỰ GIÃN */}
            <div className="flex h-full flex-col rounded-[28px] border border-[#E5E7EB] bg-white p-6 shadow-sm md:p-10">
              <h2 className="text-[28px] font-black uppercase text-[#283890]">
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
                    className="w-full rounded-xl border border-[#E5E7EB] px-4 py-3.5 text-[15px] outline-none transition focus:border-[#283890]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-[15px] font-bold text-[#283890]">
                    Email <span className="text-[#bf1e2e]">*</span>
                  </label>
                  <input
                    type="email"
                    placeholder="Nhập email"
                    className="w-full rounded-xl border border-[#E5E7EB] px-4 py-3.5 text-[15px] outline-none transition focus:border-[#283890]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-[15px] font-bold text-[#283890]">
                    Số điện thoại <span className="text-[#bf1e2e]">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Nhập số điện thoại"
                    className="w-full rounded-xl border border-[#E5E7EB] px-4 py-3.5 text-[15px] outline-none transition focus:border-[#283890]"
                  />
                </div>

                {/* Dùng flex-1 cho Textarea để nó tự kéo dài */}
                <div className="flex flex-1 flex-col">
                  <label className="mb-2 block text-[15px] font-bold text-[#283890]">
                    Nội dung <span className="text-[#bf1e2e]">*</span>
                  </label>
                  <textarea
                    placeholder="Nhập nội dung liên hệ..."
                    className="w-full flex-1 rounded-xl border border-[#E5E7EB] px-4 py-3.5 text-[15px] min-h-[120px] outline-none transition focus:border-[#283890]"
                  />
                </div>

                <label className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    className="mt-1 h-5 w-5 rounded border border-[#E5E7EB] accent-[#283890]"
                  />
                  <span className="text-[15px] text-[#4B5563]">
                    Tôi đồng ý với chính sách bảo mật
                  </span>
                </label>

                {/* Điểm nhấn nút Đỏ - mt-auto để luôn nằm dưới cùng */}
                <button
                  type="submit"
                  className="mt-auto flex w-full items-center justify-center rounded-xl bg-[#bf1e2e] px-8 py-4 text-[16px] font-bold uppercase tracking-wide text-white transition hover:-translate-y-0.5 hover:bg-[#9e1826] hover:shadow-md"
                >
                  Gửi liên hệ
                </button>
              </form>
            </div>
          </div>

          {/* CHANNELS */}
          <div className="mt-16 border-t border-[#E5E7EB] pt-12">
            <h2 className="text-center text-[28px] font-black uppercase text-[#283890]">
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
        </div>
      </section>
    </main>
  );
}