"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  Search,
  Calendar,
  Clock,
  ChevronRight,
  Phone,
  X,
  FileText
} from "lucide-react";

type Course = {
  title: string;
  status: "open" | "coming";
  date: string;
  type: string;
  group: string;
};

const courses: Course[] = [
  {
    title: "Bồi dưỡng Hiệu trưởng trường tiểu học, trung học",
    status: "open",
    date: "15/05/2026",
    type: "Tại trường",
    group: "Bồi dưỡng quản lý giáo dục",
  },
  {
    title: "Bồi dưỡng lãnh đạo cấp phòng giáo dục và đào tạo",
    status: "coming",
    date: "25/05/2026",
    type: "Tại trường",
    group: "Bồi dưỡng quản lý giáo dục",
  },
  {
    title: "Bồi dưỡng theo tiêu chuẩn chức danh GVTH Hạng II",
    status: "open",
    date: "10/05/2026",
    type: "Trực tuyến",
    group: "Chức danh nghề nghiệp",
  },
  {
    title: "Nghiệp vụ quản lý trường mầm non",
    status: "open",
    date: "05/2026",
    type: "Tại trường",
    group: "Nghiệp vụ sư phạm",
  },
];

function PageHero({
  title,
  description,
  breadcrumbs,
}: {
  title: string;
  description: string;
  breadcrumbs: {
    label: string;
    href?: string;
  }[];
}) {
  return (
    <section className="border-b border-[#E5E7EB] bg-white">
      <div className="mx-auto max-w-[1440px] px-4 py-6 md:px-6 lg:px-8">
        <div className="text-[15px] font-medium text-[#6B7280]">
          {breadcrumbs.map((item, index) => (
            <span key={`${item.label}-${index}`}>
              {index > 0 && <span className="mx-2">›</span>}
              {item.href ? (
                <Link href={item.href} className="transition-colors hover:text-[#bf1e2e]">
                  {item.label}
                </Link>
              ) : (
                <span className="font-bold text-[#283890]">
                  {item.label}
                </span>
              )}
            </span>
          ))}
        </div>

        <div className="py-16 text-center md:py-20 lg:py-24">
          <h1 className="text-[40px] font-black uppercase tracking-tight text-[#283890] md:text-[56px] lg:text-[64px]">
            {title}
          </h1>

          <div className="mt-6 flex items-center justify-center gap-4">
            <div className="h-1.5 w-16 rounded-full bg-[#bf1e2e]" />
            <span className="text-[20px] text-[#fecc4f]">★</span>
            <div className="h-1.5 w-16 rounded-full bg-[#bf1e2e]" />
          </div>

          <p className="mx-auto mt-6 max-w-4xl text-[18px] leading-[1.8] text-[#4B5563] md:text-[20px] lg:text-[22px]">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}

function StatusBadge({ status }: { status: Course["status"] }) {
  if (status === "open") {
    return (
      <span className="inline-block rounded-md bg-[#fecc4f]/20 px-3 py-1 text-[13px] font-bold uppercase tracking-wider text-[#d97706] shadow-sm">
        Đang tuyển sinh
      </span>
    );
  }

  return (
    <span className="inline-block rounded-md bg-[#E5E7EB] px-3 py-1 text-[13px] font-bold uppercase tracking-wider text-[#4B5563] shadow-sm">
      Sắp khai giảng
    </span>
  );
}

function RegisterModal({
  open,
  onClose,
  selectedCourse,
}: {
  open: boolean;
  onClose: () => void;
  selectedCourse: string;
}) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    alert(
      `Đăng ký thành công!\n\nKhóa học: ${selectedCourse || "Tư vấn chung"}\nHọ tên: ${fullName}\nSĐT: ${phone}\nEmail: ${email}\nGhi chú: ${note || "Không có"}`
    );

    setFullName("");
    setPhone("");
    setEmail("");
    setNote("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm">
      <div className="relative w-full max-w-xl rounded-3xl border-t-8 border-t-[#bf1e2e] bg-white p-8 shadow-2xl md:p-10">
        <button
          onClick={onClose}
          className="absolute right-5 top-5 rounded-full bg-[#f8f9fa] p-2 text-[#4B5563] transition hover:bg-[#bf1e2e] hover:text-white"
          aria-label="Đóng"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="pr-8">
          <h3 className="text-[28px] font-black uppercase text-[#283890]">
            Đăng ký khóa học
          </h3>
          <p className="mt-2 text-[15px] leading-7 text-[#6B7280]">
            Vui lòng điền thông tin để Nhà trường liên hệ tư vấn và hỗ trợ đăng ký.
          </p>
        </div>

        <div className="mt-6 rounded-xl border-l-4 border-l-[#fecc4f] bg-[#f8f9fa] px-5 py-4 text-[15px] text-[#283890]">
          <span className="font-bold">Khóa học:</span>{" "}
          {selectedCourse || "Tư vấn chung"}
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div>
            <label className="mb-2 block text-[15px] font-bold text-[#374151]">
              Họ và tên <span className="text-[#bf1e2e]">*</span>
            </label>
            <input
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Nhập họ và tên"
              className="w-full rounded-xl border-2 border-[#E5E7EB] px-4 py-3.5 text-[15px] outline-none transition focus:border-[#283890]"
            />
          </div>

          <div>
            <label className="mb-2 block text-[15px] font-bold text-[#374151]">
              Số điện thoại <span className="text-[#bf1e2e]">*</span>
            </label>
            <input
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Nhập số điện thoại"
              className="w-full rounded-xl border-2 border-[#E5E7EB] px-4 py-3.5 text-[15px] outline-none transition focus:border-[#283890]"
            />
          </div>

          <div>
            <label className="mb-2 block text-[15px] font-bold text-[#374151]">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Nhập email"
              className="w-full rounded-xl border-2 border-[#E5E7EB] px-4 py-3.5 text-[15px] outline-none transition focus:border-[#283890]"
            />
          </div>

          <div>
            <label className="mb-2 block text-[15px] font-bold text-[#374151]">
              Ghi chú
            </label>
            <textarea
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Nội dung cần tư vấn thêm..."
              className="w-full rounded-xl border-2 border-[#E5E7EB] px-4 py-3.5 text-[15px] outline-none transition focus:border-[#283890]"
            />
          </div>

          <div className="flex flex-col gap-3 pt-4 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border-2 border-[#E5E7EB] px-6 py-3 text-[15px] font-bold text-[#4B5563] transition hover:bg-[#f8f9fa]"
            >
              Hủy
            </button>

            <button
              type="submit"
              className="rounded-xl bg-[#bf1e2e] px-8 py-3 text-[15px] font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#9e1826] hover:shadow-lg"
            >
              Gửi thông tin
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function CourseItem({
  course,
  onRegister,
}: {
  course: Course;
  onRegister: (course: Course) => void;
}) {
  return (
    <div className="group flex flex-col gap-6 rounded-2xl border-2 border-[#E5E7EB] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#283890] hover:shadow-lg md:flex-row lg:p-8">
      {/* Thumbnail Khóa học */}
      <div className="aspect-video w-full shrink-0 overflow-hidden rounded-xl border border-black/5 bg-[#f8f9fa] md:w-[260px] lg:w-[320px]">
        {/* Placeholder Thumbnail - Có thể thay bằng thẻ Image sau */}
        <div className="h-full w-full bg-[linear-gradient(135deg,#DCEBFF_0%,#F5F7FB_100%)] transition-transform duration-500 group-hover:scale-105" />
      </div>

      {/* Nội dung */}
      <div className="flex flex-1 flex-col justify-between">
        <div>
          <div className="mb-3 flex items-center justify-between">
            <StatusBadge status={course.status} />
            <span className="text-[13px] font-bold text-[#6B7280]">{course.group}</span>
          </div>

          <h3 className="text-[20px] font-black leading-[1.4] text-[#283890] transition-colors duration-300 group-hover:text-[#bf1e2e] lg:text-[22px]">
            {course.title}
          </h3>

          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-[15px] font-medium text-[#4B5563]">
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-[#bf1e2e]" />
              <span>Khai giảng: <span className="font-bold text-[#283890]">{course.date}</span></span>
            </div>

            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-[#bf1e2e]" />
              <span>Hình thức: <span className="font-bold text-[#283890]">{course.type}</span></span>
            </div>
          </div>
        </div>

        {/* Nút hành động */}
        <div className="mt-6 flex shrink-0 flex-wrap gap-3 border-t border-[#E5E7EB] pt-6">
          <button className="rounded-xl border-2 border-[#E5E7EB] px-6 py-2.5 text-[15px] font-bold text-[#4B5563] transition hover:border-[#283890] hover:bg-[#f8f9fa] hover:text-[#283890]">
            Chi tiết khóa học
          </button>

          <button
            onClick={() => onRegister(course)}
            className="flex items-center gap-2 rounded-xl bg-[#bf1e2e] px-6 py-2.5 text-[15px] font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#9e1826] hover:shadow-md"
          >
            Đăng ký ngay
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function DaoTaoPage() {
  const [keyword, setKeyword] = useState("");
  const [group, setGroup] = useState("");
  const [studyType, setStudyType] = useState("");
  const [status, setStatus] = useState("");
  const [activeTab, setActiveTab] = useState("all");

  const [searchKeyword, setSearchKeyword] = useState("");
  const [searchGroup, setSearchGroup] = useState("");
  const [searchStudyType, setSearchStudyType] = useState("");
  const [searchStatus, setSearchStatus] = useState("");

  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [selectedCourseTitle, setSelectedCourseTitle] = useState("");

  const handleSearch = () => {
    setSearchKeyword(keyword.trim());
    setSearchGroup(group);
    setSearchStudyType(studyType);
    setSearchStatus(status);
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const handleOpenRegister = (course?: Course) => {
    setSelectedCourseTitle(course?.title || "Tư vấn chương trình đào tạo");
    setIsRegisterOpen(true);
  };

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const matchKeyword = searchKeyword
        ? course.title.toLowerCase().includes(searchKeyword.toLowerCase())
        : true;

      const matchGroup = searchGroup ? course.group === searchGroup : true;
      const matchStudyType = searchStudyType
        ? course.type === searchStudyType
        : true;
      const matchStatus = searchStatus ? course.status === searchStatus : true;

      const matchTab =
        activeTab === "all"
          ? true
          : activeTab === "onsite"
            ? course.type === "Tại trường"
            : activeTab === "custom"
              ? course.group === "Nghiệp vụ sư phạm"
              : activeTab === "upcoming"
                ? course.status === "coming"
                : true;

      return (
        matchKeyword && matchGroup && matchStudyType && matchStatus && matchTab
      );
    });
  }, [searchKeyword, searchGroup, searchStudyType, searchStatus, activeTab]);

  return (
    <main className="bg-[#f8f9fa]">
      <PageHero
        title="CHƯƠNG TRÌNH ĐÀO TẠO"
        description="IEMH tổ chức các chương trình đào tạo và bồi dưỡng dành cho cán bộ quản lý giáo dục, giáo viên và viên chức ngành giáo dục với nhiều hình thức linh hoạt."
        breadcrumbs={[
          { label: "Trang chủ", href: "/" },
          { label: "Đào tạo" },
        ]}
      />

      {/* TÌM KIẾM - LOẠI BỎ VIỀN XANH TỔNG THỂ, DÙNG VIỀN XÁM + SHADOW */}
      <section className="-mt-10 relative z-10 px-4 md:px-6 lg:px-8">
        <div className="mx-auto max-w-[1440px]">
          <div className="rounded-[24px] border border-[#E5E7EB] bg-white p-5 shadow-[0_20px_40px_rgba(0,0,0,0.06)] lg:p-6">
            <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr_1fr_1fr_auto]">
              
              <div className="flex items-center gap-3 rounded-xl border-2 border-[#E5E7EB] px-4 py-3 transition-colors focus-within:border-[#283890] hover:border-[#D1D5DB]">
                <Search className="h-5 w-5 text-[#9CA3AF] transition-colors group-focus-within:text-[#283890]" />
                <input
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  onKeyDown={handleSearchKeyDown}
                  placeholder="Nhập tên khóa học..."
                  className="w-full bg-transparent text-[15px] font-medium outline-none placeholder:text-[#9CA3AF] placeholder:font-normal"
                />
              </div>

              <select
                value={group}
                onChange={(e) => setGroup(e.target.value)}
                className="rounded-xl border-2 border-[#E5E7EB] px-4 py-3 text-[15px] font-medium text-[#4B5563] outline-none transition-colors focus:border-[#283890] hover:border-[#D1D5DB]"
              >
                <option value="">Nhóm chương trình</option>
                <option value="Bồi dưỡng quản lý giáo dục">Bồi dưỡng QLGD</option>
                <option value="Nghiệp vụ sư phạm">Nghiệp vụ sư phạm</option>
                <option value="Chức danh nghề nghiệp">Chức danh nghề nghiệp</option>
              </select>

              <select
                value={studyType}
                onChange={(e) => setStudyType(e.target.value)}
                className="rounded-xl border-2 border-[#E5E7EB] px-4 py-3 text-[15px] font-medium text-[#4B5563] outline-none transition-colors focus:border-[#283890] hover:border-[#D1D5DB]"
              >
                <option value="">Hình thức học</option>
                <option value="Tại trường">Tại trường</option>
                <option value="Trực tuyến">Trực tuyến</option>
              </select>

              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="rounded-xl border-2 border-[#E5E7EB] px-4 py-3 text-[15px] font-medium text-[#4B5563] outline-none transition-colors focus:border-[#283890] hover:border-[#D1D5DB]"
              >
                <option value="">Trạng thái</option>
                <option value="open">Đang tuyển sinh</option>
                <option value="coming">Sắp khai giảng</option>
              </select>

              <button
                onClick={handleSearch}
                className="rounded-xl bg-[#bf1e2e] px-8 py-3 text-[16px] font-bold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#9e1826] hover:shadow-md"
              >
                Tìm kiếm
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT CHÍNH */}
      <section className="py-12 lg:py-20">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-4 md:px-6 lg:grid-cols-[1fr_360px] lg:px-8 xl:grid-cols-[1fr_400px]">
          
          {/* CỘT TRÁI - DANH SÁCH KHÓA HỌC */}
          <div className="space-y-8">
            
            {/* TABS LỌC KHÓA HỌC */}
            <div className="flex flex-wrap gap-3 border-b-2 border-[#E5E7EB] pb-4">
              {[
                { id: "all", label: "Tất cả" },
                { id: "onsite", label: "Đào tạo tại trường" },
                { id: "custom", label: "Đào tạo theo yêu cầu" },
                { id: "upcoming", label: "Khai giảng sắp tới" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-lg px-5 py-2.5 text-[15px] font-bold transition-all ${
                    activeTab === tab.id
                      ? "bg-[#fecc4f] text-[#283890] shadow-sm"
                      : "bg-white text-[#6B7280] hover:bg-[#E5E7EB] hover:text-[#283890]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* DANH SÁCH KHÓA HỌC */}
            <div className="space-y-6">
              {filteredCourses.length > 0 ? (
                filteredCourses.map((course, i) => (
                  <CourseItem
                    key={i}
                    course={course}
                    onRegister={handleOpenRegister}
                  />
                ))
              ) : (
                <div className="rounded-2xl border-2 border-dashed border-[#E5E7EB] bg-white p-16 text-center shadow-sm">
                  <p className="text-[18px] font-bold text-[#6B7280]">Không tìm thấy khóa học phù hợp với bộ lọc hiện tại.</p>
                  <button 
                    onClick={() => {
                      setKeyword(""); setGroup(""); setStudyType(""); setStatus(""); setActiveTab("all");
                      setSearchKeyword(""); setSearchGroup(""); setSearchStudyType(""); setSearchStatus("");
                    }}
                    className="mt-4 text-[#bf1e2e] font-bold hover:underline"
                  >
                    Xóa bộ lọc
                  </button>
                </div>
              )}
            </div>

            {/* THÔNG BÁO TUYỂN SINH - BOX VÀNG NHẠT */}
            <div className="mt-12 rounded-[24px] border border-[#fef0c7] bg-[#fffbeb] p-8 lg:p-10">
              <div className="mb-8 flex flex-col gap-4 border-b border-[#fde68a] pb-6 sm:flex-row sm:items-center sm:justify-between">
                <h2 className="text-[28px] font-black uppercase tracking-tight text-[#283890] lg:text-[32px]">
                  Thông báo tuyển sinh
                </h2>
                <Link
                  href="#"
                  className="rounded-lg bg-[#283890] px-5 py-2 text-[14px] font-bold text-white transition hover:bg-[#bf1e2e]"
                >
                  Xem tất cả
                </Link>
              </div>

              <div className="grid gap-6 md:grid-cols-2 lg:gap-10">
                <div className="space-y-5">
                  <div className="group flex cursor-pointer items-start gap-4">
                    <FileText className="mt-1 h-6 w-6 shrink-0 text-[#d97706] transition-colors group-hover:text-[#bf1e2e]" />
                    <p className="text-[15px] leading-[1.6] text-[#4B5563] transition-colors group-hover:text-[#283890]">
                      <span className="font-bold text-[#283890]">27/04/2026</span> - Thông báo chiêu sinh, bồi dưỡng chức danh nghề nghiệp GVTH Hạng II tại Đồng Nai
                    </p>
                  </div>
                  <div className="group flex cursor-pointer items-start gap-4">
                    <FileText className="mt-1 h-6 w-6 shrink-0 text-[#d97706] transition-colors group-hover:text-[#bf1e2e]" />
                    <p className="text-[15px] leading-[1.6] text-[#4B5563] transition-colors group-hover:text-[#283890]">
                      <span className="font-bold text-[#283890]">25/05/2026</span> - Thông báo chiêu sinh, bồi dưỡng thường xuyên mầm non, trường phổ thông
                    </p>
                  </div>
                </div>

                <div className="space-y-5">
                  <div className="group flex cursor-pointer items-start gap-4">
                    <FileText className="mt-1 h-6 w-6 shrink-0 text-[#d97706] transition-colors group-hover:text-[#bf1e2e]" />
                    <p className="text-[15px] leading-[1.6] text-[#4B5563] transition-colors group-hover:text-[#283890]">
                      <span className="font-bold text-[#283890]">27/05/2026</span> - Thông báo chiêu sinh tạo bồi dưỡng chức danh nghề nghiệp GVTH Hạng II
                    </p>
                  </div>
                  <div className="group flex cursor-pointer items-start gap-4">
                    <FileText className="mt-1 h-6 w-6 shrink-0 text-[#d97706] transition-colors group-hover:text-[#bf1e2e]" />
                    <p className="text-[15px] leading-[1.6] text-[#4B5563] transition-colors group-hover:text-[#283890]">
                      <span className="font-bold text-[#283890]">29/04/2026</span> - Thông báo khai giảng bồi dưỡng cán bộ quản lý giáo dục tại Châu Đức
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* CỘT PHẢI - FORM TƯ VẤN STICKY */}
          <div className="relative">
            <div className="sticky top-32 rounded-[24px] border-2 border-[#E5E7EB] border-t-[6px] border-t-[#bf1e2e] bg-white p-6 shadow-xl lg:p-8">
              <h3 className="text-[24px] font-black uppercase text-[#283890]">
                Đăng ký tư vấn
              </h3>

              <p className="mt-3 text-[15px] leading-[1.6] text-[#6B7280]">
                Để lại thông tin, chuyên viên tư vấn của Nhà trường sẽ liên hệ hỗ trợ bạn sớm nhất.
              </p>

              <div className="mt-6 space-y-4">
                <input
                  placeholder="Họ tên của bạn *"
                  className="w-full rounded-xl border-2 border-[#E5E7EB] px-4 py-3.5 text-[15px] font-medium outline-none transition-colors focus:border-[#283890]"
                />
                <input
                  placeholder="Số điện thoại *"
                  className="w-full rounded-xl border-2 border-[#E5E7EB] px-4 py-3.5 text-[15px] font-medium outline-none transition-colors focus:border-[#283890]"
                />
                <textarea
                  placeholder="Khóa học quan tâm / Nội dung cần tư vấn"
                  rows={4}
                  className="w-full rounded-xl border-2 border-[#E5E7EB] px-4 py-3.5 text-[15px] font-medium outline-none transition-colors focus:border-[#283890]"
                />
              </div>

              <button className="mt-6 w-full rounded-xl bg-[#bf1e2e] py-4 text-[16px] font-bold uppercase tracking-wider text-white shadow-md transition-all hover:-translate-y-1 hover:bg-[#9e1826] hover:shadow-lg">
                Đăng ký ngay
              </button>

              <div className="mt-8 rounded-xl bg-[#f8f9fa] p-6 text-center">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#fecc4f] text-[#283890]">
                  <Phone className="h-6 w-6" />
                </div>
                <p className="text-[14px] font-bold uppercase tracking-wider text-[#4B5563]">Hỗ trợ tư vấn trực tiếp</p>
                <p className="mt-2 text-[28px] font-black text-[#bf1e2e]">0829 84 88 89</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <RegisterModal
        open={isRegisterOpen}
        onClose={() => setIsRegisterOpen(false)}
        selectedCourse={selectedCourseTitle}
      />
    </main>
  );
}