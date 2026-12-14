import { useTranslations } from "next-intl";
import { scheduleSlots } from "@/content/schedule";
import { convertFromMoscow } from "@/lib/timezone";
import { SectionHeading } from "@/components/section-heading";
import { FadeIn } from "@/components/fade-in";

export function ScheduleSection() {
  const t = useTranslations("schedule");
  const tc = useTranslations("courses");

  return (
    <section id="schedule" className="section-pad bg-cream">
      <SectionHeading title={t("title")} subtitle={t("subtitle")} />
      <FadeIn className="mx-auto mt-12 max-w-6xl">
        <div className="overflow-hidden rounded-2xl border border-midnight/5 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-midnight text-cream">
                <tr>
                  <th className="px-4 py-3 font-medium">{t("columns.group")}</th>
                  <th className="px-4 py-3 font-medium">{t("columns.moscow")}</th>
                  <th className="px-4 py-3 font-medium">{t("columns.seoul")}</th>
                  <th className="px-4 py-3 font-medium">{t("columns.utc")}</th>
                </tr>
              </thead>
              <tbody>
                {scheduleSlots.map((slot) => {
                  const times = convertFromMoscow(slot.moscowTime);
                  const languageLabel =
                    slot.language === "any"
                      ? t("anyLanguage")
                      : `${tc(`languages.${slot.language}`)} · ${tc(`levels.${slot.level}`)}`;

                  return (
                    <tr
                      key={slot.id}
                      className="border-t border-midnight/5 odd:bg-cream/40"
                    >
                      <td className="px-4 py-3">
                        <div className="font-medium text-midnight">
                          {languageLabel}
                        </div>
                        <div className="text-xs text-midnight/60">
                          {t(`days.${slot.dayKey}`)}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-midnight/80">{times.moscow}</td>
                      <td className="px-4 py-3 text-midnight/80">{times.seoul}</td>
                      <td className="px-4 py-3 text-midnight/80">{times.utc}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
        <p className="mt-3 text-center text-xs text-midnight/55">{t("note")}</p>
      </FadeIn>
    </section>
  );
}
