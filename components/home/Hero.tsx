import { ArrowRight, CalendarCheck, ShieldCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { Container } from "@/components/common/Container";
import { AnimatedHeroBackdrop } from "@/components/common/Motion";
import { blurDataUrl } from "@/lib/images";
import type { Tour } from "@/types/tour";

interface HeroProps {
  featuredTour: Tour | null;
}

export async function Hero({ featuredTour }: HeroProps): Promise<React.ReactElement> {
  const t = await getTranslations("home.hero");
  const locale = await getLocale();
  const heroImage = featuredTour?.images[0] ?? {
    url: "https://images.unsplash.com/photo-1747447724564-ee7bc64606f2?auto=format&fit=crop&w=1800&q=85",
    alt: "Luxury yacht cruising through clear turquoise water near Phuket"
  };

  return (
    <section className="sharp-section-bottom relative min-h-[88svh] overflow-hidden bg-[var(--forest)] text-white">
      <AnimatedHeroBackdrop>
        <Image
          src={heroImage.url}
          alt={heroImage.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
          placeholder="blur"
          blurDataURL={blurDataUrl}
        />
      </AnimatedHeroBackdrop>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(18,24,20,0.88),rgba(18,24,20,0.46)_48%,rgba(18,24,20,0.18))]" />
      <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[var(--background)] to-transparent" />
      <Container className="relative z-10 flex min-h-[88svh] flex-col justify-end pb-16 pt-32">
        <div className="max-w-4xl">
          <p className="text-xs font-semibold uppercase tracking-[0.38em] text-[var(--gold)]">{t("eyebrow")}</p>
          <h1 className="mt-5 font-display text-5xl leading-[0.98] text-balance md:text-7xl lg:text-8xl">{t("title")}</h1>
          <p className="mt-7 max-w-2xl text-base leading-8 text-white/76 md:text-lg">{t("description")}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href={`/${locale}#tours`}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[var(--forest)] transition hover:bg-[var(--gold)]"
            >
              {t("primaryAction")}
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
            <Link
              href={`/${locale}#contact`}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/32 px-6 py-3 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10"
            >
              {t("secondaryAction")}
            </Link>
          </div>
        </div>
        <div className="mt-12 grid max-w-3xl gap-3 sm:grid-cols-2">
          <div className="flex items-center gap-3 border-l border-white/24 pl-4 text-sm text-white/78">
            <CalendarCheck aria-hidden="true" className="size-5 text-[var(--gold)]" />
            {t("availability")}
          </div>
          <div className="flex items-center gap-3 border-l border-white/24 pl-4 text-sm text-white/78">
            <ShieldCheck aria-hidden="true" className="size-5 text-[var(--gold)]" />
            {t("response")}
          </div>
        </div>
      </Container>
    </section>
  );
}
