"use client";

import Link from "next/link";
import Image from "next/image";
import { useMemo, useState } from "react";
import { 
  ChevronRight, 
  Home, 
  X, 
  Users,
  User, 
  Clock, 
  Award, 
  Phone,
  Search,
  QrCode,
  ArrowLeft,
  Plus,
  Trash2
} from "lucide-react";

// ==========================================
// CẤU TRÚC DỮ LIỆU
// ==========================================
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
  category: string;
  image: string;
};

// ==========================================
// DATA 51 KHÓA HỌC
// ==========================================
const courses: Course[] = [
  // --- NHÓM 1: DO BỘ GIÁO DỤC VÀ ĐÀO TẠO BAN HÀNH ---
  {
    id: 1, title: "Chương trình đào tạo Nghiệp vụ tư vấn du học", desc: "Trang bị kiến thức pháp lý và kỹ năng nghiệp vụ tư vấn du học chuyên nghiệp.", targetAudience: ["Cá nhân trực tiếp thực hiện các hoạt động tư vấn du học.", "Tổ chức và cá nhân liên quan đến hoạt động đào tạo tư vấn du học."], objectives: ["Trang bị kiến thức pháp luật giáo dục, kỹ năng nghiệp vụ cần thiết về hoạt động tư vấn du học."], content: ["Tổng quan chính sách pháp luật về giáo dục.", "Hệ thống giáo dục VN và thế giới.", "Nghiệp vụ tư vấn du học.", "Thị trường du học và thực hành."], duration: "26 ngày", price: "3.500.000 đ", note: "Cấp Chứng chỉ", type: "OFFLINE", category: "Chương trình do Bộ GD&ĐT ban hành", image: "/images/tin tuc 7/anh_6.jpg",
  },
  {
    id: 2, title: "Bồi dưỡng nghiệp vụ sư phạm cho cử nhân chuyên ngành phù hợp trở thành giáo viên tiểu học", desc: "Trang bị năng lực nghiệp vụ sư phạm tiểu học gắn với môn học cụ thể.", targetAudience: ["Người có bằng cử nhân chuyên ngành phù hợp có nguyện vọng làm GV Tiểu học."], objectives: ["Hình thành, phát triển năng lực nghiệp vụ sư phạm tiểu học cần thiết."], content: ["Khối kiến thức chung.", "Khối kiến thức chuyên ngành.", "Phần tự chọn."], duration: "33 tín chỉ", price: "Liên hệ", note: "Cấp Chứng chỉ", type: "OFFLINE", category: "Chương trình do Bộ GD&ĐT ban hành", image: "/images/tin tuc 7/anh_6.jpg",
  },
  {
    id: 3, title: "Bồi dưỡng nghiệp vụ sư phạm cho cử nhân chuyên ngành phù hợp trở thành giáo viên THCS, THPT", desc: "Bồi dưỡng phẩm chất, năng lực đáp ứng chuẩn nghề nghiệp giáo viên trung học.", targetAudience: ["Người có bằng cử nhân chuyên ngành phù hợp có nguyện vọng làm GV THCS/THPT."], objectives: ["Đáp ứng yêu cầu của chuẩn nghề nghiệp giáo viên cơ sở giáo dục phổ thông."], content: ["Khối học phần chung.", "Khối học phần nhánh THCS / THPT."], duration: "34 tín chỉ", price: "Liên hệ", note: "Cấp Chứng chỉ", type: "OFFLINE", category: "Chương trình do Bộ GD&ĐT ban hành", image: "/images/tin tuc 7/anh_6.jpg",
  },
  {
    id: 4, title: "Bồi dưỡng chức danh nghề nghiệp cho nhân viên thiết bị, thí nghiệm", desc: "Đào tạo nghiệp vụ, kỹ năng cho nhân viên phòng thực hành, thí nghiệm.", targetAudience: ["Viên chức thiết bị, thí nghiệm làm việc trong cơ sở giáo dục phổ thông."], objectives: ["Đấp ứng yêu cầu vị trí việc làm viên chức thiết bị, thí nghiệm."], content: ["Kiến thức chung.", "Kiến thức, kỹ năng nghề nghiệp.", "Thực tế và thu hoạch."], duration: "7 ngày", price: "2.900.000 đ", note: "Cấp Chứng chỉ", type: "ONLINE", category: "Chương trình do Bộ GD&ĐT ban hành", image: "/images/tin tuc 7/anh_6.jpg",
  },
  {
    id: 5, title: "Bồi dưỡng chức danh nghề nghiệp viên chức giáo vụ", desc: "Trang bị nghiệp vụ cho viên chức giáo vụ trường học.", targetAudience: ["Viên chức giáo vụ trường PT dân tộc nội trú, THPT chuyên, dự bị ĐH."], objectives: ["Đấp ứng yêu cầu vị trí việc làm viên chức giáo vụ."], content: ["Kiến thức chung.", "Kiến thức và kỹ năng nghề nghiệp giáo vụ.", "Thực tế và thu hoạch."], duration: "7 ngày", price: "2.900.000 đ", note: "Cấp Chứng chỉ", type: "ONLINE", category: "Chương trình do Bộ GD&ĐT ban hành", image: "/images/tin tuc 7/anh_6.jpg",
  },
  {
    id: 6, title: "Bồi dưỡng cán bộ về nghiệp vụ quản lý giáo dục hòa nhập đối với người khuyết tật", desc: "Cung cấp kiến thức, kỹ năng quản lý giáo dục hòa nhập cho cán bộ.", targetAudience: ["CBQL cấp sở, trường mầm non, phổ thông, GDTX, TT hỗ trợ phát triển."], objectives: ["Giúp người học có kiến thức, kỹ năng cơ bản về quản lý giáo dục hòa nhập."], content: ["Giáo dục hòa nhập người khuyết tật.", "Hệ thống hỗ trợ và quản lý GD hòa nhập các cấp."], duration: "3 tuần", price: "3.500.000 đ", note: "Cấp Chứng chỉ", type: "ONLINE", category: "Chương trình do Bộ GD&ĐT ban hành", image: "/images/tin tuc 7/anh_6.jpg",
  },
  {
    id: 7, title: "Bồi dưỡng giáo viên về nghiệp vụ giáo dục hòa nhập đối với người khuyết tật", desc: "Cung cấp phương pháp, nghiệp vụ dạy học hòa nhập cho giáo viên.", targetAudience: ["Giáo viên dạy học hòa nhập trong các cơ sở giáo dục."], objectives: ["Có kiến thức, kỹ năng để thực hiện có hiệu quả hoạt động giáo dục hòa nhập."], content: ["Xây dựng kế hoạch giáo dục cá nhân.", "Phát triển chương trình và đánh giá chuyên biệt."], duration: "3 tuần", price: "3.500.000 đ", note: "Cấp Chứng chỉ", type: "ONLINE", category: "Chương trình do Bộ GD&ĐT ban hành", image: "/images/tin tuc 7/anh_6.jpg",
  },
  {
    id: 8, title: "Bồi dưỡng thường xuyên cán bộ quản lý cơ sở giáo dục mầm non", desc: "Bồi dưỡng kiến thức, kỹ năng quản trị, lãnh đạo theo chuẩn hiệu trưởng.", targetAudience: ["Hiệu trưởng, phó hiệu trưởng mầm non."], objectives: ["Nâng cao năng lực lãnh đạo, quản trị nhà trường."], content: ["Cập nhật kiến thức nhiệm vụ năm học.", "Nhiệm vụ phát triển GDMN địa phương."], duration: "120 tiết", price: "Liên hệ", note: "Cấp Chứng chỉ", type: "OFFLINE", category: "Chương trình do Bộ GD&ĐT ban hành", image: "/images/tin tuc 7/anh_6.jpg",
  },
  {
    id: 9, title: "Bồi dưỡng thường xuyên giáo viên mầm non", desc: "Cập nhật chuyên môn nghiệp vụ định kỳ hàng năm cho giáo viên mầm non.", targetAudience: ["Giáo viên đang giảng dạy tại cơ sở mầm non."], objectives: ["Nâng cao năng lực chuyên môn, nghiệp vụ đáp ứng chuẩn nghề nghiệp."], content: ["Kiến thức nhiệm vụ năm học.", "Phát triển năng lực vị trí việc làm."], duration: "120 tiết", price: "Liên hệ", note: "Cấp Chứng chỉ", type: "OFFLINE", category: "Chương trình do Bộ GD&ĐT ban hành", image: "/images/tin tuc 7/anh_6.jpg",
  },
  {
    id: 10, title: "Bồi dưỡng thường xuyên giáo viên cơ sở giáo dục phổ thông", desc: "Nâng cao năng lực chuyên môn cho giáo viên phổ thông.", targetAudience: ["Giáo viên giảng dạy trường tiểu học, THCS, THPT."], objectives: ["Bồi dưỡng kiến thức đáp ứng yêu cầu chuẩn nghề nghiệp."], content: ["Cập nhật kiến thức chuyên ngành.", "Nhiệm vụ phát triển giáo dục địa phương."], duration: "120 tiết", price: "Liên hệ", note: "Cấp Chứng chỉ", type: "OFFLINE", category: "Chương trình do Bộ GD&ĐT ban hành", image: "/images/tin tuc 7/anh_6.jpg",
  },
  {
    id: 11, title: "Bồi dưỡng thường xuyên cán bộ quản lý cơ sở giáo dục phổ thông", desc: "Phát triển năng lực quản trị nhà trường định kỳ cho CBQL phổ thông.", targetAudience: ["Hiệu trưởng, phó hiệu trưởng trường phổ thông các cấp."], objectives: ["Nâng cao năng lực lãnh đạo đáp ứng yêu cầu đổi mới."], content: ["Phát triển năng lực quản trị nhà trường.", "Chuyên ngành phát triển GDPT."], duration: "120 tiết", price: "Liên hệ", note: "Cấp Chứng chỉ", type: "OFFLINE", category: "Chương trình do Bộ GD&ĐT ban hành", image: "/images/tin tuc 7/anh_6.jpg",
  },
  {
    id: 12, title: "Bồi dưỡng chức danh nghề nghiệp viên chức tư vấn học sinh", desc: "Trang bị nghiệp vụ cho cán bộ làm công tác tư vấn học đường.", targetAudience: ["Viên chức tư vấn học sinh trong các trường phổ thông."], objectives: ["Có kiến thức, kĩ năng cơ bản về hoạt động tư vấn học đường."], content: ["Kiến thức chung.", "Nghiệp vụ tư vấn học sinh.", "Thực tế."], duration: "8 ngày", price: "3.000.000 đ", note: "Cấp Chứng chỉ", type: "ONLINE", category: "Chương trình do Bộ GD&ĐT ban hành", image: "/images/tin tuc 7/anh_6.jpg",
  },
  {
    id: 13, title: "Nghiệp vụ pháp chế cho người làm công tác pháp chế của Sở GDĐT", desc: "Nâng cao năng lực pháp luật trong quản lý và thực thi tại ngành GD.", targetAudience: ["Cán bộ làm công tác pháp chế tại Sở/Phòng GD&ĐT."], objectives: ["Nâng cao năng lực chuyên môn về pháp chế giáo dục."], content: ["Pháp luật giáo dục.", "Nghiệp vụ công tác pháp chế.", "Thực tế quản lý."], duration: "7 ngày", price: "4.800.000 đ", note: "Cấp Chứng chỉ", type: "OFFLINE", category: "Chương trình do Bộ GD&ĐT ban hành", image: "/images/tin tuc 7/anh_6.jpg",
  },

  // --- NHÓM 2: DO TRƯỜNG CBQLGD TP.HCM BAN HÀNH ---
  {
    id: 14, title: "Nghiệp vụ quản lý giáo dục dành cho CBQL trường mầm non, phổ thông", desc: "Khóa học cốt lõi đào tạo Hiệu trưởng, Phó Hiệu trưởng các cấp.", targetAudience: ["Hiệu trưởng, Phó Hiệu trưởng, cán bộ quy hoạch."], objectives: ["Cung cấp hệ thống kiến thức, kỹ năng quản lý nhà trường."], content: ["Đường lối phát triển.", "Lập kế hoạch.", "Quản lý nhân sự, tài chính."], duration: "8 ngày", price: "2.500.000 đ", note: "Cấp Chứng nhận", type: "OFFLINE", category: "Chương trình do Trường CBQLGD TP.HCM ban hành", image: "/images/tin tuc 7/anh_6.jpg",
  },
  {
    id: 15, title: "Kỹ năng hành chính - văn phòng tại CSGD trong bối cảnh chuyển đổi số", desc: "Hiện đại hóa công tác hành chính, văn thư lưu trữ trường học.", targetAudience: ["CBQL, viên chức HC-VP."], objectives: ["Nâng cao kỹ năng hành chính, ứng dụng CNTT vào văn phòng."], content: ["Tổng quan HC-VP.", "Kỹ năng nghiệp vụ và chuyển đổi số."], duration: "2 ngày", price: "800.000 đ", note: "Cấp Chứng nhận", type: "ONLINE", category: "Chương trình do Trường CBQLGD TP.HCM ban hành", image: "/images/tin tuc 7/anh_6.jpg",
  },
  {
    id: 16, title: "Nâng cao năng lực quản lý cho tổ trưởng chuyên môn trường phổ thông", desc: "Đào tạo nghiệp vụ điều hành và phát triển tổ chuyên môn.", targetAudience: ["Tổ trưởng, tổ phó chuyên môn."], objectives: ["Đổi mới hoạt động tổ chuyên môn theo CT GDPT 2018."], content: ["Quản lý tổ tự chủ.", "Ứng dụng CNTT trong điều hành.", "Xử lý tình huống."], duration: "3 ngày", price: "1.000.000 đ", note: "Cấp Chứng nhận", type: "ONLINE", category: "Chương trình do Trường CBQLGD TP.HCM ban hành", image: "/images/tin tuc 7/anh_6.jpg",
  },
  {
    id: 17, title: "Kỹ năng lập kế hoạch chiến lược trong trường phổ thông", desc: "Nâng cao tầm nhìn và định hướng phát triển trường học.", targetAudience: ["CBQL trường phổ thông."], objectives: ["Biết cách xây dựng tầm nhìn, sứ mệnh, mục tiêu nhà trường."], content: ["Phân tích môi trường.", "Xây dựng mục tiêu và giải pháp chiến lược."], duration: "2 ngày", price: "800.000 đ", note: "Cấp Chứng nhận", type: "ONLINE", category: "Chương trình do Trường CBQLGD TP.HCM ban hành", image: "/images/tin tuc 7/anh_6.jpg",
  },
  {
    id: 18, title: "Kỹ năng phòng chống bạo lực trong trường phổ thông", desc: "Trang bị kỹ năng nhận diện, ngăn chặn bạo lực học đường.", targetAudience: ["CBQL, giáo viên, nhân viên phổ thông."], objectives: ["Xây dựng môi trường học đường an toàn, thân thiện."], content: ["Nhận diện bạo lực.", "Kỹ năng xử lý can thiệp.", "Biện pháp phòng ngừa."], duration: "3 ngày", price: "1.000.000 đ", note: "Cấp Chứng nhận", type: "ONLINE", category: "Chương trình do Trường CBQLGD TP.HCM ban hành", image: "/images/tin tuc 7/anh_6.jpg",
  },
  {
    id: 19, title: "Kỹ năng cho giáo viên làm công tác chủ nhiệm trường tiểu học", desc: "Giao tiếp sư phạm và quản lý lớp học lứa tuổi tiểu học.", targetAudience: ["Giáo viên chủ nhiệm tiểu học."], objectives: ["Nắm bắt tâm lý học sinh, kỹ năng làm việc với phụ huynh."], content: ["Giao tiếp sư phạm.", "Tâm lý học sinh TH.", "Tổ chức HĐTN."], duration: "2 ngày", price: "800.000 đ", note: "Cấp Chứng nhận", type: "ONLINE", category: "Chương trình do Trường CBQLGD TP.HCM ban hành", image: "/images/tin tuc 7/anh_6.jpg",
  },
  {
    id: 20, title: "Kỹ năng cho giáo viên làm công tác chủ nhiệm trường THCS", desc: "Xử lý tình huống sư phạm lứa tuổi dậy thì THCS.", targetAudience: ["Giáo viên chủ nhiệm THCS."], objectives: ["Cung cấp kiến thức tâm lý, kỹ năng phối hợp giáo dục học sinh."], content: ["Tâm lý học sinh THCS.", "Tổ chức lớp.", "Kỹ năng giao tiếp."], duration: "2 ngày", price: "800.000 đ", note: "Cấp Chứng nhận", type: "ONLINE", category: "Chương trình do Trường CBQLGD TP.HCM ban hành", image: "/images/tin tuc 7/anh_6.jpg",
  },
  {
    id: 21, title: "Kỹ năng cho giáo viên làm công tác chủ nhiệm trường THPT", desc: "Tư vấn hướng nghiệp và quản lý lớp học THPT.", targetAudience: ["Giáo viên chủ nhiệm THPT."], objectives: ["Nâng cao năng lực quản lý lớp, tư vấn học đường."], content: ["Tâm lý học sinh THPT.", "Phát triển kỹ năng GVCN.", "Quản lý lớp học."], duration: "2 ngày", price: "800.000 đ", note: "Cấp Chứng nhận", type: "ONLINE", category: "Chương trình do Trường CBQLGD TP.HCM ban hành", image: "/images/tin tuc 7/anh_6.jpg",
  },
  {
    id: 22, title: "Đổi mới phương pháp dạy học đáp ứng yêu cầu CT GDPT 2018", desc: "Áp dụng phương pháp giảng dạy phát triển năng lực.", targetAudience: ["CBQL, Giáo viên TH, THCS, THPT."], objectives: ["Vận dụng phương pháp, kỹ thuật dạy học tích cực."], content: ["Phương pháp phát triển năng lực.", "Đổi mới đánh giá."], duration: "2 ngày", price: "800.000 đ", note: "Cấp Chứng nhận", type: "ONLINE", category: "Chương trình do Trường CBQLGD TP.HCM ban hành", image: "/images/tin tuc 7/anh_6.jpg",
  },
  {
    id: 23, title: "Đảm bảo chất lượng cơ sở giáo dục mầm non, phổ thông", desc: "Nghiệp vụ tự đánh giá và viết báo cáo kiểm định chất lượng.", targetAudience: ["CBQL, Giáo viên, Cán bộ kiểm định."], objectives: ["Nắm vững quy trình tự đánh giá chất lượng cơ sở giáo dục."], content: ["Văn bản pháp lý.", "Quy trình tự đánh giá.", "Báo cáo minh chứng."], duration: "4,5 ngày", price: "1.200.000 đ", note: "Cấp Chứng nhận", type: "OFFLINE", category: "Chương trình do Trường CBQLGD TP.HCM ban hành", image: "/images/tin tuc 7/anh_6.jpg",
  },
  {
    id: 24, title: "Nâng cao năng lực quản lý nhân sự trường phổ thông", desc: "Kỹ năng tuyển dụng, đánh giá và tạo động lực cho giáo viên.", targetAudience: ["CBQL, Cán bộ quy hoạch."], objectives: ["Phát triển đội ngũ nhà giáo chất lượng, xây dựng văn hóa nhà trường."], content: ["Bố trí nhân sự.", "Đánh giá, tạo động lực.", "Giải quyết mâu thuẫn."], duration: "4 ngày", price: "1.100.000 đ", note: "Cấp Chứng nhận", type: "ONLINE", category: "Chương trình do Trường CBQLGD TP.HCM ban hành", image: "/images/tin tuc 7/anh_6.jpg",
  },
  {
    id: 25, title: "Nâng cao năng lực xử lý vi phạm pháp luật trong nhà trường", desc: "Kiến thức pháp lý để xử lý các vi phạm học đường.", targetAudience: ["CBQL, cán bộ giám thị."], objectives: ["Xây dựng nhà trường kỷ cương, xử lý đúng luật pháp."], content: ["Nhận diện vi phạm.", "Trách nhiệm pháp lý.", "Kỹ năng xử lý vi phạm."], duration: "2,5 ngày", price: "900.000 đ", note: "Cấp Chứng nhận", type: "ONLINE", category: "Chương trình do Trường CBQLGD TP.HCM ban hành", image: "/images/tin tuc 7/anh_6.jpg",
  },
  {
    id: 26, title: "Quản lý an toàn trường học", desc: "Phòng ngừa tai nạn, rủi ro trong môi trường giáo dục.", targetAudience: ["CBQL, GVCN, Đoàn Đội, Hành chính."], objectives: ["Xây dựng mô hình trường học an toàn, xử lý sự cố."], content: ["Đánh giá rủi ro.", "Lập kế hoạch an toàn.", "Biện pháp phòng ngừa."], duration: "1,5 ngày", price: "700.000 đ", note: "Cấp Chứng nhận", type: "ONLINE", category: "Chương trình do Trường CBQLGD TP.HCM ban hành", image: "/images/tin tuc 7/anh_6.jpg",
  },
  {
    id: 27, title: "Phòng ngừa và xử lý bạo hành trong trường mầm non", desc: "Đảm bảo môi trường chăm sóc trẻ mầm non an toàn, nhân văn.", targetAudience: ["CBQL, GV mầm non, bảo mẫu."], objectives: ["Nhận diện và phòng ngừa hiệu quả bạo hành trẻ em."], content: ["Nhận diện bạo hành.", "Quy định pháp lý.", "Kỹ năng phòng ngừa."], duration: "3,5 ngày", price: "1.200.000 đ", note: "Cấp Chứng nhận", type: "ONLINE", category: "Chương trình do Trường CBQLGD TP.HCM ban hành", image: "/images/tin tuc 7/anh_6.jpg",
  },
  {
    id: 28, title: "Xây dựng trường học hạnh phúc", desc: "Kiến tạo môi trường giáo dục tích cực, thân thiện.", targetAudience: ["CBQL, Giáo viên, Nhân viên nhà trường."], objectives: ["Áp dụng các biện pháp xây dựng trường học hạnh phúc thực tiễn."], content: ["Khái niệm hạnh phúc học đường.", "Biện pháp xây dựng."], duration: "2 ngày", price: "800.000 đ", note: "Cấp Chứng nhận", type: "ONLINE", category: "Chương trình do Trường CBQLGD TP.HCM ban hành", image: "/images/tin tuc 7/anh_6.jpg",
  },
  {
    id: 29, title: "Thiết kế và tổ chức hoạt động STEM ở trường phổ thông", desc: "Tích hợp giáo dục STEM vào bài giảng thực tế.", targetAudience: ["CBQL, Giáo viên phổ thông."], objectives: ["Thiết kế bài dạy/chủ đề STEM phù hợp chương trình."], content: ["Tổng quan STEM.", "Hình thức tổ chức.", "Thực hành giáo án."], duration: "3 ngày", price: "1.000.000 đ", note: "Cấp Chứng nhận", type: "OFFLINE", category: "Chương trình do Trường CBQLGD TP.HCM ban hành", image: "/images/tin tuc 7/anh_6.jpg",
  },
  {
    id: 30, title: "Nâng cao năng lực quản trị nhà trường đáp ứng chuẩn hiệu trưởng", desc: "Phát triển toàn diện 5 năng lực chuẩn hiệu trưởng mới.", targetAudience: ["CBQL, Cán bộ quy hoạch."], objectives: ["Đạt mức Khá trở lên theo chuẩn hiệu trưởng cơ sở GD."], content: ["Năng lực đổi mới.", "Quản trị nhân sự, tài chính.", "Quản trị chất lượng."], duration: "9 ngày", price: "2.500.000 đ", note: "Cấp Chứng nhận", type: "OFFLINE", category: "Chương trình do Trường CBQLGD TP.HCM ban hành", image: "/images/tin tuc 7/anh_6.jpg",
  },
  {
    id: 31, title: "Phòng, chống tham nhũng, tiêu cực và kỹ năng thanh tra trong giáo dục", desc: "Nâng cao kỷ cương, minh bạch trong quản lý cơ sở giáo dục.", targetAudience: ["CBQL Sở, Phòng, Mầm non, Phổ thông, Đại học."], objectives: ["Thực hiện đúng nghiệp vụ kiểm tra, xử lý vi phạm."], content: ["Phòng chống tham nhũng.", "Kê khai tài sản.", "Thanh tra xử lý vi phạm."], duration: "2 ngày", price: "2.000.000 đ", note: "Cấp Chứng nhận", type: "ONLINE", category: "Chương trình do Trường CBQLGD TP.HCM ban hành", image: "/images/tin tuc 7/anh_6.jpg",
  },
  {
    id: 32, title: "Ứng dụng CHATGPT trong quản lý giáo dục và dạy học", desc: "Khai thác sức mạnh AI để tối ưu hóa công việc giáo viên.", targetAudience: ["CBQL, giáo viên các cấp."], objectives: ["Biết cách dùng ChatGPT soạn giảng, làm video, lên kế hoạch."], content: ["Tổng quan ChatGPT.", "Ứng dụng dạy học.", "Tạo video online."], duration: "3 ngày", price: "1.000.000 đ", note: "Cấp Chứng nhận", type: "ONLINE", category: "Chương trình do Trường CBQLGD TP.HCM ban hành", image: "/images/tin tuc 7/anh_6.jpg",
  },
  {
    id: 33, title: "Năng lực quản lý giao lưu văn hóa và hợp tác quốc tế", desc: "Tổ chức sự kiện quốc tế tại trường học chuẩn quy định.", targetAudience: ["CBQL, giáo viên trường phổ thông."], objectives: ["Đảm bảo hoạt động giao lưu đúng pháp luật, hiệu quả cao."], content: ["Chính sách hợp tác.", "Thực hành tổ chức sự kiện."], duration: "2 ngày", price: "800.000 đ", note: "Cấp Chứng nhận", type: "ONLINE", category: "Chương trình do Trường CBQLGD TP.HCM ban hành", image: "/images/tin tuc 7/anh_6.jpg",
  },
  {
    id: 34, title: "Ứng dụng STEAM trong dạy học ở trường mầm non", desc: "Giáo dục trải nghiệm STEAM cho lứa tuổi mầm non.", targetAudience: ["CBQL, Giáo viên mầm non."], objectives: ["Tổ chức hoạt động STEAM phát triển năng lực sáng tạo trẻ."], content: ["Tổng quan STEAM.", "Thiết kế chủ đề STEAM mầm non."], duration: "2 ngày", price: "1.000.000 đ", note: "Cấp Chứng nhận", type: "OFFLINE", category: "Chương trình do Trường CBQLGD TP.HCM ban hành", image: "/images/tin tuc 7/anh_6.jpg",
  },
  {
    id: 35, title: "Ứng dụng trí tuệ nhân tạo (AI) để tăng cường hiệu quả giảng dạy", desc: "Nắm bắt xu hướng AI trong giáo dục hiện đại.", targetAudience: ["CBQL, cán bộ quy hoạch."], objectives: ["Sử dụng công cụ AI trong quản lý, giảng dạy an toàn."], content: ["Xu hướng AI.", "Thực hành ứng dụng AI giảng dạy."], duration: "2 ngày", price: "1.200.000 đ", note: "Cấp Chứng nhận", type: "ONLINE", category: "Chương trình do Trường CBQLGD TP.HCM ban hành", image: "/images/tin tuc 7/anh_6.jpg",
  },
  {
    id: 36, title: "Phát triển năng lực toàn diện cho giáo viên tiểu học", desc: "Dạy học E-learning, STEM và công tác chủ nhiệm nâng cao.", targetAudience: ["CBQL, Giáo viên tiểu học."], objectives: ["Nâng cao năng lực dẫn dắt học sinh tiểu học kỷ nguyên mới."], content: ["CN tiểu học.", "Bài học STEM.", "Thiết kế E-learning."], duration: "Theo module", price: "Liên hệ", note: "Cấp Chứng nhận", type: "ONLINE", category: "Chương trình do Trường CBQLGD TP.HCM ban hành", image: "/images/tin tuc 7/anh_6.jpg",
  },
  {
    id: 37, title: "Quản lý tài chính, tài sản hiệu quả trong cơ sở giáo dục", desc: "Quản trị ngân sách minh bạch, an toàn trong cơ chế tự chủ.", targetAudience: ["Hiệu trưởng, Kế toán, Chủ tài khoản."], objectives: ["Đảm bảo quản lý tài chính, tài sản minh bạch, đúng quy định."], content: ["Quản lý tài chính.", "Quản lý tài sản.", "Chuyển đổi số kế toán."], duration: "2 ngày", price: "1.200.000 đ", note: "Cấp Chứng nhận", type: "ONLINE", category: "Chương trình do Trường CBQLGD TP.HCM ban hành", image: "/images/tin tuc 7/anh_6.jpg",
  },
  {
    id: 38, title: "Xây dựng đề đánh giá năng lực đặc thù thi THPT quốc gia từ năm 2025", desc: "Kỹ năng ra đề kiểm tra trắc nghiệm, tự luận chuẩn form 2025.", targetAudience: ["Giáo viên THPT, THCS, Chuyên viên Sở/Phòng."], objectives: ["Xây dựng đề đánh giá năng lực đúng yêu cầu mới nhất."], content: ["Phân tích yêu cầu đề.", "Thực hành xây dựng ma trận đề 2025."], duration: "2 ngày", price: "1.500.000 đ", note: "Cấp Chứng nhận", type: "OFFLINE", category: "Chương trình do Trường CBQLGD TP.HCM ban hành", image: "/images/tin tuc 7/anh_6.jpg",
  },
  {
    id: 39, title: "Công tác kiểm tra nội bộ trong cơ sở giáo dục", desc: "Nghiệp vụ giải quyết khiếu nại, tố cáo và tiếp công dân.", targetAudience: ["CBQL các cơ sở giáo dục."], objectives: ["Vận dụng công tác kiểm tra, xử lý khiếu nại đúng quy định."], content: ["Kiểm tra nội bộ.", "Kỹ năng tiếp công dân.", "Giải quyết khiếu nại."], duration: "3 ngày", price: "2.500.000 đ", note: "Cấp Chứng nhận", type: "OFFLINE", category: "Chương trình do Trường CBQLGD TP.HCM ban hành", image: "/images/tin tuc 7/anh_6.jpg",
  },
  {
    id: 40, title: "Đổi mới quản trị nhà trường theo mô hình chính quyền địa phương 2 cấp", desc: "Mô hình quản lý giáo dục phân cấp hiện đại.", targetAudience: ["Chuyên viên Sở, xã/phường, CBQL trường học."], objectives: ["Nắm vững quy định quản lý trường học theo mô hình chính quyền 2 cấp."], content: ["Lý luận quản trị CQĐP.", "Đổi mới phương pháp quản trị."], duration: "3 ngày", price: "1.900.000 đ", note: "Cấp Chứng nhận", type: "ONLINE", category: "Chương trình do Trường CBQLGD TP.HCM ban hành", image: "/images/tin tuc 7/anh_6.jpg",
  },
  {
    id: 41, title: "Chương trình bồi dưỡng Hiệu trưởng theo hình thức liên kết Việt Nam - Singapore", desc: "Trải nghiệm mô hình giáo dục chất lượng cao tại Singapore.", targetAudience: ["Hiệu trưởng, Phó Hiệu trưởng."], objectives: ["Đổi mới tư duy, học hỏi quản trị giáo dục chuẩn thế kỷ 21."], content: ["Mô hình GD Singapore.", "Phát triển nhân sự.", "Chuyển đổi số trường học."], duration: "5 ngày", price: "2.500.000 đ", note: "Cấp Chứng nhận", type: "OFFLINE", category: "Chương trình do Trường CBQLGD TP.HCM ban hành", image: "/images/tin tuc 7/anh_6.jpg",
  },
  {
    id: 42, title: "Bồi dưỡng nâng cao năng lực cho CBQL đáp ứng yêu cầu đổi mới", desc: "Chuyên đề quốc tế (Phần Lan, Singapore) và thực tiễn VN.", targetAudience: ["Hiệu trưởng, cán bộ quy hoạch."], objectives: ["Áp dụng kinh nghiệm thành công từ nền giáo dục tiên tiến."], content: ["Quản trị chất lượng.", "Truyền thông trường học.", "Kinh nghiệm Phần Lan, Singapore."], duration: "8 ngày", price: "Liên hệ", note: "Cấp Chứng nhận", type: "ONLINE", category: "Chương trình do Trường CBQLGD TP.HCM ban hành", image: "/images/tin tuc 7/anh_6.jpg",
  },
  {
    id: 43, title: "Nghiệp vụ giáo dục giá trị sống, kỹ năng sống cho giáo viên", desc: "Phương pháp tổ chức giờ học kỹ năng sống hiệu quả.", targetAudience: ["CBQL, Giáo viên phổ thông."], objectives: ["Thiết kế và tổ chức tốt các hoạt động giáo dục kỹ năng sống."], content: ["Tổng quan KNS.", "Thiết kế, tổ chức, đánh giá KNS.", "Thực hành."], duration: "1 tuần", price: "1.800.000 đ", note: "Cấp Chứng nhận", type: "ONLINE", category: "Chương trình do Trường CBQLGD TP.HCM ban hành", image: "/images/tin tuc 7/anh_6.jpg",
  },
  {
    id: 44, title: "Nâng cao năng lực tư vấn hướng nghiệp ở trường phổ thông", desc: "Kỹ năng sử dụng bài trắc nghiệm tâm lý định hướng nghề.", targetAudience: ["Giáo viên hướng nghiệp, CBQL phổ thông."], objectives: ["Hỗ trợ học sinh khám phá năng lực và chọn nghề phù hợp."], content: ["Quy trình hướng nghiệp.", "Sử dụng công cụ trắc nghiệm.", "Kế hoạch nghề nghiệp."], duration: "3 ngày", price: "1.500.000 đ", note: "Cấp Chứng nhận", type: "ONLINE", category: "Chương trình do Trường CBQLGD TP.HCM ban hành", image: "/images/tin tuc 7/anh_6.jpg",
  },
  {
    id: 45, title: "Bồi dưỡng phương pháp giảng dạy kỹ năng sống chuyên sâu", desc: "Giải phóng hình thể, ứng dụng Gamification trong giảng dạy.", targetAudience: ["Giáo viên các cấp, giáo viên trung tâm KNS."], objectives: ["Sở hữu bộ công cụ giảng dạy sinh động, cuốn hút."], content: ["Thiết kế bài giảng.", "Phương pháp sư phạm giọng nói, hình thể.", "Gamification."], duration: "1 tuần", price: "2.200.000 đ", note: "Cấp Chứng nhận", type: "ONLINE", category: "Chương trình do Trường CBQLGD TP.HCM ban hành", image: "/images/tin tuc 7/anh_6.jpg",
  },
  {
    id: 46, title: "Bồi dưỡng nghiệp vụ sư phạm giảng viên đại học, cao đẳng", desc: "Đổi mới phương pháp và kiểm định chất lượng giáo dục ĐH.", targetAudience: ["Giảng viên đại học, cao đẳng."], objectives: ["Phát triển đội ngũ giảng viên đáp ứng yêu cầu CĐS đại học."], content: ["Chiến lược GDĐH.", "Kiểm định chất lượng.", "Chuyển đổi số GDĐH."], duration: "10 ngày", price: "2.000.000 đ", note: "Cấp Chứng nhận", type: "ONLINE", category: "Chương trình do Trường CBQLGD TP.HCM ban hành", image: "/images/tin tuc 7/anh_6.jpg",
  },
  {
    id: 47, title: "Phát triển hệ sinh thái đổi mới sáng tạo và khởi nghiệp trong GDPT", desc: "Kỹ năng lập dự án và gọi vốn (Pitching) khởi nghiệp.", targetAudience: ["Giám đốc Sở, CBQL, Giáo viên hỗ trợ khởi nghiệp."], objectives: ["Xây dựng môi trường học tập thúc đẩy sự sáng tạo, hướng dẫn học sinh làm dự án."], content: ["Tư duy sáng tạo.", "Lập dự án.", "Kỹ năng Pitching.", "Truyền thông dự án."], duration: "3 ngày", price: "1.500.000 đ", note: "Cấp Chứng nhận", type: "OFFLINE", category: "Chương trình do Trường CBQLGD TP.HCM ban hành", image: "/images/tin tuc 7/anh_6.jpg",
  },
  {
    id: 48, title: "Quản trị cơ sở giáo dục nhiều cấp học - đa điểm trường", desc: "Lãnh đạo và vận hành các điểm trường sáp nhập.", targetAudience: ["Hiệu trưởng cơ sở đa điểm trường, trường nhiều cấp học."], objectives: ["Nâng cao năng lực quản trị trong bối cảnh sáp nhập, tổ chức điểm trường."], content: ["Tư duy lãnh đạo đa điểm.", "Quản lý nhân sự dôi dư.", "Giám sát chất lượng từ xa."], duration: "3 ngày", price: "1.900.000 đ", note: "Cấp Chứng nhận", type: "ONLINE", category: "Chương trình do Trường CBQLGD TP.HCM ban hành", image: "/images/tin tuc 7/anh_6.jpg",
  },
  {
    id: 49, title: "Bồi dưỡng năng lực số đối với giáo viên, cán bộ quản lý", desc: "Thực hiện khung năng lực số giáo viên theo quy định mới.", targetAudience: ["Giáo viên, CBQL cơ sở giáo dục."], objectives: ["Bảo đảm tính thống nhất về yêu cầu năng lực số của giáo viên."], content: ["Dạy học môi trường số.", "Kiểm tra đánh giá số.", "Trí tuệ nhân tạo (AI)."], duration: "3 ngày", price: "1.900.000 đ", note: "Cấp Chứng nhận", type: "ONLINE", category: "Chương trình do Trường CBQLGD TP.HCM ban hành", image: "/images/tin tuc 7/anh_6.jpg",
  },
  {
    id: 50, title: "Nâng cao năng lực cho giáo viên làm công tác giáo dục hướng nghiệp THCS", desc: "Công cụ và phương pháp tư vấn chọn trường cho học sinh cấp 2.", targetAudience: ["CBQL, GV bộ môn hoạt động trải nghiệm THCS."], objectives: ["Vận dụng phương pháp GDHN bằng nhiều hình thức khác nhau."], content: ["Tổng quan GDHN.", "Phương pháp GDHN.", "Sử dụng công cụ hỗ trợ."], duration: "2 ngày", price: "1.000.000 đ", note: "Cấp Chứng nhận", type: "ONLINE", category: "Chương trình do Trường CBQLGD TP.HCM ban hành", image: "/images/tin tuc 7/anh_6.jpg",
  },
  {
    id: 51, title: "Ứng dụng trí tuệ nhân tạo (AI) hỗ trợ xây dựng kế hoạch bài dạy ở Tiểu học", desc: "Sử dụng AI thiết kế học liệu số, giáo án môn học.", targetAudience: ["Giáo viên tiểu học, tổ trưởng chuyên môn.", "Sinh viên sư phạm quan tâm ứng dụng AI."], objectives: ["Sử dụng công cụ AI hỗ trợ thiết kế học liệu theo yêu cầu đạo đức và an toàn."], content: ["Hiểu biết về AI.", "Nguyên tắc ứng dụng AI.", "Thực hành AI tạo học liệu."], duration: "20 giờ", price: "700.000 đ", note: "Cấp Chứng chỉ", type: "ONLINE", category: "Chương trình do Trường CBQLGD TP.HCM ban hành", image: "/images/tin tuc 7/anh_6.jpg",
  }
];

