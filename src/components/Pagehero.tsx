import Link from "next/link";

type Props = {
  title: string;
  description?: string;
  breadcrumbs: {
    label: string;
    href?: string;
  }[];
};

export default function PageHero({
  title,
  description,
  breadcrumbs,
}: Props) {
  return (
    <section className="border-b border-[#E5E7EB] bg-[linear-gradient(180deg,#F6F6FD_0%,#EEF2FF_100%)]">
      <div className="mx-auto max-w-7xl px-4 py-5 md:px-6">
        {/* BREADCRUMB */}
        <div className="text-sm text-[#6B7280]">
          {breadcrumbs.map((item, i) => (
            <span key={i}>
              {item.href ? (
                <Link href={item.href}>{item.label}</Link>
              ) : (
                <span className="font-semibold text-[#1E3A8A]">
                  {item.label}
                </span>
              )}

              {i !== breadcrumbs.length - 1 && (
                <span className="mx-2">›</span>
              )}
            </span>
          ))}
        </div>

        {/* TITLE */}
        <div className="py-14 text-center md:py-16">
          <h1 className="text-[42px] font-extrabold tracking-[-0.02em] text-[#1E3A8A] md:text-[56px]">
            {title}
          </h1>

          {description && (
            <p className="mx-auto mt-4 max-w-3xl text-[18px] leading-8 text-[#4B5563]">
              {description}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}