"use client";

import Link from "next/link";
import { Phone, Mail, User } from "lucide-react";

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
    <div className="group grid gap-8 rounded-[32px] border-2 border-[#E5E7EB] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#bf1e2e] hover:shadow-xl md:p-10 lg:grid-cols-[280px_1fr] lg:gap-12">
      {/* Cột Avatar */}
      <div className="flex flex-col items-center lg:items-start">
        <div className="relative flex aspect-[3/4] w-full max-w-[260px] items-end justify-center overflow-hidden rounded-2xl border-4 border-[#E5E7EB] bg-[#f8f9fa] transition-colors duration-300 group-hover:border-[#fecc4f]">
          {/* Avatar Placeholder thiết kế mạnh mẽ hơn */}
          <div className="flex h-[80%] w-[70%] flex-col items-center justify-end rounded-t-full bg-[#283890]/10 pb-0 transition-colors duration-300 group-hover:bg-[#283890]/20">
            <User className="h-24 w-24 text-[#283890]/40" />
          </div>
        </div>
      </div>

      {/* Cột Nội dung */}
      <div className="flex flex-col">
        {/* Chức vụ (Nhãn Đỏ) */}
        <div className="mb-4">
          <span className="inline-block rounded-md bg-[#bf1e2e] px-4 py-1.5 text-[14px] font-black uppercase tracking-widest text-white shadow-sm">
            {role}
          </span>
        </div>

        {/* Tên Lãnh đạo */}
        <h2 className="text-[28px] font-black uppercase tracking-tight text-[#283890] transition-colors duration-300 group-hover:text-[#bf1e2e] md:text-[32px] lg:text-[40px]">
          {name}
        </h2>

        {/* Thông tin liên hệ */}
        <div className="mt-6 flex flex-col gap-4 border-y border-[#E5E7EB] py-6 md:flex-row md:items-center md:gap-10">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#fecc4f]/30 text-[#283890] transition-colors duration-300 group-hover:bg-[#bf1e2e] group-hover:text-white">
              <Phone className="h-5 w-5" />
            </div>
            <span className="text-[16px] text-[#4B5563] lg:text-[18px]">
              Điện thoại:{" "}
              <span className="font-bold text-[#283890]">{phone}</span>
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#fecc4f]/30 text-[#283890] transition-colors duration-300 group-hover:bg-[#bf1e2e] group-hover:text-white">
              <Mail className="h-5 w-5" />
            </div>
            <span className="text-[16px] text-[#4B5563] lg:text-[18px]">
              Email: <span className="font-bold text-[#283890]">{email}</span>
            </span>
          </div>
        </div>

        {/* Lĩnh vực phụ trách */}
        <div className="mt-8">
          <h3 className="mb-5 text-[18px] font-bold uppercase text-[#283890] lg:text-[20px]">
            Lĩnh vực phụ trách:
          </h3>
          <div className="space-y-4">
            {responsibilities.map((item, index) => (
              <div key={index} className="flex items-start gap-4">
                <span className="mt-2.5 h-2.5 w-2.5 shrink-0 rounded-sm bg-[#fecc4f]" />
                <p className="text-[16px] leading-[1.8] text-[#4B5563] lg:text-[18px]">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BanLanhDaoPage() {
  return (
    <main className="bg-[#f8f9fa]">
      {/* HERO SECTION ĐỒNG BỘ */}
      <section className="border-b border-[#E5E7EB] bg-white">
        <div className="mx-auto max-w-[1440px] px-4 py-6 md:px-6 lg:px-8">
          {/* BREADCRUMB */}
          <div className="text-[15px] font-medium text-[#6B7280]">
            <Link href="/" className="transition-colors hover:text-[#bf1e2e]">
              Trang chủ
            </Link>
            <span className="mx-2">›</span>
            <Link href="/gioi-thieu" className="transition-colors hover:text-[#bf1e2e]">
              Giới thiệu
            </Link>
            <span className="mx-2">›</span>
            <span className="font-bold text-[#283890]">Ban lãnh đạo</span>
          </div>

          <div className="py-16 text-center md:py-20 lg:py-24">
            <h1 className="text-[40px] font-black uppercase tracking-tight text-[#283890] md:text-[56px] lg:text-[64px]">
              BAN LÃNH ĐẠO
            </h1>

            <div className="mt-6 flex items-center justify-center gap-4">
              <div className="h-1.5 w-16 rounded-full bg-[#bf1e2e]" />
              <span className="text-[20px] text-[#fecc4f]">★</span>
              <div className="h-1.5 w-16 rounded-full bg-[#bf1e2e]" />
            </div>

            <p className="mx-auto mt-6 max-w-4xl text-[18px] leading-[1.8] text-[#4B5563] md:text-[20px] lg:text-[22px]">
              Danh sách Ban Giám hiệu Trường Cán Bộ Quản Lý Giáo Dục TP.Hồ Chí Minh
            </p>
          </div>
        </div>
      </section>

      {/* CONTENT DANH SÁCH LÃNH ĐẠO */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 md:px-6 lg:px-8">
          <div className="space-y-10 lg:space-y-12">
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
                "Phụ trách Khoa Quản lý giáo dục; Trung tâm Đào tạo và Tư vấn giáo dục.",
                "Thực hiện các nhiệm vụ và ký các văn bản của Trường trong phạm vị do Hiệu trưởng phân công.",
              ]}
            />

            <LeaderCard
              name="TS. GVC PHAN THỊ THÚY QUYÊN"
              role="Phó Hiệu trưởng"
              phone="028 38224646"
              email="ptquyen@iemh.edu.vn"
              responsibilities={[
                "Trực tiếp lãnh đạo các lĩnh vực: Công tác quản trị thiết bị, cơ sở vật chất; Hoạt động biên tập, xuất bản tạp chí; Công tác truyền thông, báo chí; quản lý, phát triển trang thông tin điện tử (website) của Trường; Công tác tuyển sinh, chiêu sinh và quản lý học viên trong lĩnh vực được phân công; Công tác đối ngoại, hành chính, tổng hợp; văn thư – lưu trữ; Hoạt động khoa học công nghệ; Công tác khảo thí và đảm bảo chất lượng giáo dục.",
                "Phụ trách Phòng Quản lý đào tạo và Khoa học công nghệ; Tạp chí Khoa học quản lý giáo dục; Trung tâm Ngoại ngữ - Tin học và Hợp tác quốc tế.",
                "Thực hiện các nhiệm vụ và ký các văn bản của Trường trong phạm vị do Hiệu trưởng phân công.",
              ]}
            />
          </div>
        </div>
      </section>
    </main>
  );
}