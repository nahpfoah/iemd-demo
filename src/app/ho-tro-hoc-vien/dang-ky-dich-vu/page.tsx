"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight, Home, Building2, Users, Check } from "lucide-react";

export default function DangKyNoiTruPage() {
  const [selectedRoom, setSelectedRoom] = useState<string>("");
  const formRef = useRef<HTMLFormElement>(null);

  const handleSelectRoom = (roomValue: string) => {
    setSelectedRoom(roomValue);
    
    // Cuộn xuống form trên Mobile
    if (window.innerWidth < 1024 && formRef.current) {
      formRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <main className="bg-white">
      
      {/* BREADCRUMB BAR (Chuẩn style phẳng) */}
      <div className="border-b border-gray-100 bg-[#F8FAFC] py-3 md:py-4">
        <div className="mx-auto max-w-[1440px] px-4 md:px-6 lg:px-8">
          <nav className="flex text-[14px] text-[#4B5563] md:text-[15px]">
            <ol className="scrollbar-hide flex items-center space-x-1.5 overflow-x-auto whitespace-nowrap md:space-x-2">
              <li>
                <Link href="/" className="flex items-center transition-colors hover:text-[#283890]">
                  <Home className="mb-0.5 mr-1.5 h-4 w-4" />
                  Trang chủ
                </Link>
              </li>
              <li><ChevronRight className="h-4 w-4 text-gray-400" /></li>
              <li>
                <Link href="/ho-tro-hoc-vien" className="transition-colors hover:text-[#283890]">
                  Hỗ trợ học viên
                </Link>
              </li>
              <li><ChevronRight className="h-4 w-4 text-gray-400" /></li>
              <li>
                <Link href="/ho-tro-hoc-vien/noi-tru" className="transition-colors hover:text-[#283890]">
                  Nội trú
                </Link>
              </li>
              <li><ChevronRight className="h-4 w-4 text-gray-400" /></li>
              <li className="font-semibold text-[#bf1e2e]">
                Đăng ký
              </li>
            </ol>
          </nav>
        </div>
      </div>

      <article className="mx-auto max-w-[1440px] px-4 py-10 md:px-6 lg:px-8 lg:py-16">
        
        {/* HEADER SECTION */}
        <div className="mb-10 lg:mb-14">
          <h1 className="text-[24px] font-bold uppercase tracking-tight text-[#283890] md:text-[28px] lg:text-[32px]">
            Đăng ký nội trú
          </h1>
          <div className="mt-3 h-[3px] w-16 bg-[#bf1e2e]"></div>
          <p className="mt-4 max-w-3xl text-[16px] leading-relaxed text-[#4B5563]">
            Đăng ký lưu trú tại Nhà khách và Ký túc xá của Trường Cán bộ Quản lý Giáo dục TP.HCM. Vui lòng chọn loại dịch vụ và điền thông tin bên dưới.
          </p>
        </div>

        {/* LAYOUT GRID: Trái (Thông tin) - Phải (Form) */}
        <div className="grid gap-10 lg:grid-cols-[1fr_420px] xl:grid-cols-[1fr_480px] xl:gap-16">
          
          {/* ========================================= */}
          {/* CỘT TRÁI: CHỌN PHÒNG & THÔNG TIN            */}
          {/* ========================================= */}
          <div>
            <h2 className="mb-6 text-[18px] font-bold uppercase text-[#283890] lg:text-[20px]">
              1. Chọn dịch vụ lưu trú
            </h2>
            
            {/* CÁC NÚT CHỌN (FLAT STYLE) */}
            <div className="grid gap-4 sm:grid-cols-2">
              
              {/* Thẻ Nhà Khách */}
              <button 
                type="button"
                onClick={() => handleSelectRoom("nhakhach")}
                className={`relative flex flex-col items-start border p-6 text-left transition-colors duration-200 ${
                  selectedRoom === "nhakhach" 
                    ? "border-[#bf1e2e] bg-[#fdf2f2]" 
                    : "border-gray-200 bg-white hover:bg-gray-50"
                }`}
              >
                {selectedRoom === "nhakhach" && (
                  <div className="absolute right-4 top-4 text-[#bf1e2e]">
                    <Check className="h-5 w-5" strokeWidth={3} />
                  </div>
                )}
                
                <Building2 className={`mb-4 h-8 w-8 ${selectedRoom === "nhakhach" ? "text-[#bf1e2e]" : "text-[#283890]"}`} strokeWidth={1.5} />
                <h3 className="text-[18px] font-bold uppercase text-[#283890]">Nhà khách</h3>
                <p className="mt-2 text-[18px] leading-relaxed text-[#4B5563]">
                  Tiêu chuẩn 2 sao.<br/>Phù hợp đi công tác ngắn ngày.
                </p>
                <div className="mt-5 w-full border-t border-gray-200 pt-4">
                  <p className="text-[20px] font-bold text-[#bf1e2e]">350k - 700k</p>
                  <p className="text-[13px] text-[#6B7280]">/ phòng / ngày đêm</p>
                </div>
              </button>

              {/* Thẻ Ký Túc Xá */}
              <button 
                type="button"
                onClick={() => handleSelectRoom("ktx")}
                className={`relative flex flex-col items-start border p-6 text-left transition-colors duration-200 ${
                  selectedRoom === "ktx" 
                    ? "border-[#bf1e2e] bg-[#fdf2f2]" 
                    : "border-gray-200 bg-white hover:bg-gray-50"
                }`}
              >
                {selectedRoom === "ktx" && (
                  <div className="absolute right-4 top-4 text-[#bf1e2e]">
                    <Check className="h-5 w-5" strokeWidth={3} />
                  </div>
                )}

                <Users className={`mb-4 h-8 w-8 ${selectedRoom === "ktx" ? "text-[#bf1e2e]" : "text-[#283890]"}`} strokeWidth={1.5} />
                <h3 className="text-[18px] font-bold uppercase text-[#283890]">Khu nội trú (KTX)</h3>
                <p className="mt-2 text-[18px] leading-relaxed text-[#4B5563]">
                  Phòng 4-6 giường.<br/>Tiết kiệm, dành cho học viên.
                </p>
                <div className="mt-5 w-full border-t border-gray-200 pt-4">
                  <p className="text-[20px] font-bold text-[#bf1e2e]">100k - 150k</p>
                  <p className="text-[13px] text-[#6B7280]">/ giường / ngày đêm</p>
                </div>
              </button>

            </div>

            {/* HÌNH ẢNH (CHỈ HIỆN KHI ĐÃ CHỌN PHÒNG) */}
            {selectedRoom && (
              <div className="mt-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h3 className="mb-4 text-[16px] font-bold uppercase text-[#283890]">
                  Hình ảnh tham khảo: {selectedRoom === "nhakhach" ? "Nhà khách" : "Khu nội trú (KTX)"}
                </h3>
                
                <div className="grid gap-4 sm:grid-cols-2">
                  {selectedRoom === "nhakhach" ? (
                    // ẢNH CỦA NHÀ KHÁCH
                    <>
                      <div className="relative aspect-[4/3] w-full bg-gray-100">
                        <Image 
                          src="/images/noi-tru-1.jpg" // Đổi lại đúng tên file ảnh nhà khách 1 của bạn
                          alt="Nhà khách"
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="relative aspect-[4/3] w-full bg-gray-100">
                        <Image 
                          src="/images/noi-tru-2.jpg" // Đổi lại đúng tên file ảnh nhà khách 2 của bạn
                          alt="Nhà khách"
                          fill
                          className="object-cover"
                        />
                      </div>
                    </>
                  ) : (
                    // ẢNH CỦA KTX
                    <>
                      <div className="relative aspect-[4/3] w-full bg-gray-100">
                        <Image 
                          src="/images/noi-tru-3.jpg" // Đổi lại đúng tên file ảnh KTX 1 của bạn
                          alt="Phòng nội trú KTX"
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="relative aspect-[4/3] w-full bg-gray-100">
                        <Image 
                          src="/images/noi-tru-4.jpg" // Đổi lại đúng tên file ảnh KTX 2 của bạn
                          alt="Phòng nội trú KTX"
                          fill
                          className="object-cover"
                        />
                      </div>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* ========================================= */}
          {/* CỘT PHẢI: FORM ĐIỀN THÔNG TIN (FLAT)        */}
          {/* ========================================= */}
          <aside>
            <div className="sticky top-24 border border-gray-200 bg-[#FAFAFA] p-6 lg:p-8">
              <h2 className="mb-6 text-[18px] font-bold uppercase text-[#283890] lg:text-[20px]">
                2. Điền thông tin
              </h2>
              
              <form ref={formRef} className="space-y-5">
                
                {/* TRƯỜNG LOẠI PHÒNG (Flat Alert Style) */}
                <div className={`border p-4 ${selectedRoom ? 'border-[#bf1e2e] bg-white' : 'border-[#eab308] bg-[#fefce8]'}`}>
                  <label className="mb-2 block text-[13px] font-bold uppercase text-[#4B5563]">
                    Loại phòng đã chọn <span className="text-[#bf1e2e]">*</span>
                  </label>
                  <select 
                    required
                    value={selectedRoom}
                    onChange={(e) => setSelectedRoom(e.target.value)}
                    className="w-full bg-transparent text-[15px] font-semibold text-[#283890] outline-none"
                  >
                    <option value="" disabled>-- Vui lòng chọn bên trái --</option>
                    <option value="nhakhach">Nhà khách (350k - 700k / phòng)</option>
                    <option value="ktx">Ký túc xá (100k - 150k / giường)</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-[14px] font-semibold text-[#4B5563]">Họ và tên <span className="text-[#bf1e2e]">*</span></label>
                  <input 
                    required
                    type="text" 
                    className="w-full rounded-none border border-gray-300 bg-white px-4 py-3 text-[15px] outline-none transition-colors focus:border-[#283890]" 
                    placeholder="Nhập họ và tên" 
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-[14px] font-semibold text-[#4B5563]">Số điện thoại <span className="text-[#bf1e2e]">*</span></label>
                  <input 
                    required
                    type="tel" 
                    className="w-full rounded-none border border-gray-300 bg-white px-4 py-3 text-[15px] outline-none transition-colors focus:border-[#283890]" 
                    placeholder="Nhập số điện thoại" 
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-[14px] font-semibold text-[#4B5563]">Đơn vị công tác / Lớp học</label>
                  <input 
                    type="text" 
                    className="w-full rounded-none border border-gray-300 bg-white px-4 py-3 text-[15px] outline-none transition-colors focus:border-[#283890]" 
                    placeholder="Tên cơ quan, trường học..." 
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="mb-1.5 block text-[14px] font-semibold text-[#4B5563]">Ngày đến</label>
                      <input 
                        type="date" 
                        className="w-full rounded-none border border-gray-300 bg-white px-4 py-3 text-[15px] text-[#4B5563] outline-none transition-colors focus:border-[#283890]" 
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-[14px] font-semibold text-[#4B5563]">Ngày đi</label>
                      <input 
                        type="date" 
                        className="w-full rounded-none border border-gray-300 bg-white px-4 py-3 text-[15px] text-[#4B5563] outline-none transition-colors focus:border-[#283890]" 
                      />
                    </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-[14px] font-semibold text-[#4B5563]">Ghi chú (Yêu cầu thêm)</label>
                  <textarea 
                    rows={3} 
                    className="w-full rounded-none border border-gray-300 bg-white px-4 py-3 text-[15px] outline-none transition-colors focus:border-[#283890]" 
                    placeholder="Ví dụ: Cần phòng 4 người, ở ghép..."
                  />
                </div>

                <div className="pt-2">
                  <button 
                    type="button" 
                    className="flex w-full items-center justify-center rounded-none bg-[#bf1e2e] px-8 py-3.5 text-[15px] font-bold text-white transition-colors hover:bg-[#9e1826]"
                  >
                    Gửi thông tin đăng ký
                  </button>
                </div>
                
              </form>
            </div>
          </aside>

        </div>
      </article>
    </main>
  );
}