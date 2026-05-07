import { ArrowLeft, CalendarDays, Check, Clock, MapPin, Route, ShieldCheck, Users } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { Container } from "@/components/common/Container";
import { AnimatedGroup, AnimatedHeroBackdrop, AnimatedImageFrame, AnimatedItem, AnimatedSection } from "@/components/common/Motion";
import { BookingPanel } from "@/components/tours/BookingPanel";
import { blurDataUrl } from "@/lib/images";
import { fetchApi } from "@/lib/server-api";
import { formatPrice } from "@/lib/site";
import type { Tour } from "@/types/tour";

export const dynamic = "force-dynamic";

interface TourPageProps {
  params: Promise<{
    locale: string;
    slug: string;
  }>;
}

async function getTour(slug: string): Promise<Tour | null> {
  const response = await fetchApi<Tour>(`/api/tours/${slug}`);

  return response.success && response.data ? response.data : null;
}

export async function generateMetadata({ params }: TourPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const tour = await getTour(slug);
  const t = await getTranslations({ locale, namespace: "metadata.tour" });

  if (!tour) {
    return {
      title: t("suffix"),
      description: t("descriptionFallback")
    };
  }

  const coverImage = tour.images[0];

  return {
    title: `${tour.title} | ${t("suffix")}`,
    description: tour.description,
    alternates: {
      canonical: `/${locale}/tours/${tour.slug}`
    },
    openGraph: {
      title: tour.title,
      description: tour.description,
      images: [
        {
          url: coverImage.url,
          width: 1600,
          height: 900,
          alt: coverImage.alt
        }
      ]
    }
  };
}

