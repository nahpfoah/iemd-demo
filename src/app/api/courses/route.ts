import { NextResponse } from "next/server";
import prisma from "../../../lib/prisma"; 

export async function GET() {
  try {
    // Gọi Prisma lấy toàn bộ khóa học từ Database
    const courses = await prisma.course.findMany({
      orderBy: { id: 'asc' } // Sắp xếp theo ID
    });
    
    return NextResponse.json(courses);
  } catch (error) {
    console.error("Lỗi lấy dữ liệu:", error);
    return NextResponse.json({ error: "Đã xảy ra lỗi khi lấy dữ liệu" }, { status: 500 });
  }
}