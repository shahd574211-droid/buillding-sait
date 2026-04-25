import { FadeIn } from "@/components/fade-in";
import { SectionIntro } from "@/components/section-intro";
import { partners } from "@/lib/site-data";

export default function PartnersPage() {
  return (
    <div className="section-spacing page-shell space-y-14">
      <SectionIntro
        eyebrow="الشركاء"
        title="شراكات مع مؤسسات رائدة"
        description="تعاون استراتيجي مع جهات معروفة بالحوكمة والدقة والموثوقية طويلة الأمد."
      />

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {partners.map((partner, index) => (
          <FadeIn key={partner} delay={index * 0.05}>
            <div className="flex min-h-28 items-center justify-center border border-white/10 bg-[var(--surface)] px-4 text-center text-sm tracking-[0.08em] text-white/80">
              {partner}
            </div>
          </FadeIn>
        ))}
      </div>
    </div>
  );
}
