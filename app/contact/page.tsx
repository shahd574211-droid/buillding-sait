import { SectionIntro } from "@/components/section-intro";
import { Button } from "@/components/ui/button";

export default function ContactPage() {
  return (
    <div className="section-spacing page-shell space-y-14">
      <SectionIntro
        eyebrow="التواصل"
        title="تواصل مع فريقنا"
        description="للمراسلات المؤسسية والتواصل المتعلق بالمشاريع."
      />

      <form className="mx-auto flex w-full max-w-2xl flex-col gap-4 border border-white/10 bg-white/[0.01] p-6 md:p-8">
        <input
          type="text"
          name="name"
          placeholder="الاسم"
          className="border border-white/15 bg-transparent px-4 py-3 text-sm outline-none transition-colors placeholder:text-white/50 focus:border-[var(--brand-gold)]"
        />
        <input
          type="email"
          name="email"
          placeholder="البريد الإلكتروني"
          className="border border-white/15 bg-transparent px-4 py-3 text-sm outline-none transition-colors placeholder:text-white/50 focus:border-[var(--brand-gold)]"
        />
        <textarea
          name="message"
          placeholder="الرسالة"
          rows={6}
          className="border border-white/15 bg-transparent px-4 py-3 text-sm outline-none transition-colors placeholder:text-white/50 focus:border-[var(--brand-gold)]"
        />
        <div className="pt-1">
          <Button type="submit">إرسال الرسالة</Button>
        </div>
      </form>
    </div>
  );
}
