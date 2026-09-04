import Link from "next/link";

interface PageHeroProps {
  title: string;
  description: string;
  breadcrumbs: {
    label: string;
    href?: string;
  }[];
}

export default function PageHero({
  title,
  description,
  breadcrumbs,
}: PageHeroProps) {
  return (
    <section className="border-b border-[#E5E7EB] bg-white">
      <div className="mx-auto max-w-[1440px] px-4 py-6 md:px-6 lg:px-8">
        
        {/* BREADCRUMBS */}
        <div className="text-[15px] font-medium text-[#6B7280]">
          {breadcrumbs.map((item, index) => (
            <span key={`${item.label}-${index}`}>
              {index > 0 && <span className="mx-2">›</span>}
              {item.href ? (
                <Link
                  href={item.href}
                  className="transition-colors hover:text-[#bf1e2e]"
                >
                  {item.label}
                </Link>
              ) : (
                <span className="font-bold text-[#283890]">{item.label}</span>
              )}
            </span>
          ))}
        </div>

        {/* NỘI DUNG CHÍNH */}
        <div className="py-16 text-center md:py-20 lg:py-24">
          
          <h1 className="text-[40px] font-black uppercase tracking-tight text-[#283890] md:text-[56px] lg:text-[64px]">
            {title}
          </h1>

          <div className="mt-6 flex items-center justify-center gap-4">
            <div className="h-1.5 w-16 rounded-full bg-[#bf1e2e]" />
            <span className="text-[20px] text-[#fecc4f]">★</span>
            <div className="h-1.5 w-16 rounded-full bg-[#bf1e2e]" />
          </div>

          {/* ĐÃ CHỈNH SỬA: Nới rộng max-w lên 5xl (khoảng 1024px) và dùng text-balance để câu văn dàn trải đều đặn, không rớt chữ lẻ loi */}
          <p className="mx-auto mt-6 max-w-5xl text-balance text-[18px] leading-[1.8] text-[#4B5563] md:text-[20px] lg:text-[22px]">
            {description}
          </p>
          
        </div>
      </div>
    </section>
  );
}