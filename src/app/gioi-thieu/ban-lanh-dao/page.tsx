"use client";

import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, Home, ChevronRight } from "lucide-react";

type LeaderCardProps = {
  name: string;
  role: string;
  phone: string;
  email: string;
  responsibilities: string[];
  imageUrl: string;
};

function LeaderCard({
  name,
  role,
  phone,
  email,
  responsibilities,
  imageUrl,
}: LeaderCardProps) {
  return (
    <div className="group grid gap-8 rounded-3xl border border-gray-200 border-l-[6px] border-l-[#bf1e2e] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#bf1e2e] md:p-8 lg:grid-cols-[280px_1fr] lg:gap-12 lg:p-10">
      
      {/* KHỐI AVATAR */}
      <div className="flex flex-col items-center lg:items-start">
        <div className="relative aspect-[3/4] w-full max-w-[260px] overflow-hidden rounded-2xl border-4 border-gray-100 bg-[#f8f9fa] transition-colors duration-300 group-hover:border-[#fecc4f]">
          <Image 
            src={imageUrl} 
            alt={name} 
            fill 
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      </div>

      <div className="flex flex-col">
        <div className="mb-4">
          <span className="inline-block rounded-md bg-[#bf1e2e] px-4 py-1.5 text-[14px] font-bold uppercase tracking-widest text-white">
            {role}
          </span>
        </div>

        <h2 className="text-[26px] font-black uppercase tracking-tight text-[#283890] transition-colors duration-300 group-hover:text-[#bf1e2e] md:text-[32px] lg:text-[36px]">
          {name}
        </h2>

        {/* THÔNG TIN LIÊN HỆ */}
        <div className="mt-6 flex flex-col gap-4 border-y border-gray-100 py-6 md:flex-row md:items-center md:gap-10">
          <div className="flex items-center gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FFF4CC] text-[#283890] transition-colors duration-300 group-hover:bg-[#283890] group-hover:text-white">
              <Phone className="h-5 w-5" />
            </div>
            <span className="text-[15px] text-[#4B5563] lg:text-[16px]">
              Điện thoại:{" "}
              <span className="font-bold text-[#283890]">{phone}</span>
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FFF4CC] text-[#283890] transition-colors duration-300 group-hover:bg-[#283890] group-hover:text-white">
              <Mail className="h-5 w-5" />
            </div>
            <span className="text-[15px] text-[#4B5563] lg:text-[16px]">
              Email: <a href={`mailto:${email}`} className="font-bold text-[#283890] hover:underline">{email}</a>
            </span>
          </div>
        </div>

        {/* LĨNH VỰC PHỤ TRÁCH */}
        <div className="mt-8">
          <h3 className="mb-5 text-[17px] font-bold uppercase text-[#283890] lg:text-[18px]">
            Lĩnh vực phụ trách:
          </h3>
          <div className="space-y-4">
            {responsibilities.map((item, index) => (
              <div key={index} className="flex items-start gap-4">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#bf1e2e]" />
                <p className="text-[15px] leading-relaxed text-[#4B5563] lg:text-[16px]">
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
              <li>
                <Link href="/gioi-thieu" className="hover:text-[#283890] transition-colors">
                  Giới thiệu
                </Link>
              </li>
              <li>
                <ChevronRight className="h-4 w-4 text-gray-400" />
              </li>
              <li className="font-semibold text-[#bf1e2e]">
                Ban lãnh đạo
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
            Ban lãnh đạo
          </h2>
          <div className="mt-3 h-[3px] w-16 bg-[#bf1e2e]"></div>
          <p className="mt-6 text-[16px] leading-relaxed text-[#4B5563] lg:text-[18px]">
            Danh sách Ban Giám hiệu Trường Cán Bộ Quản Lý Giáo Dục TP.Hồ Chí Minh.
          </p>
        </div>

        {/* ========================================================= */}
        {/* DANH SÁCH LÃNH ĐẠO */}
        {/* ========================================================= */}
        <div className="space-y-8 lg:space-y-12">
          <LeaderCard
            name="TS. GVCC VŨ QUẢNG"
            role="Hiệu trưởng"
            phone="028 39101899"
            email="vuquang@iemh.edu.vn"
            imageUrl="/images/bgh/thayvuquang.jpg"
            responsibilities={[
              "Là người đứng đầu Nhà trường chịu trách nhiệm toàn bộ trước pháp luật, Bộ Giáo dục và Đào tạo và các cơ quan quản lý nhà nước khác về thực hiện chức năng, nhiệm vụ, quyền hạn của Hiệu trưởng được quy định tại Quy chế tổ chức và hoạt động của Trường.",
              "Phân công công việc cho Phó Hiệu trưởng, chỉ đạo Phó Hiệu trưởng giải quyết các công việc thuộc lĩnh vực do Phó Hiệu trưởng phụ trách.",
              "Trực tiếp lãnh đạo các lĩnh vực: Tổ chức bộ máy và cán bộ; công tác bảo vệ chính trị nội bộ; công tác quy hoạch, kế hoạch phát triển Trường; công tác tài chính, kế toán; công tác phòng chống tham nhũng, thực hành tiết kiệm, chống lãng phí; công tác đào tạo, bồi dưỡng của trường.",
              "Phụ trách Phòng Tổ chức – Hành chính, Phòng Tài chính – Quản trị.",
            ]}
          />

          <LeaderCard
            name="TS. GVC PHAN THỊ THÚY QUYÊN"
            role="Phó Hiệu trưởng"
            phone="028 38224646"
            email="ptquyen@iemh.edu.vn"
            imageUrl="/images/bgh/cothuyquyen.jpg" 
            responsibilities={[
              "Trực tiếp lãnh đạo các lĩnh vực: Công tác quản trị thiết bị, cơ sở vật chất; Hoạt động biên tập, xuất bản tạp chí; Công tác truyền thông, báo chí; quản lý, phát triển trang thông tin điện tử (website) của Trường; Công tác tuyển sinh, chiêu sinh và quản lý học viên trong lĩnh vực được phân công; Công tác đối ngoại, hành chính, tổng hợp; văn thư – lưu trữ; Hoạt động khoa học công nghệ; Công tác khảo thí và đảm bảo chất lượng giáo dục.",
              "Phụ trách Phòng Quản lý đào tạo và Khoa học công nghệ; Tạp chí Khoa học quản lý giáo dục; Trung tâm Ngoại ngữ - Tin học và Hợp tác quốc tế.",
              "Thực hiện các nhiệm vụ và ký các văn bản của Trường trong phạm vị do Hiệu trưởng phân công.",
            ]}
          />
        </div>
      </article>
    </main>
  );
}