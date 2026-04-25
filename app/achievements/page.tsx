import { FadeIn } from "@/components/fade-in";
import { SectionIntro } from "@/components/section-intro";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { achievements } from "@/lib/site-data";

export default function AchievementsPage() {
  return (
    <div className="section-spacing page-shell space-y-14">
      <SectionIntro
        eyebrow="الإنجازات"
        title="أداء مدعوم بنتائج طويلة الأمد"
        description="تعكس مؤشراتنا القدرة على التسليم المستمر عبر أسواق معقدة وعمليات واسعة النطاق."
      />

      <div className="grid gap-5 sm:grid-cols-2">
        {achievements.map((item, index) => (
          <FadeIn key={item.label} delay={index * 0.07}>
            <Card>
              <CardTitle>{item.label}</CardTitle>
              <CardDescription className="mt-5 text-4xl font-medium tracking-[0.04em] text-white">
                {item.value}
              </CardDescription>
            </Card>
          </FadeIn>
        ))}
      </div>
    </div>
  );
}
