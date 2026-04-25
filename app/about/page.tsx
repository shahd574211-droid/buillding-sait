import { FadeIn } from "@/components/fade-in";
import { SectionIntro } from "@/components/section-intro";

export default function AboutPage() {
  return (
    <div className="section-spacing page-shell space-y-14">
      <SectionIntro
        eyebrow="من نحن"
        title="انضباط مؤسسي منذ ١٩٩٨"
        description="نمت المجموعة عبر استراتيجية أصول متزنة، وكفاءة تشغيلية، وثقة ممتدة مع الشركاء من القطاعين العام والخاص."
      />

      <div className="grid gap-6 md:grid-cols-3">
        <FadeIn>
          <section className="border border-white/10 p-6">
            <h2 className="text-sm tracking-[0.1em] text-[var(--brand-gold)]">
              التاريخ
            </h2>
            <p className="mt-4 text-sm leading-8 text-white/75">
              انطلقت المجموعة بفريق تطوير واحد، ثم توسعت إلى عمليات متعددة
              الأسواق مع الحفاظ على نمو متوازن ومعايير جودة وحوكمة صارمة.
            </p>
          </section>
        </FadeIn>
        <FadeIn delay={0.08}>
          <section className="border border-white/10 p-6">
            <h2 className="text-sm tracking-[0.1em] text-[var(--brand-gold)]">
              الرؤية
            </h2>
            <p className="mt-4 text-sm leading-8 text-white/75">
              تطوير أصول عمرانية تظل ذات قيمة عبر العقود من خلال تصميم متين،
              وأنظمة فعّالة، وتخطيط طويل الأجل لدورة حياة الأصول.
            </p>
          </section>
        </FadeIn>
        <FadeIn delay={0.16}>
          <section className="border border-white/10 p-6">
            <h2 className="text-sm tracking-[0.1em] text-[var(--brand-gold)]">
              نطاق العمل
            </h2>
            <p className="mt-4 text-sm leading-8 text-white/75">
              حضور فعال في المحافظ السكنية والتجارية ومتعددة الاستخدامات في
              المنطقة، بدعم فرق متكاملة للإدارة والتشغيل.
            </p>
          </section>
        </FadeIn>
      </div>
    </div>
  );
}
