import { ArrowRight, Mail } from "lucide-react";
import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { Container } from "@/components/common/Container";
import { AnimatedSection } from "@/components/common/Motion";

export async function CtaSection(): Promise<React.ReactElement> {
  const locale = await getLocale();
  const t = await getTranslations("home.cta");

  return (
    <AnimatedSection className="sharp-section-top bg-[var(--forest)] py-24 text-white md:py-32">
      <Container>
        <div className="grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
          <div className="max-w-4xl">
            <h2 className="font-display text-4xl leading-tight text-balance md:text-6xl">{t("title")}</h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-white/68">{t("description")}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
            <Link
              href={`/${locale}#tours`}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[var(--forest)] transition hover:bg-[var(--gold)]"
            >
              {t("primaryAction")}
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
            <Link
              href={`/${locale}#contact`}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/28 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              <Mail aria-hidden="true" className="size-4" />
              {t("secondaryAction")}
            </Link>
          </div>
        </div>
      </Container>
    </AnimatedSection>
  );
}
