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
    <section className="border-b border-[#E5E7EB] bg-[linear-gradient(180deg,#F7F8FD_0%,#EEF2FF_100%)]">
      <div className="mx-auto max-w-7xl px-4 py-5 md:px-6">
        <div className="text-sm text-[#6B7280]">
          {breadcrumbs.map((item, index) => (
            <span key={`${item.label}-${index}`}>
              {index > 0 && <span className="mx-2">›</span>}
              {item.href ? (
                <Link href={item.href} className="hover:text-[#1E3A8A]">
                  {item.label}
                </Link>
              ) : (
                <span className="font-semibold text-[#1E3A8A]">
                  {item.label}
                </span>
              )}
            </span>
          ))}
        </div>

        <div className="py-14 text-center md:py-16">
          <h1 className="text-[42px] font-extrabold tracking-[-0.02em] text-[#1E3A8A] md:text-[56px]">
            {title}
          </h1>

          <div className="mt-4 flex items-center justify-center gap-3">
            <div className="h-px w-14 bg-[#E5E7EB]" />
            <span className="text-[#F59E0B]">★</span>
            <div className="h-px w-14 bg-[#E5E7EB]" />
          </div>

          <p className="mx-auto mt-4 max-w-4xl text-[17px] leading-8 text-[#4B5563] md:text-[18px]">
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
      <span className="rounded-full border border-green-200 bg-green-50 px-3 py-1 text-sm font-medium text-green-700">
        Đang tuyển sinh
      </span>
    );
  }

  return (
    <span className="rounded-full border border-yellow-200 bg-yellow-50 px-3 py-1 text-sm font-medium text-yellow-700">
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
    <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/45 px-4">
      <div className="relative w-full max-w-140 rounded-3xl bg-white p-6 shadow-2xl md:p-7">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-2 text-[#6B7280] transition hover:bg-[#F3F4F6]"
          aria-label="Đóng"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="pr-10">
          <h3 className="text-[24px] font-extrabold text-[#1E3A8A]">
            Đăng ký khóa học
          </h3>

          <p className="mt-2 text-[15px] leading-7 text-[#6B7280]">
            Vui lòng điền thông tin để Nhà trường liên hệ tư vấn và hỗ trợ đăng
            ký.
          </p>
        </div>

        <div className="mt-5 rounded-xl bg-[#EEF2FF] px-4 py-3 text-[14px] text-[#1E3A8A]">
          <span className="font-semibold">Khóa học:</span>{" "}
          {selectedCourse || "Tư vấn chung"}
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#374151]">
              Họ và tên
            </label>
            <input
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Nhập họ và tên"
              className="w-full rounded-xl border border-[#E5E7EB] px-4 py-3 text-sm outline-none transition focus:border-[#1E3A8A]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#374151]">
              Số điện thoại
            </label>
            <input
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Nhập số điện thoại"
              className="w-full rounded-xl border border-[#E5E7EB] px-4 py-3 text-sm outline-none transition focus:border-[#1E3A8A]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#374151]">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Nhập email"
              className="w-full rounded-xl border border-[#E5E7EB] px-4 py-3 text-sm outline-none transition focus:border-[#1E3A8A]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#374151]">
              Ghi chú
            </label>
            <textarea
              rows={4}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Nội dung cần tư vấn thêm..."
              className="w-full rounded-xl border border-[#E5E7EB] px-4 py-3 text-sm outline-none transition focus:border-[#1E3A8A]"
            />
          </div>

          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[#D1D5DB] px-5 py-3 text-sm font-semibold text-[#374151] transition hover:bg-[#F9FAFB]"
            >
              Hủy
            </button>

            <button
              type="submit"
              className="rounded-xl bg-[#F59E0B] px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
            >
              Gửi đăng ký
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
    <div className="flex flex-col gap-4 rounded-[20px] border border-[#E5E7EB] bg-white p-5 shadow-sm md:flex-row">
      <div className="h-27.5 w-full shrink-0 rounded-xl bg-[#E5E7EB] md:w-37.5" />

      <div className="flex flex-1 flex-col justify-between gap-4 md:flex-row md:items-center">
        <div className="flex-1">
          <h3 className="text-[18px] font-bold leading-8 text-[#1E3A8A]">
            {course.title}
          </h3>

          <div className="mt-2">
            <StatusBadge status={course.status} />
          </div>

          <div className="mt-3 space-y-2 text-[14px] text-[#4B5563]">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <span>Khai giảng: {course.date}</span>
            </div>

            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span>Hình thức: {course.type}</span>
            </div>
          </div>
        </div>

        <div className="flex shrink-0 gap-3">
          <button className="rounded-lg border border-[#D1D5DB] px-4 py-2 text-sm font-medium text-[#374151] transition hover:bg-[#F9FAFB]">
            Chi tiết
          </button>

          <button
            onClick={() => onRegister(course)}
            className="flex items-center gap-2 rounded-lg bg-[#F59E0B] px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90"
          >
            Đăng ký
            <ChevronRight className="h-4 w-4" />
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
    <main className="bg-[#F8FAFC]">
      <PageHero
        title="ĐÀO TẠO"
        description="IEMH tổ chức các chương trình đào tạo và bồi dưỡng dành cho cán bộ quản lý giáo dục, giáo viên và viên chức ngành giáo dục với nhiều hình thức linh hoạt."
        breadcrumbs={[
          { label: "Trang chủ", href: "/" },
          { label: "Đào tạo" },
        ]}
      />

      {/* SEARCH */}
      <section className="py-6">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="rounded-xl border border-[#E5E7EB] bg-white p-3 shadow-sm">
            <div className="grid gap-3 lg:grid-cols-[1.4fr_1fr_1fr_1fr_auto]">
              <div className="flex items-center gap-2 rounded-lg border border-[#E5E7EB] px-3 py-2">
                <Search className="h-4 w-4 text-[#9CA3AF]" />
                <input
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  onKeyDown={handleSearchKeyDown}
                  placeholder="Nhập từ khóa tìm kiếm..."
                  className="w-full bg-transparent text-[14px] outline-none placeholder:text-[#9CA3AF]"
                />
              </div>

              <select
                value={group}
                onChange={(e) => setGroup(e.target.value)}
                className="rounded-lg border border-[#E5E7EB] px-3 py-2 text-sm text-[#374151] outline-none"
              >
                <option value="">Nhóm chương trình</option>
                <option value="Bồi dưỡng quản lý giáo dục">
                  Bồi dưỡng quản lý giáo dục
                </option>
                <option value="Nghiệp vụ sư phạm">Nghiệp vụ sư phạm</option>
                <option value="Chức danh nghề nghiệp">
                  Chức danh nghề nghiệp
                </option>
              </select>

              <select
                value={studyType}
                onChange={(e) => setStudyType(e.target.value)}
                className="rounded-lg border border-[#E5E7EB] px-3 py-2 text-sm text-[#374151] outline-none"
              >
                <option value="">Hình thức học</option>
                <option value="Tại trường">Tại trường</option>
                <option value="Trực tuyến">Trực tuyến</option>
              </select>

              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="rounded-lg border border-[#E5E7EB] px-3 py-2 text-sm text-[#374151] outline-none"
              >
                <option value="">Trạng thái</option>
                <option value="open">Đang tuyển sinh</option>
                <option value="coming">Sắp khai giảng</option>
              </select>

              <button
                onClick={handleSearch}
                className="rounded-lg bg-[#F59E0B] px-5 py-2 font-semibold text-white transition hover:opacity-90"
              >
                Tìm kiếm
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="pb-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 md:grid-cols-[1fr_320px] md:px-6">
          {/* LEFT */}
          <div className="space-y-5">
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => setActiveTab("all")}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  activeTab === "all"
                    ? "bg-[#1E3A8A] text-white"
                    : "border border-[#D1D5DB] bg-white text-[#374151]"
                }`}
              >
                Tất cả chương trình
              </button>

              <button
                onClick={() => setActiveTab("onsite")}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  activeTab === "onsite"
                    ? "bg-[#1E3A8A] text-white"
                    : "border border-[#D1D5DB] bg-white text-[#374151]"
                }`}
              >
                Đào tạo tại trường
              </button>

              <button
                onClick={() => setActiveTab("custom")}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  activeTab === "custom"
                    ? "bg-[#1E3A8A] text-white"
                    : "border border-[#D1D5DB] bg-white text-[#374151]"
                }`}
              >
                Đào tạo theo yêu cầu
              </button>

              <button
                onClick={() => setActiveTab("upcoming")}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  activeTab === "upcoming"
                    ? "bg-[#1E3A8A] text-white"
                    : "border border-[#D1D5DB] bg-white text-[#374151]"
                }`}
              >
                Khai giảng sắp tới
              </button>
            </div>

            {filteredCourses.length > 0 ? (
              filteredCourses.map((course, i) => (
                <CourseItem
                  key={i}
                  course={course}
                  onRegister={handleOpenRegister}
                />
              ))
            ) : (
              <div className="rounded-[20px] border border-[#E5E7EB] bg-white p-8 text-center text-[#6B7280] shadow-sm">
                Không tìm thấy khóa học phù hợp.
              </div>
            )}

            <div className="pt-6">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-[30px] font-extrabold text-[#1E3A8A]">
                  Thông báo tuyển sinh
                </h2>
                <Link
                  href="#"
                  className="text-sm font-semibold text-[#2563EB] hover:underline"
                >
                  Xem tất cả
                </Link>
              </div>

              <p className="mb-5 max-w-4xl text-[15px] leading-7 text-[#6B7280]">
                Thông tin bế giảng, thông báo tuyển sinh và các chương trình đào
                tạo mới được cập nhật thường xuyên.
              </p>

              <div className="rounded-[20px] border border-[#E5E7EB] bg-white p-5 shadow-sm">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-3 border-b border-[#F3F4F6] pb-3">
                      <p className="text-[14px] leading-6 text-[#374151]">
                        27/04/2026 Thông báo chiêu sinh, bồi dưỡng chức danh
                        nghề nghiệp GVTH Hạng II tại Long Thành, Đồng Nai
                      </p>
                      <span className="text-[#2563EB]">📄</span>
                    </div>

                    <div className="flex items-start justify-between gap-3 border-b border-[#F3F4F6] pb-3">
                      <p className="text-[14px] leading-6 text-[#374151]">
                        25/05/2026 Thông báo chiêu sinh, bồi dưỡng thường xuyên
                        mầm non, trường phổ thông
                      </p>
                      <span className="text-[#2563EB]">📄</span>
                    </div>

                    <div className="flex items-start justify-between gap-3">
                      <p className="text-[14px] leading-6 text-[#374151]">
                        17/04/2026 Thông báo khai giảng tạo bồi dưỡng cán bộ
                        quản lý giáo dục tại Châu Đức, An Giang
                      </p>
                      <span className="text-[#2563EB]">📄</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-3 border-b border-[#F3F4F6] pb-3">
                      <p className="text-[14px] leading-6 text-[#374151]">
                        27/05/2026 Thông báo chiêu sinh tạo bồi dưỡng chức danh
                        nghề nghiệp GVTH Hạng II
                      </p>
                      <span className="text-[#2563EB]">📄</span>
                    </div>

                    <div className="flex items-start justify-between gap-3 border-b border-[#F3F4F6] pb-3">
                      <p className="text-[14px] leading-6 text-[#374151]">
                        29/04/2026 Thông báo chiêu sinh tạo bồi dưỡng theo tiêu
                        chuẩn giáo viên mầm non, trung học phổ thông
                      </p>
                      <span className="text-[#2563EB]">📄</span>
                    </div>

                    <div className="flex items-start justify-between gap-3">
                      <p className="text-[14px] leading-6 text-[#374151]">
                        17/05/2026 Thông báo tổ chức giảng tạo bồi dưỡng cán bộ
                        cốt cán tại Châu Đức, An Giang
                      </p>
                      <span className="text-[#2563EB]">📄</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="h-fit rounded-[20px] border border-[#E5E7EB] bg-white p-6 shadow-sm">
            <h3 className="text-[18px] font-bold text-[#1E3A8A]">
              Đăng ký tư vấn
            </h3>

            <p className="mt-2 text-sm leading-6 text-[#6B7280]">
              Để lại thông tin để được tư vấn khóa học phù hợp.
            </p>

            <div className="mt-4 space-y-3">
              <input
                placeholder="Họ tên"
                className="w-full rounded-lg border border-[#E5E7EB] px-3 py-2 outline-none"
              />
              <input
                placeholder="Số điện thoại"
                className="w-full rounded-lg border border-[#E5E7EB] px-3 py-2 outline-none"
              />
              <textarea
                placeholder="Nội dung cần tư vấn"
                rows={4}
                className="w-full rounded-lg border border-[#E5E7EB] px-3 py-2 outline-none"
              />
            </div>

            <button className="mt-4 w-full rounded-lg bg-[#F59E0B] py-3 font-semibold text-white transition hover:opacity-90">
              ĐĂNG KÝ NGAY
            </button>

            <div className="mt-6 border-t border-[#F3F4F6] pt-4 text-center text-[#1E3A8A]">
              <Phone className="mx-auto mb-2 h-5 w-5" />
              <p className="text-[13px] text-[#6B7280]">Hỗ trợ tư vấn</p>
              <p className="mt-1 text-[22px] font-bold">0829 84 88 89</p>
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