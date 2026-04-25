import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { FadeIn } from "@/components/fade-in";
import { SectionIntro } from "@/components/section-intro";
import {
  projects,
  achievements,
  partners,
  timeline,
  expertisePillars,
  trustStatements,
} from "@/lib/site-data";
import { Carousel } from "@/components/ui/carousel";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export default function Home() {
  return (
    <div>
      <section id="hero" className="relative min-h-[78vh] w-full overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=2000&q=80"
          alt="مشروع عقاري فاخر"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/70" />
        <div className="page-shell relative z-10 flex min-h-[78vh] items-end py-14 md:items-center">
          <FadeIn>
            <div className="max-w-2xl space-y-7">
              <p className="text-xs tracking-[0.12em] text-[var(--brand-gold)]">
                مجموعة ميريديان العقارية
              </p>
              <h1 className="font-serif text-4xl leading-tight md:text-6xl">
                نبني المستقبل برؤية مستقرة
              </h1>
              <Link href="/#projects" className={buttonVariants()}>
                استكشف المشاريع
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="section-spacing page-shell">
        <FadeIn>
          <p className="mx-auto max-w-3xl text-center text-sm leading-8 text-white/70 md:text-base">
            نُطوّر وندير أصولًا عقارية عالية القيمة وفق استراتيجية طويلة الأمد
            ترتكز على الانضباط التنفيذي والحوكمة المهنية وبناء الثقة المؤسسية.
          </p>
        </FadeIn>
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {[
            { label: "سنوات الخبرة المؤسسية", value: "+٢٧" },
            { label: "قيمة الأصول قيد الإدارة", value: "$7.2B" },
            { label: "معدل الالتزام بالجدول", value: "٩٦٪" },
          ].map((item, index) => (
            <FadeIn key={item.label} delay={index * 0.06}>
              <div className="border border-white/10 bg-white/[0.01] p-5 text-center">
                <p className="text-3xl text-white">{item.value}</p>
                <p className="mt-2 text-xs text-white/65">{item.label}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section id="projects" className="section-spacing page-shell space-y-12">
        <SectionIntro
          eyebrow="المشاريع"
          title="محفظة تعكس القوة والاستدامة"
          description="مشاريع مختارة في مواقع استراتيجية، نُفذت بمعايير جودة عالية واستمرارية تشغيلية طويلة المدى."
        />
        <div className="grid gap-10">
          {projects.map((project, index) => (
            <FadeIn key={project.id} delay={index * 0.08}>
              <article className="grid gap-6 border border-white/10 bg-white/[0.01] p-4 md:grid-cols-2 md:p-6">
                <Carousel images={project.images} title={project.name} />
                <div className="flex flex-col justify-center gap-4">
                  <h3 className="font-serif text-2xl md:text-3xl">{project.name}</h3>
                  <p className="text-sm leading-8 text-white/75">{project.description}</p>
                  <div className="space-y-1 text-sm text-white/65">
                    <p>{project.location}</p>
                    <p>سنة الإنجاز: {project.completionYear}</p>
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </section>

      <section id="about" className="section-spacing page-shell space-y-12">
        <SectionIntro
          eyebrow="من نحن"
          title="خبرة ممتدة وانضباط مؤسسي"
          description="منذ التأسيس، ارتكزت المجموعة على التخطيط طويل المدى، وإدارة المخاطر، والالتزام بمعايير تنفيذ صارمة."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              title: "تاريخ الشركة",
              text: "بدأت المجموعة بفريق تطوير صغير وتوسعت إلى عمليات متعددة الأسواق مع الحفاظ على جودة ثابتة في كل مرحلة.",
            },
            {
              title: "الرؤية",
              text: "تطوير بيئات عمرانية تبقى ذات قيمة عبر العقود، من خلال تصميم متين وأنظمة فعالة وإدارة ذكية لدورة الحياة.",
            },
            {
              title: "نطاق العمليات",
              text: "حضور فعال في المشاريع السكنية والتجارية ومتعددة الاستخدامات ضمن أسواق رئيسية في المنطقة.",
            },
          ].map((item, index) => (
            <FadeIn key={item.title} delay={index * 0.07}>
              <div className="border border-white/10 p-6">
                <h3 className="text-sm tracking-[0.1em] text-[var(--brand-gold)]">{item.title}</h3>
                <p className="mt-4 text-sm leading-8 text-white/75">{item.text}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="section-spacing page-shell space-y-12">
        <SectionIntro
          eyebrow="مسارنا"
          title="خط زمني لنمو منضبط"
          description="محطات رئيسية شكّلت هوية المجموعة ورسخت خبرتها في التطوير وإدارة الأصول."
        />
        <div className="relative mx-auto max-w-5xl">
          <div className="absolute right-4 top-0 h-full w-px bg-white/15 md:right-1/2" />
          <div className="space-y-6">
            {timeline.map((item, index) => (
              <FadeIn key={item.year} delay={index * 0.07}>
                <article className="relative mr-10 border border-white/10 bg-white/[0.01] p-5 md:mr-0 md:w-[48%] md:odd:mr-auto md:even:ml-auto">
                  <span className="text-sm text-[var(--brand-gold)]">{item.year}</span>
                  <h3 className="mt-2 text-xl">{item.title}</h3>
                  <p className="mt-2 text-sm leading-8 text-white/75">{item.description}</p>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section-spacing page-shell space-y-12">
        <SectionIntro
          eyebrow="الخبرة"
          title="ركائز تميزنا التشغيلي"
          description="منهجية عمل متكاملة تضمن جودة التنفيذ واستقرار الأداء عبر مختلف أنواع الأصول."
        />
        <div className="grid gap-5 md:grid-cols-2">
          {expertisePillars.map((pillar, index) => (
            <FadeIn key={pillar.title} delay={index * 0.06}>
              <Card className="h-full">
                <CardTitle>{pillar.title}</CardTitle>
                <CardDescription>{pillar.text}</CardDescription>
              </Card>
            </FadeIn>
          ))}
        </div>
      </section>

      <section id="achievements" className="section-spacing page-shell space-y-12">
        <SectionIntro
          eyebrow="الإنجازات"
          title="نتائج قابلة للقياس"
          description="تعكس مؤشرات الأداء قدرة المجموعة على التسليم المستقر وإدارة المشاريع واسعة النطاق بكفاءة."
        />
        <div className="grid gap-5 sm:grid-cols-2">
          {achievements.map((item, index) => (
            <FadeIn key={item.label} delay={index * 0.06}>
              <Card>
                <CardTitle>{item.label}</CardTitle>
                <CardDescription className="mt-5 text-4xl font-medium tracking-[0.04em] text-white">
                  {item.value}
                </CardDescription>
              </Card>
            </FadeIn>
          ))}
        </div>
      </section>

      <section id="partners" className="section-spacing page-shell space-y-12">
        <SectionIntro
          eyebrow="الشركاء"
          title="شراكات تعزز الموثوقية"
          description="تعاون مؤسسي مع جهات معروفة بالكفاءة والحوكمة والالتزام المهني."
        />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {partners.map((partner, index) => (
            <FadeIn key={partner} delay={index * 0.05}>
              <div className="flex min-h-28 items-center justify-center border border-white/10 bg-[var(--surface)] px-4 text-center text-sm tracking-[0.06em] text-white/80">
                {partner}
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="section-spacing page-shell space-y-12">
        <SectionIntro
          eyebrow="الثقة"
          title="انطباعات تعكس الموثوقية"
          description="قراءات مهنية حول منهجية المجموعة في الانضباط والحوكمة وإدارة المشاريع."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {trustStatements.map((item, index) => (
            <FadeIn key={item.source} delay={index * 0.07}>
              <blockquote className="h-full border border-white/10 bg-white/[0.01] p-6">
                <p className="text-sm leading-8 text-white/80">
                  <span aria-hidden>« </span>
                  {item.quote}
                  <span aria-hidden> »</span>
                </p>
                <footer className="mt-4 text-xs text-[var(--brand-gold)]">{item.source}</footer>
              </blockquote>
            </FadeIn>
          ))}
        </div>
      </section>

      <section
        id="contact"
        className="section-spacing space-y-12 bg-[linear-gradient(180deg,rgba(7,11,20,0.98),rgba(6,12,24,1))]"
      >
        <div className="page-shell">
        <SectionIntro
          eyebrow="التواصل"
          title="مركز التواصل المؤسسي"
          description="للمراسلات الرسمية، الشراكات الاستراتيجية، والاستفسارات المرتبطة بالمشاريع وعمليات إدارة الأصول."
        />
        </div>
        <div className="page-shell mt-10 grid min-h-[68vh] gap-6 xl:grid-cols-12">
          <div className="xl:col-span-4">
            <FadeIn>
              <aside className="h-full space-y-4 border border-white/10 bg-white/[0.02] p-6 md:p-8">
                <h3 className="text-sm tracking-[0.1em] text-[var(--brand-gold)]">قنوات التواصل</h3>
                <div className="space-y-4 text-sm text-white/80">
                  <div>
                    <p className="text-white/55">البريد المؤسسي</p>
                    <p className="break-all">corporate@meridian-estates.com</p>
                  </div>
                  <div>
                    <p className="text-white/55">هاتف الإدارة العامة</p>
                    <p dir="ltr">+971 4 888 2400</p>
                  </div>
                  <div>
                    <p className="text-white/55">مكتب الشراكات</p>
                    <p dir="ltr">+971 4 888 2411</p>
                  </div>
                </div>

                <div className="border-t border-white/10 pt-4">
                  <h4 className="text-sm tracking-[0.1em] text-[var(--brand-gold)]">ساعات التواصل</h4>
                  <p className="mt-2 text-sm text-white/75">
                    الإثنين - الجمعة | 09:00 - 18:00
                  </p>
                  <p className="mt-1 text-sm text-white/75">السبت | 10:00 - 14:00</p>
                </div>

                <div className="border-t border-white/10 pt-4">
                  <h4 className="text-sm tracking-[0.1em] text-[var(--brand-gold)]">المقار الرئيسية</h4>
                  <ul className="mt-2 space-y-1 text-sm text-white/75">
                    <li>المقر الإقليمي - دبي</li>
                    <li>مكتب العمليات - الرياض</li>
                    <li>مكتب إدارة الأصول - الدوحة</li>
                  </ul>
                </div>
              </aside>
            </FadeIn>
          </div>

          <div className="xl:col-span-8">
            <FadeIn delay={0.08}>
              <form className="flex h-full flex-col gap-4 border border-white/10 bg-white/[0.02] p-6 md:p-8">
              <div className="grid gap-4 md:grid-cols-2">
                <input
                  type="text"
                  name="name"
                  placeholder="الاسم"
                  className={cn(
                    "border border-white/15 bg-transparent px-4 py-3 text-sm outline-none transition-colors placeholder:text-white/50",
                    "focus:border-[var(--brand-gold)]",
                  )}
                />
                <input
                  type="email"
                  name="email"
                  placeholder="البريد الإلكتروني"
                  className={cn(
                    "border border-white/15 bg-transparent px-4 py-3 text-sm outline-none transition-colors placeholder:text-white/50",
                    "focus:border-[var(--brand-gold)]",
                  )}
                />
              </div>
              <input
                type="text"
                name="subject"
                placeholder="موضوع الرسالة"
                className={cn(
                  "border border-white/15 bg-transparent px-4 py-3 text-sm outline-none transition-colors placeholder:text-white/50",
                  "focus:border-[var(--brand-gold)]",
                )}
              />
              <textarea
                name="message"
                placeholder="الرسالة"
                rows={9}
                className={cn(
                  "border border-white/15 bg-transparent px-4 py-3 text-sm outline-none transition-colors placeholder:text-white/50",
                  "focus:border-[var(--brand-gold)]",
                )}
              />
              <div className="grid gap-3 sm:grid-cols-3">
                {["مراسلة إدارية", "شراكة مؤسسية", "استفسار مشاريع"].map((tag) => (
                  <div
                    key={tag}
                    className="border border-white/10 px-3 py-2 text-center text-xs text-white/65"
                  >
                    {tag}
                  </div>
                ))}
              </div>
              <div className="pt-1">
                <button type="submit" className={buttonVariants()}>
                  إرسال الرسالة
                </button>
              </div>
              </form>
            </FadeIn>
          </div>
        </div>

        <FadeIn delay={0.12}>
          <div className="page-shell mt-6 grid gap-4 md:grid-cols-3">
            {[
              { title: "زمن الاستجابة", value: "خلال 24 ساعة عمل" },
              { title: "لغة المراسلات", value: "العربية / الإنجليزية" },
              { title: "أولوية المتابعة", value: "الملفات المؤسسية أولًا" },
            ].map((item) => (
              <div key={item.title} className="border border-white/10 bg-white/[0.01] p-5 text-center">
                <p className="text-xs text-[var(--brand-gold)]">{item.title}</p>
                <p className="mt-2 text-sm text-white/80">{item.value}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
