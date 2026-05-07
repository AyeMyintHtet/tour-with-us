import { CheckCircle2 } from "lucide-react";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/common/Container";
import { AnimatedGroup, AnimatedImageFrame, AnimatedItem, AnimatedSection } from "@/components/common/Motion";
import { blurDataUrl } from "@/lib/images";

interface ServiceItem {
  title: string;
  description: string;
}

export async function ServicesSection(): Promise<React.ReactElement> {
  const t = await getTranslations("home.services");
  const items = t.raw("items") as ServiceItem[];

  return (
    <AnimatedSection id="services" className="sharp-section bg-[var(--linen)] py-24 md:py-32">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
          <AnimatedImageFrame className="relative aspect-[4/5] overflow-hidden rounded-[8px] bg-[var(--forest)] lg:aspect-[5/6]">
            <Image
              src="https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1500&q=85"
              alt={t("imageAlt")}
              fill
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="object-cover"
              placeholder="blur"
              blurDataURL={blurDataUrl}
            />
          </AnimatedImageFrame>
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.32em] text-[var(--clay)]">{t("eyebrow")}</p>
            <h2 className="font-display text-4xl leading-tight text-[var(--forest)] text-balance md:text-6xl">{t("title")}</h2>
            <p className="mt-6 text-base leading-8 text-[var(--muted)] md:text-lg">{t("description")}</p>
            <AnimatedGroup className="mt-10 grid gap-6">
              {items.map((item) => (
                <AnimatedItem key={item.title}>
                  <div className="grid grid-cols-[auto_1fr] gap-4 border-t border-black/10 pt-6">
                    <CheckCircle2 aria-hidden="true" className="mt-1 size-5 text-[var(--gold)]" />
                    <div>
                      <h3 className="text-lg font-semibold text-[var(--forest)]">{item.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-[var(--muted)]">{item.description}</p>
                    </div>
                  </div>
                </AnimatedItem>
              ))}
            </AnimatedGroup>
          </div>
        </div>
      </Container>
    </AnimatedSection>
  );
}
