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
      <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-[#EEF4FF] text-[#2563EB]">
        {icon}
      </div>

      <div>
        <h3 className="text-[18px] font-bold text-[#1E2A5A]">{title}</h3>
        <div className="mt-1 text-[16px] leading-7 text-[#667085]">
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
      className="flex items-center justify-between rounded-3xl border border-[#E5EAF3] bg-white px-6 py-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EEF4FF] text-[#2563EB]">
          {icon}
        </div>
        <span className="text-[18px] font-medium text-[#1E2A5A]">{label}</span>
      </div>

      <ArrowRight className="h-5 w-5 text-[#1E2A5A]" />
    </Link>
  );
}

export default function LienHePage() {
  return (
    <main className="bg-[#F6F8FC]">
      {/* HERO */}
      <section className="border-b border-[#E5E7EB] bg-[linear-gradient(180deg,#F6F6FD_0%,#EEF2FF_100%)]">
        <div className="mx-auto max-w-7xl px-4 py-5 md:px-6">
          <div className="text-sm text-[#6B7280]">
            <Link href="/">Trang chủ</Link>
            <span className="mx-2">›</span>
            <span className="font-semibold text-[#1E3A8A]">Liên hệ</span>
          </div>

          <div className="py-14 text-center md:py-16">
            <h1 className="text-[42px] font-extrabold tracking-[-0.02em] text-[#1E2A5A] md:text-[56px]">
              LIÊN HỆ
            </h1>

            <p className="mx-auto mt-4 max-w-3xl text-[18px] leading-8 text-[#4B5563]">
              Thông tin liên hệ và hỗ trợ từ Nhà trường
            </p>
          </div>
        </div>
      </section>

      {/* MAIN */}
      <section className="py-11">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            {/* LEFT */}
            <div className="rounded-[28px] border border-[#E5EAF3] bg-white p-6 shadow-sm md:p-8">
              <div className="flex items-start gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#DCEBFF] text-[#2563EB]">
                  <Building2 className="h-8 w-8 stroke-2" />
                </div>

                <div className="flex-1 border-b border-[#E9EEF5] pb-5">
                  <h2 className="text-[26px] font-extrabold leading-tight text-[#1E2A5A] md:text-[28px]">
                    TRƯỜNG CÁN BỘ QUẢN LÝ GIÁO DỤC
                    <br />
                    THÀNH PHỐ HỒ CHÍ MINH
                  </h2>
                </div>
              </div>

              <div className="mt-6 space-y-6">
                <InfoItem
                  icon={<MapPin className="h-6 w-6" />}
                  title="Địa chỉ"
                  content={
                    <span className="info-hover">
                        7-9 Nguyễn Bỉnh Khiêm, Quận 1, Tp. Hồ Chí Minh
                    </span>
                  }
                />

                <InfoItem
                  icon={<Phone className="h-6 w-6" />}
                  title="Điện thoại"
                  content={
                    <span className="info-hover">
                        0283 8291718
                    </span>}
                />

                <InfoItem
                  icon={<Headphones className="h-6 w-6" />}
                  title="Hotline"
                  content={
                    <span className="info-hover">
                        0829 84 88 89 - 0764 14 79 79
                    </span>}
                />

                <InfoItem
                  icon={<Mail className="h-6 w-6" />}
                  title="Email"
                  content={
                    <a
                      href="mailto:cbql.hcm@iemh.edu.vn"
                      className="info-hover"
                    >
                      cbql.hcm@iemh.edu.vn
                    </a>
                  }
                />

                <InfoItem
                  icon={<Clock3 className="h-6 w-6" />}
                  title="Giờ làm việc"
                  content={
                    <span className="info-hover">
                        Thứ 2 – Thứ 6: 08:00 – 17:00
                    </span>}
                  
                />
              </div>

              {/* MAP */}
              <div className="mt-7 overflow-hidden rounded-3xl border border-[#E5EAF3]">
                <iframe
                  src="https://www.google.com/maps?q=7%20Nguyễn%20Bỉnh%20Khiêm%2C%20Quận%201%2C%20TP.HCM&output=embed"
                  width="100%"
                  height="260"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* RIGHT */}
            <div className="rounded-[28px] border border-[#E5EAF3] bg-white p-6 shadow-sm md:p-8">
              <h2 className="text-[30px] font-extrabold text-[#1E2A5A]">
                GỬI LIÊN HỆ
              </h2>

              <p className="mt-3 text-[16px] leading-7 text-[#4B5563]">
                Vui lòng điền thông tin, chúng tôi sẽ phản hồi sớm nhất.
              </p>

              <form className="mt-6 space-y-5">
                <div>
                  <label className="mb-2 block text-[16px] font-medium text-[#1E2A5A]">
                    Họ và tên <span className="text-[#EF4444]">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Nhập họ và tên"
                    className="h-12 w-full rounded-2xl border border-[#D9E0EA] px-4 text-[15px] text-[#111827] outline-none transition placeholder:text-[#98A2B3] focus:border-[#2563EB]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-[16px] font-medium text-[#1E2A5A]">
                    Email <span className="text-[#EF4444]">*</span>
                  </label>
                  <input
                    type="email"
                    placeholder="Nhập email"
                    className="h-12 w-full rounded-2xl border border-[#D9E0EA] px-4 text-[15px] text-[#111827] outline-none transition placeholder:text-[#98A2B3] focus:border-[#2563EB]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-[16px] font-medium text-[#1E2A5A]">
                    Số điện thoại <span className="text-[#EF4444]">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Nhập số điện thoại"
                    className="h-12 w-full rounded-2xl border border-[#D9E0EA] px-4 text-[15px] text-[#111827] outline-none transition placeholder:text-[#98A2B3] focus:border-[#2563EB]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-[16px] font-medium text-[#1E2A5A]">
                    Nội dung <span className="text-[#EF4444]">*</span>
                  </label>
                  <textarea
                    rows={6}
                    placeholder="Nhập nội dung liên hệ..."
                    className="w-full rounded-2xl border border-[#D9E0EA] px-4 py-3 text-[15px] text-[#111827] outline-none transition placeholder:text-[#98A2B3] focus:border-[#2563EB]"
                  />
                </div>

                <label className="flex items-center gap-3 text-[15px] text-[#2563EB]">
                  <input
                    type="checkbox"
                    className="h-4 w-4 rounded border border-[#BFD1F2]"
                  />
                  <span>Tôi đồng ý với chính sách bảo mật</span>
                </label>

                <button
                  type="submit"
                  className="flex h-12 w-full items-center justify-center rounded-2xl bg-[linear-gradient(90deg,#2563EB_0%,#2F80ED_100%)] text-[18px] font-semibold text-white transition hover:opacity-95"
                >
                  Gửi liên hệ
                </button>
              </form>
            </div>
          </div>

          {/* CHANNELS */}
          <div className="mt-12">
            <h2 className="text-center text-[26px] font-extrabold text-[#1E2A5A]">
              Các kênh liên hệ khác
            </h2>

            <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              <ContactChannel
                icon={<MessagesSquare className="h-5 w-5" />}
                label="Fanpage Facebook"
                href="#"
              />

              <ContactChannel
                icon={<MessagesSquare className="h-5 w-5" />}
                label="Zalo OA"
                href="#"
              />

              <ContactChannel
                icon={<Mail className="h-5 w-5" />}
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
