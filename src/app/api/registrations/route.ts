import { NextResponse } from "next/server";
import prisma from "../../../lib/prisma";

export async function POST(req: Request) {
  try {
    // 1. Lấy dữ liệu do Front-end (Form đăng ký) gửi lên
    const body = await req.json();
    const { courseId, regType, students } = body;

    if (!courseId || !students || students.length === 0) {
      return NextResponse.json({ error: "Thiếu thông tin đăng ký" }, { status: 400 });
    }

    // TẠO MÃ ĐƠN HÀNG (Ví dụ: ORD-1696582312)
    const orderId = "ORD-" + Date.now();

    // 2. Chuyển đổi dữ liệu cho khớp với bảng Registration trong Database
    const dataToInsert = students.map((student: any) => ({
      fullName: student.name,
      phone: student.phone,
      email: student.email || "",
      unit: student.unit || "",
      regType: regType, // "personal" (Cá nhân) hoặc "group" (Nhóm)
      courseId: courseId,
      status: "CHỜ THANH TOÁN",
      orderId: orderId
    }));

    // 3. Lưu toàn bộ học viên vào Database cùng lúc
    await prisma.registration.createMany({
      data: dataToInsert,
    });

    return NextResponse.json({ success: true, message: "Đăng ký thành công!" });
  } catch (error) {
    console.error("Lỗi khi lưu đơn đăng ký:", error);
    return NextResponse.json({ error: "Lỗi hệ thống khi lưu dữ liệu" }, { status: 500 });
  }
}

// Thêm hàm này xuống dưới hàm POST trong route.ts
export async function PUT(req: Request) {
  try {
    const body = await req.json();
    const { orderId } = body;

    if (!orderId) {
      return NextResponse.json({ success: false, error: "Thiếu mã đơn hàng" }, { status: 400 });
    }

    // Cập nhật tất cả học viên có chung orderId thành Đã thanh toán
    await prisma.registration.updateMany({
      where: { orderId: orderId },
      data: { status: "ĐÃ BÁO THANH TOÁN" } // Trạng thái này để admin kiểm tra lại
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("LỖI CẬP NHẬT STATUS:", error);
    return NextResponse.json({ success: false, error: "Lỗi hệ thống" }, { status: 500 });
  }
}