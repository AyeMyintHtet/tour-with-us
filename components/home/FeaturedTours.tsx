import { getLocale, getTranslations } from "next-intl/server";
import { Container } from "@/components/common/Container";
import { AnimatedGroup, AnimatedItem, AnimatedSection } from "@/components/common/Motion";
import { SectionHeader } from "@/components/common/SectionHeader";
import { TourCard } from "@/components/tours/TourCard";
import type { Tour } from "@/types/tour";

interface FeaturedToursProps {
  tours: Tour[];
}

export async function FeaturedTours({ tours }: FeaturedToursProps): Promise<React.ReactElement> {
  const locale = await getLocale();
  const t = await getTranslations("home.featured");
  const cardTranslations = await getTranslations("tourCard");
  const labels = {
    available: cardTranslations("available"),
    duration: cardTranslations("duration"),
    from: cardTranslations("from"),
    guests: cardTranslations("guests"),
    view: cardTranslations("view")
  };

  return (
    <AnimatedSection id="tours" className="bg-[var(--background)] py-20 md:py-28">
      <Container>
        <SectionHeader eyebrow={t("eyebrow")} title={t("title")} description={t("description")} />
        <AnimatedGroup className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {tours.map((tour) => (
            <AnimatedItem key={tour.id}>
              <TourCard tour={tour} locale={locale} labels={labels} />
            </AnimatedItem>
          ))}
        </AnimatedGroup>
      </Container>
    </AnimatedSection>
  );
}