// Hàm phụ trợ tính giá tiền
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
function CourseDetailModal({
  open,
  onClose,
  course,
}: {
  open: boolean;
  onClose: () => void;
  course: Course | null;
}) {
  const [regType, setRegType] = useState<"personal" | "group" | "">("");
  const [step, setStep] = useState<"selection" | "form" | "payment">("selection");

  // State cho Form Đăng ký Cá nhân
  const [personalForm, setPersonalForm] = useState({ name: "", phone: "", email: "", unit: "" });

  // State cho Form Đăng ký Nhóm
  const [groupMembers, setGroupMembers] = useState([
    { id: Date.now(), name: "", phone: "", email: "", isLeader: true }
  ]);

  if (!open || !course) return null;

  const handleCloseModal = () => {
    onClose();
    setTimeout(() => {
      setRegType("");
      setStep("selection");
      setPersonalForm({ name: "", phone: "", email: "", unit: "" });
      setGroupMembers([{ id: Date.now(), name: "", phone: "", email: "", isLeader: true }]);
    }, 300);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("payment");
  };

  const addMember = () => {
    setGroupMembers([...groupMembers, { id: Date.now(), name: "", phone: "", email: "", isLeader: false }]);
  };

  const removeMember = (id: number) => {
    setGroupMembers(groupMembers.filter((m) => m.id !== id));
  };

  const updateMember = (id: number, field: "name"|"phone"|"email", value: string) => {
    setGroupMembers(groupMembers.map(m => m.id === id ? { ...m, [field]: value } : m));
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 py-6 backdrop-blur-sm overflow-y-auto"
      onClick={handleCloseModal}
    >
      <div 
        className="relative w-full max-w-6xl h-full max-h-[95vh] overflow-y-auto rounded-3xl bg-[#f4f5f7] shadow-2xl scrollbar-hide"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={handleCloseModal}
          className="fixed top-6 right-6 lg:absolute lg:top-4 lg:right-4 z-50 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#4B5563] shadow-md transition hover:bg-[#bf1e2e] hover:text-white"
        >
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
              <h1 className="text-[24px] lg:text-[32px] font-black uppercase text-[#1F2937] leading-[1.3] mb-4">
                {course.title}
              </h1>
              <div className="flex flex-wrap gap-x-10 gap-y-4 text-[15px] font-medium text-[#4B5563]">
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-[#bf1e2e]" />
                  Thời gian học: <span className="font-bold text-[#283890]">{course.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-[#bf1e2e]" />
                  Ghi chú: <span className="font-bold text-[#283890]">{course.note}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-[1fr_420px] gap-6 items-start">
            
            {/* CỘT TRÁI: THÔNG TIN CHI TIẾT */}
            <div className="space-y-6">
              <div className="bg-white rounded-3xl p-6 lg:p-8 shadow-sm">
                <h2 className="text-[18px] font-bold uppercase text-[#283890] mb-4">ĐỐI TƯỢNG HỌC</h2>
                <div className="space-y-2">
                  {course.targetAudience.map((item, idx) => (
                    <p key={idx} className="text-[15px] leading-relaxed text-[#4B5563] text-justify">{item.replace(/^- /, '')}</p>
                  ))}
                </div>
              </div>
              <div className="bg-white rounded-3xl p-6 lg:p-8 shadow-sm">
                <h2 className="text-[18px] font-bold uppercase text-[#283890] mb-4">MỤC TIÊU</h2>
                <div className="space-y-2">
                  {course.objectives.map((item, idx) => (
                    <p key={idx} className="text-[15px] leading-relaxed text-[#4B5563] text-justify">{item.replace(/^- /, '')}</p>
                  ))}
                </div>
              </div>
              <div className="bg-white rounded-3xl p-6 lg:p-8 shadow-sm">
                <h2 className="text-[18px] font-bold uppercase text-[#283890] mb-4">NỘI DUNG CHƯƠNG TRÌNH</h2>
                <div className="space-y-2">
                  {course.content.map((item, idx) => (
                    <p key={idx} className="text-[15px] leading-relaxed text-[#4B5563] text-justify">{item.replace(/^- /, '')}</p>
                  ))}
                </div>
              </div>
            </div>

            {/* CỘT PHẢI: LUỒNG ĐĂNG KÝ 3 BƯỚC */}
            <div className="bg-white rounded-3xl p-6 lg:p-8 shadow-sm sticky top-6 min-h-[500px] flex flex-col">
              
              {/* BƯỚC 1: LỰA CHỌN */}
              {step === "selection" && (
                <div className="flex-1 flex flex-col">
                  <div className="text-center mb-8 border-b border-gray-100 pb-8">
                    <span className="text-[36px] xl:text-[40px] font-black text-[#283890]">{course.price}</span>
                  </div>
                  <h3 className="font-bold text-[#1F2937] mb-4">Hình thức đăng ký</h3>
                  <div className="space-y-4 mb-8 flex-1">
                    <label className={`flex items-center gap-4 border-2 rounded-2xl p-4 cursor-pointer transition-all ${regType === "personal" ? "border-[#283890] bg-[#F8FAFC]" : "border-gray-200 hover:border-[#283890]/50"}`}>
                      <input type="radio" name="reg_type" value="personal" checked={regType === "personal"} onChange={() => setRegType("personal")} className="h-5 w-5 accent-[#283890]" />
                      <div className="flex-1">
                        <h4 className="text-[15px] font-bold text-[#1F2937]">Đăng ký cá nhân</h4>
                      </div>
                      <User className={`h-6 w-6 ${regType === "personal" ? "text-[#283890]" : "text-gray-400"}`} />
                    </label>
                    <label className={`flex items-center gap-4 border-2 rounded-2xl p-4 cursor-pointer transition-all ${regType === "group" ? "border-[#283890] bg-[#F8FAFC]" : "border-gray-200 hover:border-[#283890]/50"}`}>
                      <input type="radio" name="reg_type" value="group" checked={regType === "group"} onChange={() => setRegType("group")} className="h-5 w-5 accent-[#283890]" />
                      <div className="flex-1">
                        <h4 className="text-[15px] font-bold text-[#1F2937]">Đăng ký theo nhóm</h4>
                      </div>
                      <Users className={`h-6 w-6 ${regType === "group" ? "text-[#283890]" : "text-gray-400"}`} />
                    </label>
                  </div>
                  <div className="space-y-4 mt-auto">
                    <button disabled={!regType} onClick={() => setStep("form")} className="w-full flex items-center justify-center gap-2 bg-[#bf1e2e] text-white py-4 rounded-xl font-bold text-[15px] uppercase tracking-wider transition hover:bg-[#9e1826] disabled:opacity-50 disabled:cursor-not-allowed shadow-md">
                      Tiếp tục đăng ký
                    </button>
                  </div>
                </div>
              )}

              {/* BƯỚC 2: FORM ĐIỀN THÔNG TIN */}
              {step === "form" && (
                <div className="flex-1 flex flex-col">
                  <button onClick={() => setStep("selection")} className="flex items-center gap-2 text-[#4B5563] hover:text-[#bf1e2e] text-[14px] font-bold mb-6 w-fit transition-colors">
                    <ArrowLeft className="h-4 w-4" /> Quay lại
                  </button>
                  <h3 className="font-bold text-[22px] text-[#283890] mb-6">
                    {regType === "personal" ? "Đăng ký cá nhân" : "Đăng ký nhóm"}
                  </h3>

                  <form onSubmit={handleFormSubmit} className="flex-1 flex flex-col">
                    
                    {/* FORM CÁ NHÂN */}
                    {regType === "personal" && (
                      <div className="space-y-4 mb-6">
                        <input required value={personalForm.name} onChange={(e) => setPersonalForm({...personalForm, name: e.target.value})} placeholder="Họ và tên *" className="w-full rounded-xl border border-gray-300 px-4 py-3.5 text-[14px] outline-none focus:border-[#283890]" />
                        <input required value={personalForm.phone} onChange={(e) => setPersonalForm({...personalForm, phone: e.target.value})} placeholder="Số điện thoại *" className="w-full rounded-xl border border-gray-300 px-4 py-3.5 text-[14px] outline-none focus:border-[#283890]" />
                        <input type="email" value={personalForm.email} onChange={(e) => setPersonalForm({...personalForm, email: e.target.value})} placeholder="Email (Để nhận thông báo)" className="w-full rounded-xl border border-gray-300 px-4 py-3.5 text-[14px] outline-none focus:border-[#283890]" />
                        <input value={personalForm.unit} onChange={(e) => setPersonalForm({...personalForm, unit: e.target.value})} placeholder="Đơn vị công tác / Trường học" className="w-full rounded-xl border border-gray-300 px-4 py-3.5 text-[14px] outline-none focus:border-[#283890]" />
                      </div>
                    )}

                    {/* FORM ĐĂNG KÝ NHÓM */}
                    {regType === "group" && (
                      <div className="space-y-6 mb-6">
                        <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                          <h4 className="font-bold text-[#1F2937] text-[15px]">Danh sách thành viên</h4>
                          <button type="button" onClick={addMember} className="flex items-center gap-1 text-[13px] font-bold text-[#283890] hover:underline">
                            <Plus className="h-4 w-4" /> Thêm người
                          </button>
                        </div>

                        <div className="space-y-4">
                          {groupMembers.map((member, index) => (
                            <div key={member.id} className="rounded-xl border border-gray-200 p-4 bg-white">
                              <div className="flex items-center justify-between mb-3">
                                <span className="text-[14px] font-bold text-[#1F2937]">
                                  {index + 1}. {member.isLeader ? "Trưởng nhóm (Bạn)" : "Thành viên"}
                                </span>
                                {!member.isLeader && (
                                  <button type="button" onClick={() => removeMember(member.id)} className="text-gray-400 hover:text-red-500 transition-colors">
                                    <Trash2 className="h-4 w-4" />
                                  </button>
                                )}
                              </div>
                              <div className="space-y-3">
                                <input required type="text" value={member.name} onChange={(e) => updateMember(member.id, "name", e.target.value)} placeholder="Họ và tên *" className="w-full rounded-lg border border-gray-300 px-3 py-2 text-[13px] outline-none focus:border-[#283890]" />
                                <input required type="text" value={member.phone} onChange={(e) => updateMember(member.id, "phone", e.target.value)} placeholder="Số điện thoại *" className="w-full rounded-lg border border-gray-300 px-3 py-2 text-[13px] outline-none focus:border-[#283890]" />
                                <input type="email" value={member.email} onChange={(e) => updateMember(member.id, "email", e.target.value)} placeholder="Email" className="w-full rounded-lg border border-gray-300 px-3 py-2 text-[13px] outline-none focus:border-[#283890]" />
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Tổng tiền của Nhóm */}
                        <div className="rounded-xl bg-[#F8FAFC] border border-gray-200 p-4">
                          <h4 className="font-bold text-[#1F2937] text-[14px] mb-2">Chi tiết thanh toán</h4>
                          <div className="flex justify-between items-center text-[13px] text-[#4B5563] mb-2 pb-2 border-b border-gray-200">
                            <span>Giá gốc:</span>
                            <span>{groupMembers.length} × {course.price}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="font-bold text-[#1F2937] text-[15px]">Tổng cộng:</span>
                            <span className="font-black text-[#bf1e2e] text-[18px]">
                              {calculateTotal(course.price, groupMembers.length)}
                            </span>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    <button type="submit" className="w-full mt-auto rounded-xl bg-[#283890] py-4 text-[15px] font-bold uppercase text-white hover:bg-[#1e2a6d] shadow-md transition-all">
                      Xác nhận & Thanh toán
                    </button>
                  </form>
                </div>
              )}

              {/* BƯỚC 3: QUÉT MÃ QR THANH TOÁN */}
              {step === "payment" && (
                <div className="flex-1 flex flex-col items-center text-center">
                  <h3 className="font-bold text-[22px] text-[#283890] mb-2">Thanh toán</h3>
                  <p className="text-[14px] text-[#6B7280] mb-6">Quét mã QR dưới đây để hoàn tất ghi danh</p>

                  <div className="bg-white border-2 border-dashed border-[#283890] p-6 rounded-3xl shadow-sm mb-6 inline-block">
                    <div className="bg-[#F8FAFC] w-48 h-48 rounded-xl flex items-center justify-center border border-gray-100">
                      <QrCode className="h-32 w-32 text-[#283890]" strokeWidth={1} />
                    </div>
                  </div>

                  <div className="space-y-1 mb-8 w-full bg-[#F8FAFC] rounded-xl p-4 border border-gray-100">
                    <p className="text-[14px] text-[#4B5563]">Học phí cần thanh toán</p>
                    <p className="text-[24px] font-black text-[#bf1e2e]">
                      {regType === "group" ? calculateTotal(course.price, groupMembers.length) : course.price}
                    </p>
                    <p className="text-[13px] font-bold text-[#283890] mt-2">Ngân hàng Vietcombank - IEMH</p>
                  </div>

                  <button onClick={() => { alert("Đăng ký thành công!"); handleCloseModal(); }} className="w-full mt-auto rounded-xl bg-[#10B981] py-4 text-[15px] font-bold uppercase text-white hover:bg-[#059669] shadow-md transition-all">
                    Tôi đã thanh toán xong
                  </button>
                  <button onClick={() => setStep("form")} className="mt-4 text-[14px] font-bold text-[#4B5563] hover:text-[#bf1e2e]">
                    Quay lại chỉnh sửa thông tin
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
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("");
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const matchKeyword = keyword ? course.title.toLowerCase().includes(keyword.toLowerCase()) : true;
      const matchCategory = category ? course.category === category : true;
      return matchKeyword && matchCategory;
    });
  }, [keyword, category]);

  return (
    <main className="bg-[#f8f9fa] min-h-screen pb-16">
      <div className="bg-white border-b border-gray-100 py-3 md:py-4">
        <div className="mx-auto max-w-[1440px] px-4 md:px-6 lg:px-8">
          <nav className="flex text-[14px] md:text-[15px] text-[#4B5563]">
            <ol className="flex items-center space-x-1.5 md:space-x-2 overflow-x-auto whitespace-nowrap scrollbar-hide">
              <li>
                <Link href="/" className="flex items-center hover:text-[#283890] transition-colors">
                  <Home className="mb-0.5 mr-1.5 h-4 w-4" />
                  Trang chủ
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
          <h1 className="text-[28px] md:text-[32px] font-black uppercase text-[#283890] tracking-tight">
            KHÁM PHÁ KHÓA HỌC
          </h1>
          <div className="mt-3 h-[3px] w-16 bg-[#bf1e2e]"></div>
          <p className="mt-4 text-[15px] text-[#6B7280]">
            Danh sách các chương trình đào tạo, bồi dưỡng nghiệp vụ của Nhà trường
          </p>
        </div>

        <div className="mb-8 rounded-3xl border border-gray-200 bg-white p-4 sm:p-6 shadow-sm">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="flex-1 flex w-full items-center gap-3 rounded-xl border border-gray-200 bg-[#F8FAFC] px-4 py-3.5 transition-colors focus-within:border-[#283890]">
              <Search className="h-5 w-5 text-[#9CA3AF]" />
              <input value={keyword} onChange={(e) => setKeyword(e.target.value)} placeholder="Gõ tên khóa học để tìm kiếm nhanh..." className="w-full bg-transparent text-[15px] outline-none" />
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
                  <h3 className="text-[16px] font-bold leading-snug text-[#283890] group-hover:text-[#bf1e2e] transition-colors line-clamp-3 mb-3">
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
            </div>
          )}
        </div>
      </div>

      <CourseDetailModal open={!!selectedCourse} onClose={() => setSelectedCourse(null)} course={selectedCourse} />
    </main>
  );
}