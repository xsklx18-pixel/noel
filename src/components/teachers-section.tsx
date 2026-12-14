import Image from "next/image";
import { useTranslations } from "next-intl";
import { teachers } from "@/content/teachers";
import { SectionHeading } from "@/components/section-heading";
import { FadeIn } from "@/components/fade-in";

export function TeachersSection() {
  const t = useTranslations("teachers");
  const tc = useTranslations("courses.languages");

  return (
    <section id="teachers" className="section-pad bg-cream">
      <SectionHeading title={t("title")} subtitle={t("subtitle")} />
      <div className="mx-auto mt-12 grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {teachers.map((teacher, index) => (
          <FadeIn key={teacher.id} delayMs={index * 80}>
            <article className="h-full overflow-hidden rounded-2xl border border-midnight/5 bg-white shadow-sm">
              <div className="relative aspect-[4/5] bg-violet-magic/10">
                <Image
                  src={teacher.photo}
                  alt={t(teacher.nameKey)}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 25vw"
                />
              </div>
              <div className="p-5">
                <h3 className="font-display text-xl font-semibold text-midnight">
                  {t(teacher.nameKey)}
                </h3>
                <p className="mt-1 text-xs font-medium uppercase tracking-wide text-violet-magic">
                  {teacher.languages.map((lang) => tc(lang)).join(" · ")}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-midnight/70">
                  {t(teacher.bioKey)}
                </p>
              </div>
            </article>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
