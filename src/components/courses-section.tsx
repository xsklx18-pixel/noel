"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { courses, type CourseLanguage } from "@/content/courses";
import { SectionHeading } from "@/components/section-heading";
import { FadeIn } from "@/components/fade-in";
import { cn } from "@/lib/utils";

export function CoursesSection() {
  const t = useTranslations("courses");
  const [active, setActive] = useState<CourseLanguage>("english");
  const course = courses.find((item) => item.id === active) ?? courses[0];

  return (
    <section id="courses" className="section-pad section-white">
      <SectionHeading title={t("title")} subtitle={t("subtitle")} />

      <FadeIn className="mx-auto mt-16 max-w-[680px] md:mt-20">
        <div
          role="tablist"
          aria-label={t("title")}
          className="flex flex-wrap justify-center gap-1 rounded-full bg-apple-gray p-1 sm:flex-nowrap"
        >
          {courses.map((item) => {
            const selected = item.id === active;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActive(item.id)}
                className={cn(
                  "min-h-10 flex-1 rounded-full px-3 py-2 text-[14px] font-semibold tracking-[-0.01em] transition-colors sm:px-4 sm:text-[15px]",
                  selected
                    ? "bg-white text-apple-black shadow-sm"
                    : "text-apple-muted hover:text-apple-black"
                )}
              >
                {t(`languages.${item.id}`)}
              </button>
            );
          })}
        </div>

        <div role="tabpanel" className="mt-12 text-center">
          <h3 className="text-[40px] font-semibold tracking-[-0.03em] text-apple-black sm:text-[48px]">
            {t(`languages.${course.id}`)}
          </h3>
          <p className="mx-auto mt-3 max-w-[420px] text-[17px] leading-snug text-apple-muted">
            {t(`tracks.${course.id}.focus`)}
          </p>

          <ul className="mx-auto mt-10 max-w-[440px] space-y-4 text-left">
            {course.levels.map((level) => (
              <li
                key={level.id}
                className="flex items-baseline justify-between gap-4 border-t border-black/[0.08] pt-4 first:border-t-0 first:pt-0"
              >
                <div className="min-w-0">
                  <p className="text-[17px] font-semibold tracking-[-0.01em] text-apple-black">
                    {t(`tracks.${course.id}.${level.levelKey}.name`)}
                    {level.comingSoon ? (
                      <span className="ml-2 text-[12px] font-medium uppercase tracking-[0.06em] text-apple-muted">
                        {t("comingSoon")}
                      </span>
                    ) : null}
                  </p>
                  <p className="mt-1 text-[15px] leading-snug text-apple-muted">
                    {t(`tracks.${course.id}.${level.levelKey}.blurb`)}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </FadeIn>
    </section>
  );
}
