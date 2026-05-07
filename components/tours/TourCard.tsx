import { ArrowUpRight, Clock, MapPin, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { blurDataUrl } from "@/lib/images";
import { formatPrice } from "@/lib/site";
import type { Tour } from "@/types/tour";

interface TourCardLabels {
  available: string;
  duration: string;
  from: string;
  guests: string;
  view: string;
}

interface TourCardProps {
  tour: Tour;
  locale: string;
  labels: TourCardLabels;
}

export function TourCard({ tour, locale, labels }: TourCardProps): React.ReactElement {
  const coverImage = tour.images[0];

  return (
    <article className="group overflow-hidden rounded-[8px] border border-black/10 bg-white shadow-[0_24px_80px_rgba(33,36,28,0.08)]">
      <Link href={`/${locale}/tours/${tour.slug}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden bg-[var(--linen)]">
          <Image
            src={coverImage.url}
            alt={coverImage.alt}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition duration-700 group-hover:scale-105"
            placeholder="blur"
            blurDataURL={blurDataUrl}
          />
          <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--forest)]">
            {tour.availabilityLabel ?? labels.available}
          </div>
        </div>
        <div className="p-5">
          <div className="flex items-center gap-2 text-sm text-[var(--muted)]">
            <MapPin aria-hidden="true" className="size-4 text-[var(--clay)]" />
            <span>{tour.location}</span>
          </div>
          <h3 className="mt-4 font-display text-3xl leading-tight text-[var(--forest)]">{tour.title}</h3>
          <p className="mt-3 line-clamp-3 min-h-20 text-sm leading-7 text-[var(--muted)]">{tour.description}</p>
          <div className="mt-5 grid grid-cols-2 gap-3 text-sm text-[var(--forest)]">
            <div className="flex items-center gap-2">
              <Clock aria-hidden="true" className="size-4 text-[var(--gold)]" />
              <span>
                {labels.duration}: {tour.duration}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Users aria-hidden="true" className="size-4 text-[var(--gold)]" />
              <span>
                {labels.guests}: {tour.maxCapacity}
              </span>
            </div>
          </div>
          <div className="mt-6 flex items-center justify-between border-t border-black/10 pt-5">
            <p className="text-sm text-[var(--muted)]">
              {labels.from} <span className="font-semibold text-[var(--forest)]">{formatPrice(tour.price, tour.currency)}</span>
            </p>
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--clay)]">
              {labels.view}
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
