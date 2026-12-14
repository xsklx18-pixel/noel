"use client";

import { FormEvent, useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { scheduleSlots } from "@/content/schedule";
import { convertFromMoscow } from "@/lib/timezone";
import { siteConfig } from "@/content/courses";
import { SectionHeading } from "@/components/section-heading";
import { FadeIn } from "@/components/fade-in";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type Status = "idle" | "submitting" | "success" | "error" | "config";

export function TrialForm() {
  const t = useTranslations("trial");
  const ts = useTranslations("schedule");
  const tc = useTranslations("courses");
  const locale = useLocale();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [nativeLanguage, setNativeLanguage] = useState("russian");
  const [learnLanguage, setLearnLanguage] = useState("english");
  const [preferredSlot, setPreferredSlot] = useState(scheduleSlots[0]?.id ?? "");
  const [messenger, setMessenger] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const slotLabels = useMemo(() => {
    return Object.fromEntries(
      scheduleSlots.map((slot) => {
        const times = convertFromMoscow(slot.moscowTime);
        const languageLabel =
          slot.language === "any"
            ? ts("anyLanguage")
            : `${tc(`languages.${slot.language}`)} · ${tc(`levels.${slot.level}`)}`;
        return [
          slot.id,
          `${ts(`days.${slot.dayKey}`)} · ${languageLabel} · MSK ${times.moscow}`,
        ];
      })
    );
  }, [tc, ts]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");

    try {
      const response = await fetch("/api/trial", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          nativeLanguage,
          learnLanguage,
          preferredSlot,
          messenger: messenger || undefined,
          locale,
        }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        code?: string;
      };

      if (response.status === 503 || payload.code === "CONFIG_MISSING") {
        setStatus("config");
        return;
      }

      if (!response.ok || !payload.ok) {
        setStatus("error");
        return;
      }

      setStatus("success");
      setName("");
      setEmail("");
      setMessenger("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="trial" className="section-pad night-sky text-cream">
      <SectionHeading light title={t("title")} subtitle={t("subtitle")} />
      <FadeIn className="mx-auto mt-10 max-w-xl">
        <form
          onSubmit={onSubmit}
          className="space-y-4 rounded-2xl border border-white/10 bg-white/95 p-6 text-midnight shadow-glow sm:p-8"
        >
          <div className="space-y-2">
            <Label htmlFor="name">{t("fields.name")}</Label>
            <Input
              id="name"
              name="name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">{t("fields.email")}</Label>
            <Input
              id="email"
              name="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />
          </div>

          <div className="space-y-2">
            <Label>{t("fields.nativeLanguage")}</Label>
            <Select value={nativeLanguage} onValueChange={setNativeLanguage}>
              <SelectTrigger aria-label={t("fields.nativeLanguage")}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="russian">{t("nativeOptions.russian")}</SelectItem>
                <SelectItem value="korean">{t("nativeOptions.korean")}</SelectItem>
                <SelectItem value="other">{t("nativeOptions.other")}</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>{t("fields.language")}</Label>
            <Select value={learnLanguage} onValueChange={setLearnLanguage}>
              <SelectTrigger aria-label={t("fields.language")}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="english">{tc("languages.english")}</SelectItem>
                <SelectItem value="japanese">{tc("languages.japanese")}</SelectItem>
                <SelectItem value="korean">{tc("languages.korean")}</SelectItem>
                <SelectItem value="chinese">{tc("languages.chinese")}</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>{t("fields.preferredSlot")}</Label>
            <Select value={preferredSlot} onValueChange={setPreferredSlot}>
              <SelectTrigger aria-label={t("fields.preferredSlot")}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {scheduleSlots.map((slot) => (
                  <SelectItem key={slot.id} value={slot.id}>
                    {slotLabels[slot.id]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="messenger">{t("fields.messenger")}</Label>
            <Input
              id="messenger"
              name="messenger"
              value={messenger}
              onChange={(e) => setMessenger(e.target.value)}
              placeholder="@username"
            />
          </div>

          <Button
            type="submit"
            disabled={status === "submitting"}
            className="w-full bg-gold-sparkle text-midnight hover:bg-gold-sparkle/90 hover:shadow-glow-gold"
          >
            {status === "submitting" ? t("submitting") : t("submit")}
          </Button>

          {status === "success" ? (
            <p className="text-sm text-violet-magic" role="status">
              {t("success")}
            </p>
          ) : null}
          {status === "error" ? (
            <p className="text-sm text-destructive" role="alert">
              {t("error")}
            </p>
          ) : null}
          {status === "config" ? (
            <p className="text-sm text-midnight/70" role="status">
              {t("configMissing", { email: siteConfig.contactEmail })}
            </p>
          ) : null}
        </form>
      </FadeIn>
    </section>
  );
}
