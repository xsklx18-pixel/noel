import { useTranslations } from "next-intl";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SectionHeading } from "@/components/section-heading";
import { FadeIn } from "@/components/fade-in";

const FAQ_KEYS = ["1", "2", "3", "4", "5", "6"] as const;

export function FaqSection() {
  const t = useTranslations("faq");

  return (
    <section id="faq" className="section-pad section-white">
      <SectionHeading title={t("title")} subtitle={t("subtitle")} />
      <FadeIn className="mx-auto mt-16 max-w-[680px] md:mt-20">
        <Accordion type="single" collapsible className="w-full">
          {FAQ_KEYS.map((key) => (
            <AccordionItem
              key={key}
              value={key}
              className="border-black/[0.08]"
            >
              <AccordionTrigger className="py-6 text-left text-[19px] font-semibold tracking-[-0.01em] text-apple-black hover:no-underline sm:text-[21px]">
                {t(`items.${key}.q`)}
              </AccordionTrigger>
              <AccordionContent className="pb-6 text-[17px] leading-snug text-apple-muted">
                {t(`items.${key}.a`)}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </FadeIn>
    </section>
  );
}
