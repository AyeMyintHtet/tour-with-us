import { MapPin } from "lucide-react";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/common/Container";
import { AnimatedGroup, AnimatedImageFrame, AnimatedItem, AnimatedSection } from "@/components/common/Motion";
import { blurDataUrl } from "@/lib/images";
import type { Tour } from "@/types/tour";

interface VisualStorySectionProps {
  tours: Tour[];
}

export async function VisualStorySection({ tours }: VisualStorySectionProps): Promise<React.ReactElement | null> {
  const t = await getTranslations("home.visualStory");
  const storyTours = tours.slice(0, 3);

  if (storyTours.length === 0) {
    return null;
  }

  return (
    <AnimatedSection className="sharp-section bg-[var(--linen)] py-24 md:py-32">
      <Container>
        <div className="grid gap-8 md:grid-cols-[0.85fr_1.15fr] md:items-end">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.32em] text-[var(--clay)]">{t("eyebrow")}</p>
            <h2 className="font-display text-4xl leading-tight text-[var(--forest)] text-balance md:text-6xl">{t("title")}</h2>
          </div>
          <p className="text-base leading-8 text-[var(--muted)] md:text-lg">{t("description")}</p>
        </div>

        <AnimatedGroup className="mt-12 grid gap-5 md:grid-cols-3 md:items-start">
          {storyTours.map((tour, index) => {
            const coverImage = tour.images[0];

            return (
              <AnimatedItem key={tour.id} className={index === 1 ? "md:mt-10" : undefined}>
                <AnimatedImageFrame className="relative aspect-[3/4] overflow-hidden rounded-[8px] bg-[var(--forest)]">
                  <Image
                    src={coverImage.url}
                    alt={coverImage.alt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover"
                    placeholder="blur"
                    blurDataURL={blurDataUrl}
                  />
                </AnimatedImageFrame>
                <div className="mt-4 flex items-start gap-3">
                  <MapPin aria-hidden="true" className="mt-1 size-4 shrink-0 text-[var(--clay)]" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.22em] text-[var(--muted)]">{tour.location}</p>
                    <h3 className="mt-2 font-display text-2xl leading-tight text-[var(--forest)]">{tour.title}</h3>
                  </div>
                </div>
              </AnimatedItem>
            );
          })}
        </AnimatedGroup>
      </Container>
    </AnimatedSection>
  );
}
