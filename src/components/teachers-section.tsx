import Image from "next/image";
import { useTranslations } from "next-intl";
import { teachers } from "@/content/teachers";
import { SectionHeading } from "@/components/section-heading";
import { FadeIn } from "@/components/fade-in";

export function TeachersSection() {
  const t = useTranslations("teachers");
  const tc = useTranslations("courses.languages");

  return (
    <section id="teachers" className="section-pad section-light">
      <SectionHeading title={t("title")} subtitle={t("subtitle")} />
      <div className="mx-auto mt-20 grid max-w-[980px] gap-12 sm:grid-cols-2 md:mt-24 lg:grid-cols-4 lg:gap-8">
        {teachers.map((teacher, index) => (
          <FadeIn key={teacher.id} delayMs={index * 80}>
            <article className="text-center">
              <div className="relative mx-auto aspect-square w-full max-w-[240px] overflow-hidden rounded-[28px] bg-[#e8e8ed]">
                <Image
                  src={teacher.photo}
                  alt={t(teacher.nameKey)}
                  fill
                  className="object-cover"
                  sizes="240px"
                />
              </div>
              <h3 className="mt-6 text-[24px] font-semibold tracking-[-0.02em] text-apple-black">
                {t(teacher.nameKey)}
              </h3>
              <p className="mt-1 text-[14px] text-apple-blue">
                {teacher.languages.map((lang) => tc(lang)).join(" · ")}
              </p>
              <p className="mx-auto mt-3 max-w-[220px] text-[14px] leading-snug text-apple-muted">
                {t(teacher.bioKey)}
              </p>
            </article>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