export default async function TourPage({ params }: TourPageProps): Promise<React.ReactElement> {
  const { locale, slug } = await params;
  const tour = await getTour(slug);
  const t = await getTranslations("tourDetail");

  if (!tour) {
    notFound();
  }

  const coverImage = tour.images[0];
  const detailImage = tour.images[1] ?? coverImage;
  const planningImage = tour.images[2] ?? detailImage;
  const availabilityStatus = tour.availabilityLabel ?? t("available");

  return (
    <main className="bg-[var(--background)]">
      <section className="sharp-section-bottom relative min-h-[72svh] overflow-hidden bg-[var(--forest)] pt-28 text-white">
        <AnimatedHeroBackdrop>
          <Image
            src={coverImage.url}
            alt={coverImage.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
            placeholder="blur"
            blurDataURL={blurDataUrl}
          />
        </AnimatedHeroBackdrop>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(18,24,20,0.9),rgba(18,24,20,0.48)_55%,rgba(18,24,20,0.22))]" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[var(--background)] to-transparent" />
        <Container className="relative z-10 flex min-h-[62svh] flex-col justify-end pb-14">
          <Link href={`/${locale}#tours`} className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-white/78 hover:text-white">
            <ArrowLeft aria-hidden="true" className="size-4" />
            {t("back")}
          </Link>
          <div className="max-w-4xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.34em] text-[var(--gold)]">{tour.location}</p>
            <h1 className="font-display text-5xl leading-[1] text-balance md:text-7xl">{tour.title}</h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-white/76 md:text-lg">{tour.description}</p>
          </div>
        </Container>
      </section>

      <Container className="py-16 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[1fr_390px] lg:items-start">
          <div>
            <AnimatedGroup className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
              <AnimatedItem>
                <div className="rounded-[8px] border border-black/10 bg-white p-5">
                  <MapPin aria-hidden="true" className="size-5 text-[var(--clay)]" />
                  <p className="mt-4 text-xs uppercase tracking-[0.22em] text-[var(--muted)]">{t("overview")}</p>
                  <p className="mt-2 font-semibold text-[var(--forest)]">{tour.location}</p>
                </div>
              </AnimatedItem>
              <AnimatedItem>
                <div className="rounded-[8px] border border-black/10 bg-white p-5">
                  <Clock aria-hidden="true" className="size-5 text-[var(--clay)]" />
                  <p className="mt-4 text-xs uppercase tracking-[0.22em] text-[var(--muted)]">{t("duration")}</p>
                  <p className="mt-2 font-semibold text-[var(--forest)]">{tour.duration}</p>
                </div>
              </AnimatedItem>
              <AnimatedItem>
                <div className="rounded-[8px] border border-black/10 bg-white p-5">
                  <Users aria-hidden="true" className="size-5 text-[var(--clay)]" />
                  <p className="mt-4 text-xs uppercase tracking-[0.22em] text-[var(--muted)]">{t("capacity")}</p>
                  <p className="mt-2 font-semibold text-[var(--forest)]">{tour.maxCapacity}</p>
                </div>
              </AnimatedItem>
              <AnimatedItem>
                <div className="rounded-[8px] border border-black/10 bg-white p-5">
                  <Check aria-hidden="true" className="size-5 text-[var(--clay)]" />
                  <p className="mt-4 text-xs uppercase tracking-[0.22em] text-[var(--muted)]">{t("startingPrice")}</p>
                  <p className="mt-2 font-semibold text-[var(--forest)]">{formatPrice(tour.price, tour.currency)}</p>
                </div>
              </AnimatedItem>
              <AnimatedItem>
                <div className="rounded-[8px] border border-black/10 bg-white p-5">
                  <CalendarDays aria-hidden="true" className="size-5 text-[var(--clay)]" />
                  <p className="mt-4 text-xs uppercase tracking-[0.22em] text-[var(--muted)]">{t("availability")}</p>
                  <p className="mt-2 font-semibold text-[var(--forest)]">{availabilityStatus}</p>
                  {tour.availabilityNote ? <p className="mt-3 text-xs leading-5 text-[var(--muted)]">{tour.availabilityNote}</p> : null}
                </div>
              </AnimatedItem>
            </AnimatedGroup>

            <AnimatedSection className="mt-14">
              <h2 className="font-display text-4xl text-[var(--forest)]">{t("highlights")}</h2>
              <AnimatedGroup className="mt-6 grid gap-4 md:grid-cols-3">
                {tour.highlights.map((highlight) => (
                  <AnimatedItem key={highlight}>
                    <div className="rounded-[8px] border border-black/10 bg-white p-5">
                      <Check aria-hidden="true" className="size-5 text-[var(--gold)]" />
                      <p className="mt-4 text-sm leading-7 text-[var(--muted)]">{highlight}</p>
                    </div>
                  </AnimatedItem>
                ))}
              </AnimatedGroup>
            </AnimatedSection>

            <AnimatedSection className="mt-14 border-y border-black/10 py-14">
              <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
                <AnimatedImageFrame className="relative aspect-[4/5] overflow-hidden rounded-[8px] bg-[var(--linen)]">
                  <Image
                    src={detailImage.url}
                    alt={detailImage.alt}
                    fill
                    sizes="(min-width: 1024px) 34vw, 100vw"
                    className="object-cover"
                    placeholder="blur"
                    blurDataURL={blurDataUrl}
                  />
                </AnimatedImageFrame>
                <div>
                  <ShieldCheck aria-hidden="true" className="size-6 text-[var(--clay)]" />
                  <h2 className="mt-4 font-display text-4xl text-[var(--forest)]">{t("actuallyDo")}</h2>
                  <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--muted)]">{t("actuallyDoDescription")}</p>
                  <AnimatedGroup className="mt-7 grid gap-4">
                    {tour.experienceDetails.map((experience, index) => (
                      <AnimatedItem key={experience.title}>
                        <article className="grid gap-4 rounded-[8px] border border-black/10 bg-white p-5 md:grid-cols-[4rem_1fr]">
                          <p className="font-display text-4xl leading-none text-[var(--gold)]">{String(index + 1).padStart(2, "0")}</p>
                          <div>
                            <h3 className="text-lg font-semibold text-[var(--forest)]">{experience.title}</h3>
                            <p className="mt-2 text-sm leading-7 text-[var(--muted)]">{experience.description}</p>
                          </div>
                        </article>
                      </AnimatedItem>
                    ))}
                  </AnimatedGroup>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection className="sharp-section mt-14 bg-[var(--forest)] px-5 py-16 text-white md:px-8">
              <Route aria-hidden="true" className="size-6 text-[var(--gold)]" />
              <h2 className="mt-4 font-display text-4xl">{t("journeyRhythm")}</h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-white/70">{t("journeyRhythmDescription")}</p>
              <AnimatedGroup className="mt-8 grid gap-1">
                {tour.itinerary.map((item) => (
                  <AnimatedItem key={`${item.day}-${item.title}`}>
                    <article className="grid gap-4 border-t border-white/15 py-5 md:grid-cols-[9rem_1fr]">
                      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--gold)]">{item.day}</p>
                      <div>
                        <h3 className="text-lg font-semibold">{item.title}</h3>
                        <p className="mt-2 text-sm leading-7 text-white/70">{item.description}</p>
                      </div>
                    </article>
                  </AnimatedItem>
                ))}
              </AnimatedGroup>
            </AnimatedSection>

            <AnimatedSection className="mt-14">
              <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
                <div>
                  <h2 className="font-display text-4xl text-[var(--forest)]">{t("beforeYouGo")}</h2>
                  <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--muted)]">{t("beforeYouGoDescription")}</p>
                  <AnimatedGroup className="mt-7 grid gap-4 md:grid-cols-2">
                    {tour.planningNotes.map((note) => (
                      <AnimatedItem key={note.title}>
                        <article className="h-full rounded-[8px] border border-black/10 bg-white p-5">
                          <Check aria-hidden="true" className="size-5 text-[var(--gold)]" />
                          <h3 className="mt-4 text-lg font-semibold text-[var(--forest)]">{note.title}</h3>
                          <p className="mt-2 text-sm leading-7 text-[var(--muted)]">{note.description}</p>
                        </article>
                      </AnimatedItem>
                    ))}
                  </AnimatedGroup>
                </div>
                <AnimatedImageFrame className="relative min-h-[28rem] overflow-hidden rounded-[8px] bg-[var(--linen)]">
                  <Image
                    src={planningImage.url}
                    alt={planningImage.alt}
                    fill
                    sizes="(min-width: 1024px) 35vw, 100vw"
                    className="object-cover"
                    placeholder="blur"
                    blurDataURL={blurDataUrl}
                  />
                  {tour.availabilityNote ? (
                    <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(180deg,rgba(29,42,36,0),rgba(29,42,36,0.88))] p-6 pt-24">
                      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--gold)]">{availabilityStatus}</p>
                      <p className="mt-3 text-sm leading-7 text-white/84">{tour.availabilityNote}</p>
                    </div>
                  ) : null}
                </AnimatedImageFrame>
              </div>
            </AnimatedSection>

            <AnimatedSection className="mt-14">
              <h2 className="font-display text-4xl text-[var(--forest)]">{t("amenities")}</h2>
              <AnimatedGroup className="mt-6 flex flex-wrap gap-3">
                {tour.amenities.map((amenity) => (
                  <AnimatedItem key={amenity}>
                    <span className="inline-flex rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-medium text-[var(--forest)]">
                      {amenity}
                    </span>
                  </AnimatedItem>
                ))}
              </AnimatedGroup>
            </AnimatedSection>

            <AnimatedSection className="mt-14">
              <h2 className="font-display text-4xl text-[var(--forest)]">{t("gallery")}</h2>
              <AnimatedGroup className="mt-6 grid gap-4 md:grid-cols-2">
                {tour.images.map((image) => (
                  <AnimatedImageFrame key={image.url} className="relative aspect-[4/3] overflow-hidden rounded-[8px] bg-[var(--linen)]">
                    <Image
                      src={image.url}
                      alt={image.alt}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover"
                      placeholder="blur"
                      blurDataURL={blurDataUrl}
                    />
                  </AnimatedImageFrame>
                ))}
              </AnimatedGroup>
            </AnimatedSection>
          </div>

          <div className="lg:sticky lg:top-28">
            <BookingPanel tour={tour} />
          </div>
        </div>
      </Container>
    </main>
  );
}
