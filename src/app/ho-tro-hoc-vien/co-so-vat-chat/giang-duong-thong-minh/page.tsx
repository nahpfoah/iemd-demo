import Link from "next/link";
import PageHero from "@/src/components/Pagehero";

function ArticleImage({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="overflow-hidden rounded-2xl bg-[#EEF2FF]">
      <img src={src} alt={alt} className="w-full object-cover" />
    </div>
  );
}

function ArticleText({ children }: { children: React.ReactNode }) {
  return <div className="text-[17px] leading-8 text-[#374151]">{children}</div>;
}

export default function GiangDuongThongMinhPage() {
  return (
    <main className="bg-[#F6F8FC]">
      <PageHero
        title="CƠ SỞ VẬT CHẤT"
        description="" 
        breadcrumbs={[
          { label: "Trang chủ", href: "/" },
          { label: "Hỗ trợ học viên", href: "/ho-tro-hoc-vien" },
          { label: "Cơ sở vật chất", href: "/ho-tro-hoc-vien/co-so-vat-chat" },
          { label: "Chi tiết" },
        ]}
      />

      <section className="py-10">
        <div className="mx-auto max-w-5xl px-4">
          <div className="rounded-3xl border border-[#E5EAF3] bg-white p-6 shadow-sm md:p-10">
            <h1 className="text-[28px] font-extrabold leading-tight text-[#1E2A5A] md:text-[34px]">
              Giảng đường thông minh và xu thế dạy học bằng công nghệ cao
            </h1>

            <div className="mt-8 space-y-6">
              <ArticleText>
                <p>
                  Khu giảng đường mới của Trường Cán bộ quản lý giáo dục Thành
                  phố Hồ Chí Minh sau thời gian cải tạo, sửa chữa đã trở nên độc
                  đáo và đầy đủ tiện nghi hiện đại hơn.
                </p>

                <p className="mt-5">
                  Khu giảng đường của Trường ở khu vực nhà A cao 4 tầng, hiện có
                  1 hội trường lớn với sức chứa hơn 300 học viên. Với hệ thống
                  âm thanh màn hình LED kích thước 3,6cm x 2,6cm, các màn hình
                  trong hội trường được bố trí mà bất cứ chỗ ngồi nào học viên
                  cũng có thể tiếp cận dễ dàng nhất.
                </p>
              </ArticleText>

              <ArticleImage
                src="/images/co-so-vat-chat-3.jpg"
                alt="Hội trường lớn của giảng đường"
              />

              <ArticleImage
                src="/images/co-so-vat-chat-3b.jpg"
                alt="Không gian giảng đường"
              />

              <ArticleText>
                <p>
                  Các phòng học trải dài từ tầng 1 đến tầng 4 với nhiều phòng
                  học lớn nhỏ với sức chứa từ 40 học viên đến 90 học viên.
                </p>
              </ArticleText>

              <ArticleImage
                src="/images/co-so-vat-chat-3c.jpg"
                alt="Các phòng học của giảng đường"
              />

              <ArticleText>
                <p>
                  Phòng học khang trang, đầy đủ ánh sáng. Mỗi phòng học đều được
                  trang bị những thiết bị hiện đại như máy chiếu, màn hình LED,
                  hệ thống điều hòa mát lạnh. Ngoài ra, mỗi học viên được trải
                  nghiệm trên máy vi tính có kết nối internet để trao đổi và
                  nhận tài liệu từ giảng viên.
                </p>
              </ArticleText>

              <ArticleImage
                src="/images/co-so-vat-chat-3d.jpg"
                alt="Trang thiết bị hiện đại trong phòng học"
              />

              <ArticleText>
                <p>
                  Với phương pháp mới, mỗi giảng viên đóng vai trò dẫn dắt học
                  viên chủ động tiếp cận kiến thức hơn. Trường đã trang bị phòng
                  máy vi tính với hơn 30 máy vi tính với phần mềm hiện đại nhằm
                  đáp ứng tốt mục tiêu đổi mới và nâng cao chất lượng đào tạo.
                </p>

                <p className="mt-5">
                  Về với Trường chúng tôi, Trường Cán bộ quản lý giáo dục Thành
                  phố Hồ Chí Minh không chỉ mang đến cho học viên không gian
                  phòng học với thiết kế thông minh từ âm thanh, ánh sáng đến
                  cách bày trí sáng tạo mà cả những tấm lòng của Quý Thầy, Cô
                  luôn tận tụy hết lòng vì học viên.
                </p>
              </ArticleText>

              <ArticleImage
                src="/images/co-so-vat-chat-3e.jpg"
                alt="Không gian học tập tại giảng đường"
              />

              <ArticleText>
                <p>
                  Với phương châm “Yêu trò, mến khách”, khu giảng đường còn mang
                  đến các lớp học, hội nghị, hội thảo của các đơn vị bạn những
                  buổi học, buổi họp mặt thật ý nghĩa và thú vị. Quý khách có
                  nhu cầu liên hệ về giảng đường lớp học, phòng họp xin vui lòng
                  liên hệ trực tiếp qua:
                </p>

                <p className="mt-5">Rất hân hạnh được phục vụ Quý khách!</p>
              </ArticleText>
            </div>

            <div className="mt-10">
              <Link
                href="/ho-tro-hoc-vien/co-so-vat-chat"
                className="inline-flex items-center gap-2 text-[16px] font-semibold text-[#2563EB] transition hover:gap-3"
              >
                ← Quay lại danh sách
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
