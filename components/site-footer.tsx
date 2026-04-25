import Link from "next/link";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#060c17]">
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-5 py-12 md:grid-cols-12 md:px-10">
        <div className="space-y-4 md:col-span-5">
          <p className="text-sm tracking-[0.1em] text-white">مجموعة ميريديان العقارية</p>
          <p className="max-w-md text-sm leading-8 text-white/70">
            منصة مؤسسية متخصصة في تطوير وإدارة الأصول العقارية وفق معايير تشغيل
            مستقرة وحوكمة احترافية طويلة الأمد.
          </p>
          <p className="text-xs text-[var(--brand-gold)]">نمو منظم. استقرار طويل الأمد.</p>
        </div>

        <div className="space-y-3 md:col-span-3">
          <h4 className="text-xs tracking-[0.12em] text-[var(--brand-gold)]">روابط سريعة</h4>
          <div className="flex flex-col gap-2 text-sm text-white/70">
            <Link href="/#projects" className="transition-colors hover:text-white">
              المشاريع
            </Link>
            <Link href="/#about" className="transition-colors hover:text-white">
              من نحن
            </Link>
            <Link href="/#achievements" className="transition-colors hover:text-white">
              الإنجازات
            </Link>
            <Link href="/#contact" className="transition-colors hover:text-white">
              التواصل
            </Link>
          </div>
        </div>

        <div className="space-y-3 md:col-span-4">
          <h4 className="text-xs tracking-[0.12em] text-[var(--brand-gold)]">الحضور المؤسسي</h4>
          <div className="space-y-2 text-sm text-white/70">
            <p>المقر الإقليمي: دبي، الإمارات</p>
            <p>مكاتب تشغيلية: الرياض، الدوحة</p>
            <p dir="ltr">corporate@meridian-estates.com</p>
            <p dir="ltr">+971 4 888 2400</p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-5 py-5 text-xs text-white/50 md:flex-row md:items-center md:justify-between md:px-10">
          <p>© {year} مجموعة ميريديان العقارية. جميع الحقوق محفوظة.</p>
          <p>إطار عمل مؤسسي يعكس الثقة والاستدامة.</p>
        </div>
      </div>
    </footer>
  );
}
