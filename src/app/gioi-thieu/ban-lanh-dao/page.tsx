import Link from "next/link";
import { Phone, Mail } from "lucide-react";

type LeaderCardProps = {
  name: string;
  role: string;
  phone: string;
  email: string;
  responsibilities: string[];
};

function LeaderCard({
  name,
  role,
  phone,
  email,
  responsibilities,
}: LeaderCardProps) {
  return (
    <div className="grid gap-6 border-b border-[#E5E7EB] pb-8 md:grid-cols-[220px_1fr] md:gap-8">
      {/* Avatar */}
      <div className="flex justify-center md:justify-start">
        <div className="flex h-60 w-47.5 items-center justify-center rounded-xl border border-[#E5E7EB] bg-[linear-gradient(180deg,#F5F7FB_0%,#EEF2FF_100%)] shadow-sm">
          <div className="flex h-45 w-30 flex-col items-center justify-end rounded-[999px_999px_28px_28px] bg-[#DDE4F7] pt-6">
            <div className="h-12 w-12 rounded-full bg-[#C7D2FE]" />
            <div className="mt-3 h-20 w-20 rounded-t-full bg-[#C7D2FE]" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div>
        <h2 className="text-[22px] font-extrabold tracking-[-0.01em] text-[#1E3A8A] md:text-[26px]">
          {name}
        </h2>

        <p className="mt-2 text-[18px] font-medium text-[#D49A2A]">{role}</p>

        <div className="mt-5 space-y-3">
          <div className="flex items-center gap-3 text-[15px] text-[#4B5563]">
            <Phone className="h-4 w-4 text-[#7AA1FF]" />
            <span>
              Điện thoại:{" "}
              <span className="font-medium text-[#374151]">{phone}</span>
            </span>
          </div>

          <div className="flex items-center gap-3 text-[15px] text-[#4B5563]">
            <Mail className="h-4 w-4 text-[#7AA1FF]" />
            <span>
              Email: <span className="font-medium text-[#374151]">{email}</span>
            </span>
          </div>
        </div>

        <div className="mt-6 space-y-4">
          {responsibilities.map((item, index) => (
            <div key={index} className="flex items-start gap-3">
              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D49A2A]" />
              <p className="text-[15px] leading-8 text-[#4B5563]">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function BanLanhDaoPage() {
  return (
    <main className="bg-[#F8FAFC]">
      {/* HERO */}
      <section className="border-b border-[#E5E7EB] bg-[linear-gradient(180deg,#F7F8FD_0%,#EEF2FF_100%)]">
        <div className="mx-auto max-w-7xl px-4 py-5 md:px-6">
          <div className="text-sm text-[#6B7280]">
            <Link href="/">Trang chủ</Link>
            <span className="mx-2">›</span>
            <Link href="/gioi-thieu">Giới thiệu</Link>
            <span className="mx-2">›</span>
            <span className="font-semibold text-[#1E3A8A]">Ban lãnh đạo</span>
          </div>

          <div className="py-14 text-center">
            <h1 className="text-[40px] font-extrabold text-[#1E3A8A] md:text-[52px]">
              BAN LÃNH ĐẠO
            </h1>
            <p className="mt-4 text-[18px] text-[#6B7280]">
              Danh sách Ban Giám hiệu Nhà trường
            </p>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="rounded-[28px] border border-[#E5E7EB] bg-white p-8 shadow-sm md:p-10">
            <div className="space-y-8">
              <LeaderCard
                name="TS. GVCC VŨ QUẢNG"
                role="Hiệu trưởng"
                phone="028 39101899"
                email="vuquang@iemh.edu.vn"
                responsibilities={[
                  "Là người đứng đầu Nhà trường chịu trách nhiệm toàn bộ trước pháp luật, Bộ Giáo dục và Đào tạo và các cơ quan quản lý nhà nước khác về thực hiện chức năng, nhiệm vụ, quyền hạn của Hiệu trưởng được quy định tại Quy chế tổ chức và hoạt động của Trường.",
                  "Phân công công việc cho Phó Hiệu trưởng, chỉ đạo Phó Hiệu trưởng giải quyết các công việc thuộc lĩnh vực do Phó Hiệu trưởng phụ trách.",
                  "Trực tiếp lãnh đạo các lĩnh vực: Tổ chức bộ máy và cán bộ; công tác bảo vệ chính trị nội bộ; công tác quy hoạch, kế hoạch phát triển Trường; công tác tài chính, kế toán; công tác phòng chống tham nhũng, thực hành tiết kiệm, chống lãng phí; công tác đào tạo, bồi dưỡng của trường.",
                  "Phụ trách Phòng Tổ chức – Hành chính, Phòng Tài chính – Quản trị.",
                ]}
              />

              <LeaderCard
                name="TS. GVC VŨ ĐÌNH BẢY"
                role="Phó Hiệu trưởng"
                phone="028 39117455"
                email="vdbay@iemh.edu.vn"
                responsibilities={[
                  "Trực tiếp lãnh đạo các lình vực: Công tác phát triển chương trình, tài liệu; Hoạt động chuyên môn của Khoa; Công tác thi đua, khen thưởng và kỷ luật; Công tác tuyển sinh, chiêu sinh trong lĩnh vực được phân công; Công tác đảm bảo an ninh, trật tự và phòng cháy chữa cháy.",
                  "Phụ trách Khoa Khoa Quản lý giáo dục; Trung tâm Đào tạo và Tư vấn giáo dục.",
                  "Thực hiện các nhiệm vụ và ký các văn bản của Trương trong phạm vị do Hiệu trưởng phân công.",
                ]}
              />

              <LeaderCard
                name="TS. GVC PHAN THỊ THÚY QUYÊN"
                role="Phó Hiệu trưởng"
                phone="028 38224646"
                email="ptquyen@iemh.edu.vn"
                responsibilities={[
                  "Trực tiếp lãnh đạo các lình vực: Công tác quản trị thiết bị, cơ sở vật chất; Hoạt động biên tập, xuất bản tạp chí; Công tác truyền thông, báo chí; quản lý, phát triển trang thông tin điện tử(website) của Trường; Công tác tuyển sinh, chiêu sinh và quản lý học viên trong lĩnh vực được phân công; Công tác đối ngoại, hành chính, tổng hợp; văn thư – lưu trữ; Hoạt động khoa học công nghệ; Công tác khảo thí và đảm bảo chất lượng giáo dục.",
                  "Phụ trách Phòng Quản lý đào tạo và Khoa học công nghệ; Tạp chí Khoa học quản lý giáo dục; Trung tâm Ngoại ngữ - Tin học và Hợp tác quốc tế.",
                  "Thực hiện các nhiệm vụ và ký các văn bản của Trương trong phạm vị do Hiệu trưởng phân công.",
                ]}
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}