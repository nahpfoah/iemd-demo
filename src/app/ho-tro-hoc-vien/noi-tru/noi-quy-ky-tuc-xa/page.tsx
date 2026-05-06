import Link from "next/link";
import PageHero from "@/src/components/Pagehero";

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
    <li className="flex items-start gap-4 rounded-3xl border border-[#E5EAF3] bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md md:p-6">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#2563EB] text-sm font-bold text-white">
        {index}
      </div>

      <div className="pt-0.5 text-[16px] leading-8 text-[#374151] md:text-[17px]">
        {content}
      </div>
    </li>
  );
}

export default function NoiQuyKyTucXaPage() {
  return (
    <main className="bg-[#F6F8FC]">
      <PageHero
        title="NỘI QUY KÝ TÚC XÁ"
        breadcrumbs={[
          { label: "Trang chủ", href: "/" },
          { label: "Nội trú", href: "/ho-tro-hoc-vien/noi-tru" },
          { label: "Chi tiết" },
        ]}
      />

      <section className="py-10 md:py-12">
        <div className="mx-auto max-w-5xl px-4">
          <div className="overflow-hidden rounded-4xl border border-[#E5EAF3] bg-white shadow-sm">
            <div className="border-b border-[#EEF2F7] px-6 py-7 md:px-10 md:py-8">
              <p className="text-sm font-semibold uppercase tracking-[0.08em] text-[#F59E0B]">
                Nội trú
              </p>

              <h1 className="mt-3 text-[28px] font-extrabold leading-tight text-[#1E2A5A] md:text-[36px]">
                Nội Quy Ký Túc Xá (Nội Trú)
              </h1>

              <p className="mt-3 text-[18px] font-semibold text-[#2563EB]">
                Trường Cán bộ quản lý giáo dục thành phố Hồ Chí Minh
              </p>
            </div>

            <div className="px-6 py-8 md:px-10 md:py-10">
              <div className="rounded-3xl bg-[linear-gradient(180deg,#F8FAFF_0%,#EEF4FF_100%)] p-5 md:p-6">
                <p className="text-[16px] leading-8 text-[#374151] md:text-[17px]">
                  Đến với ký túc xá và nhà khách Trường Cán bộ quản lý giáo dục
                  thành phố Hồ Chí Minh, xin quý khách (học viên, sinh viên nội
                  trú và khách thuê phòng) vui lòng thực hiện một số quy định
                  sau:
                </p>
              </div>

              <ol className="mt-8 space-y-4 md:space-y-5">
                {rules.map((rule, index) => (
                  <RuleCard key={index} index={index + 1} content={rule} />
                ))}
              </ol>

              <div className="mt-8 rounded-3xl bg-[#1E2A5A] px-6 py-7 text-center text-white md:px-8">
                <p className="text-[18px] leading-8 text-white/95 md:text-[19px]">
                  Ban Quản lý nội trú rất mong nhận được sự hợp tác của quý
                  khách trong việc thực hiện các quy định trên.
                </p>

                <p className="mt-4 text-[20px] font-bold text-[#FACC15]">
                  Ban quản lý nội trú
                </p>
              </div>

              <div className="mt-10">
                <Link
                  href="/ho-tro-hoc-vien/noi-tru"
                  className="inline-flex items-center gap-2 text-[16px] font-semibold text-[#2563EB] transition hover:gap-3"
                >
                  ← Quay lại danh sách
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}