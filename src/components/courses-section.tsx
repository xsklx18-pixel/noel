import { useTranslations } from "next-intl";
import { courses } from "@/content/courses";
import { SectionHeading } from "@/components/section-heading";
import { FadeIn } from "@/components/fade-in";
import { cn } from "@/lib/utils";

export function CoursesSection() {
  const t = useTranslations("courses");

  return (
    <section id="courses" className="section-pad bg-cream">
      <SectionHeading title={t("title")} subtitle={t("subtitle")} />
      <div className="mx-auto mt-12 grid max-w-6xl gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {courses.map((course, index) => (
          <FadeIn key={course.id} delayMs={index * 80}>
            <article
              className={cn(
                "flex h-full flex-col rounded-2xl border p-5 shadow-sm",
                course.accentClass
              )}
            >
              <div
                className="mb-3 h-1.5 w-12 rounded-full"
                style={{ backgroundColor: course.accentHex }}
              />
              <h3 className="font-display text-2xl font-semibold text-midnight">
                {t(`languages.${course.id}`)}
              </h3>
              <ul className="mt-4 space-y-2">
                {course.levels.map((level) => (
                  <li
                    key={level.id}
                    className="flex items-start justify-between gap-2 rounded-lg bg-white/70 px-3 py-2 text-sm"
                  >
                    <span className="text-midnight">
                      {level.comingSoon
                        ? t(`prepHint.${course.id}`)
                        : t(`levels.${level.levelKey}`)}
                    </span>
                    {level.comingSoon ? (
                      <span className="shrink-0 rounded-md bg-midnight/5 px-2 py-0.5 text-xs text-midnight/60">
                        {t("comingSoon")}
                      </span>
                    ) : null}
                  </li>
                ))}
              </ul>
            </article>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
