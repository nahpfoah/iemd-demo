"use client";

import Link from "next/link";
import Image from "next/image";
import { useMemo, useState, useEffect } from "react";
import { 
  ChevronRight, Home, X, Users, User, Clock, 
  Award, Target, BookOpen, CheckCircle2, Phone, 
  Search, QrCode, ArrowLeft, Loader2
} from "lucide-react";

// Cấu trúc dữ liệu
type CourseClass = {
  id: string;
  name: string;
  startDate: string;
  schedule: string;
  slots: string;
};

type Course = {
  id: number;
  title: string;
  desc: string;
  targetAudience: string[];
  objectives: string[];
  content: string[];
  duration: string;
  price: string;
  note: string;
  type: "ONLINE" | "OFFLINE";
  status: "open" | "coming";
  category: string;
  image: string;
  classes?: CourseClass[];
};

// Hàm tính tiền 
const calculateTotal = (priceStr: string, count: number) => {
  if (!priceStr || priceStr.toLowerCase().includes("liên hệ") || priceStr.toLowerCase().includes("tùy chọn")) {
    return priceStr;
  }
  const num = parseInt(priceStr.replace(/\D/g, ""));
  if (isNaN(num)) return priceStr;
  return (num * count).toLocaleString("vi-VN") + " đ";
};

