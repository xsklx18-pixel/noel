import { useTranslations } from "next-intl";
import { courses } from "@/content/courses";
import { SectionHeading } from "@/components/section-heading";
import { FadeIn } from "@/components/fade-in";

export function CoursesSection() {
  const t = useTranslations("courses");

  return (
    <section id="courses" className="section-pad section-white">
      <SectionHeading title={t("title")} subtitle={t("subtitle")} />
      <div className="mx-auto mt-20 grid max-w-[980px] gap-y-16 sm:grid-cols-2 sm:gap-x-12 md:mt-24 lg:grid-cols-4 lg:gap-x-8">
        {courses.map((course, index) => (
          <FadeIn key={course.id} delayMs={index * 80}>
            <article className="text-center">
              <p
                className="text-[14px] font-semibold tracking-[0.04em]"
                style={{ color: course.accentHex }}
              >
                {t(`languages.${course.id}`).toUpperCase()}
              </p>
              <h3 className="mt-3 text-[28px] font-semibold tracking-[-0.02em] text-apple-black">
                {t(`languages.${course.id}`)}
              </h3>
              <ul className="mt-6 space-y-5 text-left sm:text-center">
                {course.levels.map((level) => (
                  <li key={level.id}>
                    <p className="text-[17px] font-semibold tracking-[-0.01em] text-apple-black">
                      {t(`tracks.${course.id}.${level.levelKey}.name`)}
                    </p>
                    <p className="mt-1 text-[15px] leading-snug text-apple-muted">
                      {t(`tracks.${course.id}.${level.levelKey}.blurb`)}
                    </p>
                    {level.comingSoon ? (
                      <p className="mt-1.5 text-[12px] uppercase tracking-[0.08em] text-apple-muted">
                        {t("comingSoon")}
                      </p>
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
