import { FadeIn } from "@/components/fade-in";
import { SectionIntro } from "@/components/section-intro";
import { Carousel } from "@/components/ui/carousel";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { projects } from "@/lib/site-data";

export default function ProjectsPage() {
  return (
    <div className="section-spacing page-shell space-y-14">
      <SectionIntro
        eyebrow="المشاريع"
        title="مشاريع مبنية لقيمة مستدامة"
        description="محفظة عقارية تعكس مواقع استراتيجية وتنفيذًا منضبطًا وأداءً تشغيليًا مستقرًا."
      />

      <div className="grid gap-10">
        {projects.map((project, index) => (
          <FadeIn key={project.id} delay={index * 0.08}>
            <article className="grid gap-6 border border-white/10 bg-white/[0.01] p-4 md:grid-cols-2 md:p-6">
              <Carousel images={project.images} title={project.name} />
              <div className="flex flex-col justify-between gap-5">
                <div className="space-y-4">
                  <h2 className="font-serif text-2xl md:text-3xl">{project.name}</h2>
                  <p className="text-sm leading-8 text-white/75">{project.description}</p>
                </div>
                <div className="space-y-1 text-xs tracking-[0.1em] text-white/65">
                  <p>{project.location}</p>
                  <p>سنة الإنجاز: {project.completionYear}</p>
                </div>
                <Dialog>
                  <DialogTrigger className="w-fit border border-white/20 px-4 py-2 text-xs tracking-[0.1em] text-white/85 transition-colors hover:text-[var(--brand-gold)]">
                    عرض الملخص
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>{project.name}</DialogTitle>
                      <DialogDescription>
                        {project.location} | {project.completionYear}
                      </DialogDescription>
                    </DialogHeader>
                    <p className="mt-4 text-sm leading-8 text-white/80">
                      {project.description}
                    </p>
                  </DialogContent>
                </Dialog>
              </div>
            </article>
          </FadeIn>
        ))}
      </div>
    </div>
  );
}