// ==========================================
// COMPONENT: MODAL CHI TIẾT KHÓA HỌC
// ==========================================
function CourseDetailModal({ open, onClose, course }: { open: boolean; onClose: () => void; course: Course | null; }) {
  const [regType, setRegType] = useState<"personal" | "group" | "">("");
  const [step, setStep] = useState<"selection" | "form" | "payment">("selection");

  const [personalForm, setPersonalForm] = useState({ name: "", phone: "", email: "", unit: "" });
  const [groupMembers, setGroupMembers] = useState([{ id: Date.now(), name: "", phone: "", email: "", isLeader: true }]);

  if (!open || !course) return null;

  const handleCloseModal = () => {
    onClose();
    setTimeout(() => {
      setRegType(""); setStep("selection");
      setPersonalForm({ name: "", phone: "", email: "", unit: "" });
      setGroupMembers([{ id: Date.now(), name: "", phone: "", email: "", isLeader: true }]);
    }, 300);
  };

const [isSubmitting, setIsSubmitting] = useState(false); // Trạng thái đang gửi

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // 1. Gom dữ liệu học viên (Cá nhân hoặc Nhóm)
      const studentsToSubmit = regType === "personal" 
        ? [personalForm] 
        : groupMembers;

      // 2. Gọi API để lưu vào Database
      const res = await fetch("/api/registrations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          courseId: course?.id,
          regType: regType,
          students: studentsToSubmit
        }),
      });

      const data = await res.json();

      if (data.success) {
        // Nếu lưu thành công thì mới chuyển sang bước Quét mã QR
        setStep("payment");
      } else {
        alert("Có lỗi xảy ra: " + data.error);
      }
    } catch (error) {
      alert("Không thể kết nối đến máy chủ. Vui lòng thử lại!");
    } finally {
      setIsSubmitting(false);
    }
  };

  const addMember = () => setGroupMembers([...groupMembers, { id: Date.now(), name: "", phone: "", email: "", isLeader: false }]);
  const removeMember = (id: number) => setGroupMembers(groupMembers.filter((m) => m.id !== id));
  const updateMember = (id: number, field: "name"|"phone"|"email", value: string) => setGroupMembers(groupMembers.map(m => m.id === id ? { ...m, [field]: value } : m));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 py-6 backdrop-blur-sm overflow-y-auto" onClick={handleCloseModal}>
      <div className="relative w-full max-w-6xl h-full max-h-[95vh] overflow-y-auto rounded-3xl bg-[#f4f5f7] shadow-2xl scrollbar-hide" onClick={(e) => e.stopPropagation()}>
        <button onClick={handleCloseModal} className="fixed top-6 right-6 lg:absolute lg:top-4 lg:right-4 z-50 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#4B5563] shadow-md transition hover:bg-[#bf1e2e] hover:text-white">
          <X className="h-6 w-6" />
        </button>

        <div className="p-4 md:p-6 lg:p-8 space-y-6">
          {/* HEADER CARD */}
          <div className="bg-white rounded-3xl p-6 lg:p-10 shadow-sm flex flex-col-reverse lg:flex-row gap-10 justify-between items-center">
            <div className="flex-1 w-full">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className={`px-3 py-1 rounded-full text-[12px] font-bold ${course.type === "ONLINE" ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700"}`}>
                  {course.type === "ONLINE" ? "TRỰC TUYẾN" : "TẬP TRUNG"}
                </span>
                <span className="px-3 py-1 rounded-full bg-gray-100 text-[#4B5563] text-[12px] font-bold">
                  {course.category}
                </span>
              </div>
              <h1 className="text-[24px] lg:text-[32px] font-black uppercase text-[#1F2937] leading-[1.3] mb-4">{course.title}</h1>
              <div className="flex flex-wrap gap-x-10 gap-y-4 text-[15px] font-medium text-[#4B5563]">
                <div className="flex items-center gap-2"><Clock className="h-5 w-5 text-[#bf1e2e]" />Thời gian học: <span className="font-bold text-[#283890]">{course.duration}</span></div>
                <div className="flex items-center gap-2"><Award className="h-5 w-5 text-[#bf1e2e]" />Ghi chú: <span className="font-bold text-[#283890]">{course.note}</span></div>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-[1fr_400px] gap-6 items-start">
            {/* THÔNG TIN CHI TIẾT */}
            <div className="space-y-6">
              <div className="bg-white rounded-3xl p-6 lg:p-8 shadow-sm">
                <h2 className="text-[18px] font-bold uppercase text-[#283890] mb-4">ĐỐI TƯỢNG HỌC</h2>
                <div className="space-y-2">
                  {course.targetAudience?.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#bf1e2e]" />
                      <p className="text-[15px] leading-relaxed text-[#4B5563] text-justify">{item.replace(/^- /, '')}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-white rounded-3xl p-6 lg:p-8 shadow-sm">
                <h2 className="text-[18px] font-bold uppercase text-[#283890] mb-4">MỤC TIÊU</h2>
                <div className="space-y-2">
                  {course.objectives?.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#bf1e2e]" />
                      <p className="text-[15px] leading-relaxed text-[#4B5563] text-justify">{item.replace(/^- /, '')}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-white rounded-3xl p-6 lg:p-8 shadow-sm">
                <h2 className="text-[18px] font-bold uppercase text-[#283890] mb-4">NỘI DUNG CHƯƠNG TRÌNH</h2>
                <div className="space-y-2">
                  {course.content?.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#bf1e2e]" />
                      <p className="text-[15px] leading-relaxed text-[#4B5563] text-justify">{item.replace(/^- /, '')}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* FORM ĐĂNG KÝ (STICKY) */}
            <div className="bg-white rounded-3xl p-6 lg:p-8 shadow-sm sticky top-6 min-h-[500px] flex flex-col">
              {step === "selection" && (
                <div className="flex-1 flex flex-col">
                  <div className="text-center mb-8 border-b border-gray-100 pb-8">
                    <span className="text-[36px] xl:text-[40px] font-black text-[#283890]">{course.price}</span>
                  </div>
                  <h3 className="font-bold text-[#1F2937] mb-4">Hình thức đăng ký</h3>
                  <div className="space-y-4 mb-8 flex-1">
                    <label className={`flex items-center gap-4 border-2 rounded-2xl p-4 cursor-pointer transition-all ${regType === "personal" ? "border-[#283890] bg-[#F8FAFC]" : "border-gray-200 hover:border-[#283890]/50"}`}>
                      <input type="radio" name="reg_type" value="personal" checked={regType === "personal"} onChange={() => setRegType("personal")} className="h-5 w-5 accent-[#283890]" />
                      <div className="flex-1"><h4 className="text-[15px] font-bold text-[#1F2937]">Đăng ký cá nhân</h4></div>
                      <User className={`h-6 w-6 ${regType === "personal" ? "text-[#283890]" : "text-gray-400"}`} />
                    </label>
                    <label className={`flex items-center gap-4 border-2 rounded-2xl p-4 cursor-pointer transition-all ${regType === "group" ? "border-[#283890] bg-[#F8FAFC]" : "border-gray-200 hover:border-[#283890]/50"}`}>
                      <input type="radio" name="reg_type" value="group" checked={regType === "group"} onChange={() => setRegType("group")} className="h-5 w-5 accent-[#283890]" />
                      <div className="flex-1"><h4 className="text-[15px] font-bold text-[#1F2937]">Đăng ký theo nhóm</h4></div>
                      <Users className={`h-6 w-6 ${regType === "group" ? "text-[#283890]" : "text-gray-400"}`} />
                    </label>
                  </div>
                  <div className="space-y-4 mt-auto">
                    <button disabled={!regType} onClick={() => setStep("form")} className="w-full flex items-center justify-center gap-2 bg-[#bf1e2e] text-white py-4 rounded-xl font-bold text-[15px] uppercase tracking-wider transition hover:bg-[#9e1826] disabled:opacity-50 disabled:cursor-not-allowed shadow-md">
                      Tiếp tục đăng ký
                    </button>
                    <div className="mt-6 rounded-2xl border border-gray-200 bg-[#F8FAFC] p-4 text-center">
                      <p className="text-[13px] font-bold uppercase text-[#4B5563]">Hotline Tư vấn</p>
                      <p className="mt-1 text-[16px] font-black text-[#bf1e2e]">0829 84 88 89 - 0764 14 79 79</p>
                    </div>
                  </div>
                </div>
              )}
              {step === "form" && (
                <div className="flex-1 flex flex-col">
                  <button onClick={() => setStep("selection")} className="flex items-center gap-2 text-[#4B5563] hover:text-[#bf1e2e] text-[14px] font-bold mb-6 w-fit transition-colors">
                    <ArrowLeft className="h-4 w-4" /> Quay lại
                  </button>
                  <h3 className="font-bold text-[22px] text-[#283890] mb-6">{regType === "personal" ? "Đăng ký cá nhân" : "Đăng ký nhóm"}</h3>
                  <form onSubmit={handleFormSubmit} className="flex-1 flex flex-col">
                    {/* Bỏ qua chi tiết form cho ngắn gọn */}
                    <div className="space-y-4 mb-6">
                        <input required value={personalForm.name} onChange={(e) => setPersonalForm({...personalForm, name: e.target.value})} placeholder="Họ và tên *" className="w-full rounded-xl border border-gray-300 px-4 py-3.5 text-[14px] outline-none focus:border-[#283890]" />
                        <input required value={personalForm.phone} onChange={(e) => setPersonalForm({...personalForm, phone: e.target.value})} placeholder="Số điện thoại *" className="w-full rounded-xl border border-gray-300 px-4 py-3.5 text-[14px] outline-none focus:border-[#283890]" />
                    </div>
                    <button 
  type="submit" 
  disabled={isSubmitting}
  className="w-full mt-6 rounded-xl bg-[#283890] py-4 text-[15px] font-bold uppercase text-white hover:bg-[#1e2a6d] shadow-md transition-all disabled:opacity-50"
>
  {isSubmitting ? "Đang xử lý..." : "Xác nhận & Thanh toán"}
</button>
                  </form>
                </div>
              )}
              {step === "payment" && (
                <div className="flex-1 flex flex-col items-center text-center">
                  <h3 className="font-bold text-[22px] text-[#283890] mb-2">Thanh toán</h3>
                  <p className="text-[14px] text-[#6B7280] mb-6">Quét mã QR dưới đây để hoàn tất ghi danh</p>
                  <div className="bg-white border-2 border-dashed border-[#283890] p-6 rounded-3xl shadow-sm mb-6 inline-block">
                    <QrCode className="h-32 w-32 text-[#283890]" strokeWidth={1} />
                  </div>
                  <div className="space-y-1 mb-8 w-full bg-[#F8FAFC] rounded-xl p-4 border border-gray-100">
                    <p className="text-[14px] text-[#4B5563]">Học phí cần thanh toán</p>
                    <p className="text-[24px] font-black text-[#bf1e2e]">{course.price}</p>
                    <p className="text-[13px] font-bold text-[#283890] mt-2">Ngân hàng Vietcombank - IEMH</p>
                  </div>
                  <button onClick={() => { alert("Đăng ký thành công!"); handleCloseModal(); }} className="w-full mt-auto rounded-xl bg-[#10B981] py-4 text-[15px] font-bold uppercase text-white hover:bg-[#059669] shadow-md transition-all flex justify-center items-center gap-2">
                    <CheckCircle2 className="h-5 w-5" /> Tôi đã thanh toán xong
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// COMPONENT CHÍNH: TRANG CHIÊU SINH
// ==========================================
export default function ChieuSinhPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  const [keyword, setKeyword] = useState("");
  const [searchKeyword, setSearchKeyword] = useState("");
  const [category, setCategory] = useState("");
  const [activeTab, setActiveTab] = useState("all");

  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  // GỌI API LẤY DỮ LIỆU TỪ DATABASE
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await fetch("/api/courses");
        const data = await res.json();
        setCourses(data);
        setLoading(false);
      } catch (error) {
        console.error("Lỗi khi tải dữ liệu:", error);
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  const handleSearch = () => {
    setSearchKeyword(keyword.trim());
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleSearch();
  };

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const matchKeyword = searchKeyword ? course.title.toLowerCase().includes(searchKeyword.toLowerCase()) : true;
      const matchCategory = category ? course.category === category : true;
      const matchTab = 
        activeTab === "all" ? true 
        : activeTab === "onsite" ? course.type === "OFFLINE" 
        : activeTab === "online" ? course.type === "ONLINE" 
        : true;

      return matchKeyword && matchCategory && matchTab;
    });
  }, [courses, searchKeyword, category, activeTab]);

  return (
    <main className="bg-[#f8f9fa] min-h-screen pb-16">
      <div className="bg-white border-b border-gray-100 py-3 md:py-4">
        <div className="mx-auto max-w-[1440px] px-4 md:px-6 lg:px-8">
          <nav className="flex text-[14px] md:text-[15px] text-[#4B5563]">
            <ol className="flex items-center space-x-1.5 md:space-x-2 overflow-x-auto whitespace-nowrap scrollbar-hide">
              <li>
                <Link href="/" className="flex items-center hover:text-[#283890] transition-colors">
                  <Home className="mb-0.5 mr-1.5 h-4 w-4" /> Trang chủ
                </Link>
              </li>
              <li><ChevronRight className="h-4 w-4 text-gray-400" /></li>
              <li className="font-semibold text-[#bf1e2e]">Khám phá khóa học</li>
            </ol>
          </nav>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-4 md:px-6 lg:px-8 py-8 lg:py-12">
        <div className="mb-10">
          <h1 className="text-[28px] md:text-[32px] font-black uppercase text-[#283890] tracking-tight">KHÁM PHÁ KHÓA HỌC</h1>
          <div className="mt-3 h-[3px] w-16 bg-[#bf1e2e]"></div>
          <p className="mt-4 text-[15px] text-[#6B7280]">Danh sách các chương trình đào tạo, bồi dưỡng nghiệp vụ của Nhà trường</p>
        </div>

        <div className="mb-8 rounded-3xl border border-gray-200 bg-white p-4 sm:p-6 shadow-sm">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="flex-1 flex w-full items-center gap-3 rounded-xl border border-gray-200 bg-[#F8FAFC] px-4 py-3.5 transition-colors focus-within:border-[#283890]">
              <Search className="h-5 w-5 text-[#9CA3AF]" />
              <input value={keyword} onChange={(e) => setKeyword(e.target.value)} onKeyDown={handleSearchKeyDown} placeholder="Nhập tên khóa học bạn quan tâm..." className="w-full bg-transparent text-[15px] outline-none" />
            </div>
            <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full sm:w-[320px] rounded-xl border border-gray-200 bg-[#F8FAFC] px-4 py-3.5 text-[15px] font-medium text-[#4B5563] outline-none focus:border-[#283890] appearance-none">
              <option value="">Tất cả Nhóm chương trình</option>
              <option value="Chương trình do Bộ GD&ĐT ban hành">Chương trình do Bộ GD&ĐT ban hành</option>
              <option value="Chương trình do Trường CBQLGD TP.HCM ban hành">Chương trình do Trường CBQLGD TP.HCM ban hành</option>
            </select>
          </div>
        </div>

        <div className="mb-6 border-b border-gray-200 pb-3 text-[15px] font-bold text-[#4B5563]">
          Hiển thị <span className="text-[#283890]">{filteredCourses.length}</span> chương trình
        </div>

        {/* HIỂN THỊ LOADING KHI ĐANG KÉO DỮ LIỆU */}
        {loading ? (
          <div className="py-20 flex flex-col items-center justify-center">
            <Loader2 className="h-10 w-10 text-[#bf1e2e] animate-spin mb-4" />
            <p className="text-[#4B5563] font-medium">Đang tải danh sách khóa học...</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredCourses.length > 0 ? (
              filteredCourses.map((course) => (
                <div key={course.id} className="group flex flex-col bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden hover:shadow-md hover:border-[#bf1e2e] transition-all duration-300 hover:-translate-y-1">
                  <div className="relative aspect-[4/3] w-full bg-gray-50 overflow-hidden border-b border-gray-100">
                    <Image src={course.image} alt={course.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                      <span className="flex items-center gap-1 bg-[#bf1e2e]/95 backdrop-blur text-white px-2.5 py-1 rounded-md text-[12px] font-bold shadow-sm">
                        <Award className="h-3 w-3" /> {course.note}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col flex-1 p-5">
                    <h3 className="text-[16px] font-bold leading-snug text-[#283890] group-hover:text-[#bf1e2e] transition-colors line-clamp-3 mb-3" title={course.title}>
                      {course.title}
                    </h3>
                    <div className="flex items-start gap-2 mb-4">
                      <Clock className="h-4 w-4 shrink-0 text-[#9CA3AF] mt-0.5" />
                      <p className="text-[13px] text-[#4B5563] line-clamp-1">{course.duration}</p>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-100">
                      <span className="text-[18px] font-black text-[#bf1e2e]">{course.price}</span>
                      <button onClick={() => setSelectedCourse(course)} className="bg-[#FFF4CC] text-[#283890] px-4 py-2 rounded-xl text-[13px] font-bold transition-colors hover:bg-[#283890] hover:text-white">
                        Xem chi tiết
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full rounded-2xl border border-dashed border-gray-300 bg-white p-16 text-center">
                <p className="text-[16px] font-bold text-[#6B7280]">Không tìm thấy khóa học nào.</p>
                <button onClick={() => { setKeyword(""); setSearchKeyword(""); setCategory(""); }} className="mt-4 text-[15px] font-bold text-[#bf1e2e] hover:underline">
                  Xóa tìm kiếm
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      <CourseDetailModal open={!!selectedCourse} onClose={() => setSelectedCourse(null)} course={selectedCourse} />
    </main>
  );
}