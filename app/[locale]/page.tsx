import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { CtaSection } from "@/components/home/CtaSection";
import { FeaturedTours } from "@/components/home/FeaturedTours";
import { Hero } from "@/components/home/Hero";
import { ProcessSection } from "@/components/home/ProcessSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { TrustBar } from "@/components/home/TrustBar";
import { VisualStorySection } from "@/components/home/VisualStorySection";
import { fetchApi } from "@/lib/server-api";
import type { Tour } from "@/types/tour";

export const dynamic = "force-dynamic";

interface HomePageProps {
  params: Promise<{
    locale: string;
  }>;
}

export async function generateMetadata({ params }: HomePageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata.home" });

  return {
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: `/${locale}`
    }
  };
}

export default async function HomePage(): Promise<React.ReactElement> {
  const toursResponse = await fetchApi<Tour[]>("/api/tours");
  const tours = toursResponse.success && toursResponse.data ? toursResponse.data : [];

  return (
    <main>
      <Hero featuredTour={tours[0] ?? null} />
      <TrustBar />
      <FeaturedTours tours={tours} />
      <ServicesSection />
      <ProcessSection />
      <VisualStorySection tours={tours} />
      <CtaSection />
    </main>
  );
}
