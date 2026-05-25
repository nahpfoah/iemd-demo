"use client";

import Link from "next/link";
import PageHero from "@/src/components/Pagehero";
import { ArrowLeft } from "lucide-react";

const rules = [
  "Xuất trình Giấy đi đường, Chứng minh nhân dân hoặc giấy tờ tùy thân hợp lệ cho nhân viên trực (bảo vệ) để làm thủ tục lưu trú.",
  "Không mang vũ khí, chất cháy, nổ, chất độc hại, súc vật và các loại đồ vật mà pháp luật cấm đem vào ký túc xá và nhà khách.",
  "Tự quản lý tài sản. Ban Quản lý nội trú chỉ chịu trách nhiệm đối với tài sản được ký gửi và phải có biên nhận của người giữ.",
  "Không tổ chức hoặc có hành vi dưới mọi hình thức có liên quan đến các tệ nạn xã hội: mại dâm, cờ bạc, trộm cắp…",
  "Không tự ý đổi phòng nếu chưa được sự đồng ý của nhân viên quản lý nội trú. Không tự ý đưa người lạ vào phòng và chỉ được phép tiếp khách tại nơi quy định của Ban Quản lý nội trú.",
  "Không tự ý di dời tài sản trong phòng hoặc từ phòng này sang phòng khác. Khi làm hỏng hoặc mất tài sản phải có trách nhiệm bồi thường.",
  "Khi ra khỏi phòng đề nghị kiểm tra và tắt các thiết bị điện, nước…, khóa cửa và gửi chìa khóa cho nhân viên trực.",
  "Không được đun nấu hoặc tổ chức uống rượu, bia trong phòng. Khi có nhu cầu về ăn uống vui lòng liên hệ với nhà ăn để được phục vụ.",
  "Ban quản lý nội trú thực hiện mở cửa từ 5 giờ đến 23 giờ. Quý khách có nhu cầu đi lại ngoài giờ quy định phải thông báo với nhân viên bảo vệ.",
  "Giờ quy định trả phòng là trước 12 giờ. Sau 12 giờ, quý khách phải thanh toán tiền phòng theo quy định của Ban quản lý nội trú. Vui lòng kiểm tra hành lý, tư trang và bàn giao chìa khóa phòng trước khi rời khỏi ký túc xá, nhà khách.",
];

function RuleCard({
  index,
  content,
}: {
  index: number;
  content: string;
}) {
  return (
    <li className="group flex items-start gap-4 rounded-2xl border-2 border-[#E5E7EB] border-l-[6px] border-l-[#283890] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#bf1e2e] hover:shadow-lg md:p-8">
      {/* Vòng tròn số đếm: Vàng -> Hover Đỏ */}
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#fecc4f] text-[18px] font-black text-[#283890] shadow-sm transition-colors duration-300 group-hover:bg-[#bf1e2e] group-hover:text-white">
        {index}
      </div>

      <div className="pt-2 text-[16px] leading-[1.7] text-[#4B5563] group-hover:text-[#283890] lg:text-[18px]">
        {content}
      </div>
    </li>
  );
}

export default function NoiQuyKyTucXaPage() {
  return (
    <main className="bg-[#f8f9fa]">
      <PageHero
        title="NỘI QUY NỘI TRÚ"
        description="Các quy định về sinh hoạt, an ninh trật tự dành cho học viên và khách lưu trú tại Ký túc xá, Nhà khách."
        breadcrumbs={[
          { label: "Trang chủ", href: "/" },
          { label: "Nội trú", href: "/ho-tro-hoc-vien/noi-tru" },
          { label: "Chi tiết" },
        ]}
      />

      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-[1024px] px-4 md:px-6 lg:px-8">
          <article className="overflow-hidden rounded-[32px] border-2 border-[#E5E7EB] border-t-[6px] border-t-[#283890] bg-white shadow-sm">
            
            {/* HEADER BÀI VIẾT */}
            <div className="border-b-2 border-[#E5E7EB] px-6 py-8 md:px-10 lg:px-14">
              <div className="mb-4">
                <span className="inline-block rounded-md bg-[#bf1e2e] px-3 py-1.5 text-[12px] font-black uppercase tracking-wider text-white shadow-sm">
                  Thông báo / Quy định
                </span>
              </div>

              <h1 className="text-[28px] font-black uppercase leading-[1.3] text-[#283890] md:text-[36px]">
                NỘI QUY KÝ TÚC XÁ VÀ NHÀ KHÁCH
              </h1>

              <p className="mt-3 text-[16px] font-bold text-[#6B7280] lg:text-[18px]">
                Trường Cán bộ Quản lý Giáo dục Thành phố Hồ Chí Minh
              </p>
            </div>

            {/* CONTENT */}
            <div className="px-6 py-8 md:px-10 lg:px-14">
              
              {/* Lời mở đầu - Khối Vàng Nhạt */}
              <div className="rounded-2xl border border-[#fde68a] bg-[#fffbeb] p-6 md:p-8">
                <p className="text-[16px] font-medium leading-[1.8] text-[#283890] lg:text-[18px]">
                  Đến với Ký túc xá và Nhà khách Trường Cán bộ quản lý giáo dục
                  Thành phố Hồ Chí Minh, xin Quý khách (học viên, sinh viên nội
                  trú và khách thuê phòng) vui lòng thực hiện nghiêm túc các quy định
                  sau đây để đảm bảo môi trường lưu trú văn minh, an toàn:
                </p>
              </div>

              {/* Danh sách Nội quy */}
              <ol className="mt-8 space-y-5 lg:mt-10 lg:space-y-6">
                {rules.map((rule, index) => (
                  <RuleCard key={index} index={index + 1} content={rule} />
                ))}
              </ol>

              {/* Lời kết - Nền Sáng Chữ Đỏ */}
              <div className="mt-12 rounded-[24px] border-2 border-[#E5E7EB] bg-[#f8f9fa] px-6 py-8 text-center shadow-sm md:px-10 lg:py-10">
                <p className="text-[16px] font-medium leading-[1.8] text-[#4B5563] lg:text-[18px]">
                  Ban Quản lý nội trú rất mong nhận được sự hợp tác của quý
                  khách trong việc thực hiện các quy định trên.
                </p>

                {/* Chữ Ban quản lý nội trú màu Đỏ */}
                <p className="mt-4 text-[20px] font-black uppercase tracking-widest text-[#bf1e2e] lg:text-[22px]">
                  Ban quản lý nội trú
                </p>
              </div>

              {/* NÚT QUAY LẠI ĐỒNG BỘ */}
              <div className="mt-12 border-t border-[#E5E7EB] pt-8">
                <Link
                  href="/ho-tro-hoc-vien/noi-tru"
                  className="group inline-flex items-center gap-2 rounded-xl bg-[#f8f9fa] px-6 py-3 text-[16px] font-bold text-[#4B5563] transition hover:bg-[#bf1e2e] hover:text-white"
                >
                  <ArrowLeft className="h-5 w-5 transition-transform group-hover:-translate-x-1" />
                  Quay lại danh sách
                </Link>
              </div>

            </div>
          </article>
        </div>
      </section>
    </main>
  );
}