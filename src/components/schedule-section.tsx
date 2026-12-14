import { useTranslations } from "next-intl";
import { scheduleSlots } from "@/content/schedule";
import { convertFromMoscow } from "@/lib/timezone";
import { SectionHeading } from "@/components/section-heading";
import { FadeIn } from "@/components/fade-in";

export function ScheduleSection() {
  const t = useTranslations("schedule");
  const tc = useTranslations("courses");

  return (
    <section id="schedule" className="section-pad section-white">
      <SectionHeading title={t("title")} subtitle={t("subtitle")} />
      <FadeIn className="mx-auto mt-20 max-w-[980px] md:mt-24">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-[17px]">
            <thead>
              <tr className="text-[12px] font-semibold uppercase tracking-[0.06em] text-apple-muted">
                <th className="pb-5 font-semibold">{t("columns.group")}</th>
                <th className="pb-5 font-semibold">{t("columns.moscow")}</th>
                <th className="pb-5 font-semibold">{t("columns.seoul")}</th>
                <th className="pb-5 font-semibold">{t("columns.utc")}</th>
              </tr>
            </thead>
            <tbody>
              {scheduleSlots.map((slot) => {
                const times = convertFromMoscow(slot.moscowTime);
                const languageLabel =
                  slot.language === "any"
                    ? t("anyLanguage")
                    : `${tc(`languages.${slot.language}`)} · ${tc(`tracks.${slot.language}.${slot.level}.name`)}`;

                return (
                  <tr key={slot.id} className="border-t border-black/[0.08]">
                    <td className="py-5 align-top">
                      <div className="font-semibold tracking-[-0.01em] text-apple-black">
                        {languageLabel}
                      </div>
                      <div className="mt-1 text-[14px] text-apple-muted">
                        {t(`days.${slot.dayKey}`)}
                      </div>
                    </td>
                    <td className="py-5 tabular-nums text-apple-black/80">
                      {times.moscow}
                    </td>
                    <td className="py-5 tabular-nums text-apple-black/80">
                      {times.seoul}
                    </td>
                    <td className="py-5 tabular-nums text-apple-black/80">
                      {times.utc}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-8 text-center text-[14px] text-apple-muted">{t("note")}</p>
      </FadeIn>
    </section>
  );
}
