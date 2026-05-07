import { CalendarDays, Compass, MessagesSquare } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/common/Container";
import { AnimatedGroup, AnimatedItem, AnimatedSection } from "@/components/common/Motion";
import { SectionHeader } from "@/components/common/SectionHeader";

interface ProcessStep {
  title: string;
  description: string;
}

const processIcons = [Compass, CalendarDays, MessagesSquare];

export async function ProcessSection(): Promise<React.ReactElement> {
  const t = await getTranslations("home.process");
  const steps = t.raw("steps") as ProcessStep[];

  return (
    <AnimatedSection id="process" className="bg-[var(--background)] py-20 md:py-28">
      <Container>
        <SectionHeader eyebrow={t("eyebrow")} title={t("title")} description={t("description")} align="center" />
        <AnimatedGroup className="mt-12 grid gap-5 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = processIcons[index] ?? Compass;

            return (
              <AnimatedItem key={step.title}>
                <article className="rounded-[8px] border border-black/10 bg-white p-6 shadow-[0_18px_60px_rgba(33,36,28,0.06)]">
                  <div className="grid size-12 place-items-center rounded-full bg-[var(--linen)] text-[var(--clay)]">
                    <Icon aria-hidden="true" className="size-5" />
                  </div>
                  <h3 className="mt-8 font-display text-3xl text-[var(--forest)]">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{step.description}</p>
                </article>
              </AnimatedItem>
            );
          })}
        </AnimatedGroup>
      </Container>
    </AnimatedSection>
  );
}
