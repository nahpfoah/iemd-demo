"use client";

import PageHero from "@/src/components/Pagehero";

export default function PhongDaoTaoPage() {
  return (
    <main className="bg-white">
      <PageHero
        title="PHÒNG QLĐT & KHCN"
        description="Quản lý đào tạo, bồi dưỡng và phát triển khoa học công nghệ của Nhà trường"
        breadcrumbs={[
          { label: "Trang chủ", href: "/" },
          { label: "Giới thiệu", href: "/gioi-thieu" },
          { label: "Phòng QLĐT & KHCN" },
        ]}
      />

      <section className="mx-auto max-w-5xl px-4 py-12 md:px-6">
        {/* CHỨC NĂNG */}
        <div className="mb-10">
          <h2 className="mb-4 text-2xl font-extrabold text-[#1E3A8A]">
            Chức năng
          </h2>

          <ul className="space-y-3 text-[16px] leading-7 text-[#4B5563]">
            <li>
              • Tham mưu Hiệu trưởng quản lý và tổ chức thực hiện công tác đào
              tạo, bồi dưỡng của Trường.
            </li>
            <li>
              • Tổ chức triển khai công tác đào tạo, bồi dưỡng theo kế hoạch,
              phân cấp và chỉ đạo của Hiệu trưởng.
            </li>
          </ul>
        </div>

        {/* NHIỆM VỤ */}
        <div>
          <h2 className="mb-4 text-2xl font-extrabold text-[#1E3A8A]">
            Nhiệm vụ
          </h2>

          <ul className="space-y-4 text-[16px] leading-7 text-[#4B5563]">
            <li>
              • Tham mưu Hiệu trưởng cụ thể hóa và triển khai thực hiện các văn
              bản, quy định của Nhà nước về công tác đào tạo, bồi dưỡng thuộc
              trách nhiệm của Trường.
            </li>

            <li>
              • Phối hợp với các đơn vị có liên quan tham mưu Hiệu trưởng xây
              dựng các chương trình, tài liệu đào tạo, bồi dưỡng của Trường. Chủ
              trì phối hợp với Phòng Khoa học công nghệ và Hợp tác quốc tế; các
              Khoa, Bộ môn lập hồ sơ trình Bộ Giáo dục và Đào tạo xin phép tổ
              chức thực hiện các chương trình đào tạo, bồi dưỡng theo quy định.
            </li>

            <li>
              • àm đầu mối xác định nhu cầu đào tạo, bồi dưỡng của các địa
              phương. Xây dựng kế hoạch đào tạo, bồi dưỡng dài hạn và hàng năm
              của Trường trình Hiệu trưởng ban hành. Chủ động thông báo kế hoạch
              đào tạo, bồi dưỡng, chiêu sinh kịp thời và đề xuất bổ sung, điều
              chỉnh kế hoạch khi cần thiết.
            </li>

            <li>
              • Chủ trì liên hệ với các địa phương, cơ sở giáo dục và tham mưu
              Hiệu trưởng phát triển hợp tác, ký kết, tổ chức thực hiện và thanh
              lý các hợp đồng liên kết đào tạo, bồi dưỡng.
            </li>

            <li>
              • Chủ trì phối hợp với các với các đơn vị có liên quan tham mưu
              Hiệu trưởng xây dựng định mức thu và nội dung chi về hoạt động đào
              tạo, bồi dưỡng.
            </li>

            <li>
              • Phối hợp với các đơn vị trong và ngoài Trường xây dựng mạng lưới
              các cơ sở thực tế, thực tập, thực hành cho công tác đào tạo, bồi
              dưỡng của Trường.
            </li>

            <li>
              • Căn cứ kế hoạch phân công giảng dạy và mời giảng của từng Khoa,
              Bộ môn để tổng hợp, tư vấn cho Hiệu trưởng việc phân công giảng
              dạy và mời giảng trong toàn Trường. Chủ động cung cấp thông tin
              cho Trung tâm Thông tin – Thư viện in ấn tài liệu học tập phục vụ
              các lớp học. Xây dựng lịch giảng dạy, học tập và cử viên chức phụ
              trách quản lý lớp trình Hiệu trưởng quyết định. Duyệt, phân công
              chấm tổng thu hoạch. Thống kê giờ dạy theo từng học kỳ chuyển
              Phòng Kế hoạch - Tài chính tính tiền dạy thêm, mời giảng.
            </li>

            <li>
              • Tổ chức quản lý và điều hành kế hoạch giảng dạy, học tập (giảng
              dạy của giảng viên, học tập của học viên, công tác thực tế, thực
              tập…). Phối hợp Trung tâm Khảo thí và Đảm bảo chất lượng giáo dục
              và đào tạo xây dựng kế hoạch tổ chức các kỳ kiểm tra, thi cuối
              khóa.
            </li>

            <li>
              • Quản lý, lưu trữ và bảo mật hồ sơ giảng dạy, học tập; quản lý và
              cấp phát chứng chỉ, chứng nhận theo quy chế của Bộ Giáo dục và Đào
              tạo và quy định của Trường
            </li>
          </ul>
        </div>
      </section>
    </main>
  );
}
