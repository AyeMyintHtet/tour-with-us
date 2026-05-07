import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/common/Container";
import { AnimatedGroup, AnimatedImageFrame, AnimatedItem, AnimatedSection } from "@/components/common/Motion";
import { blurDataUrl } from "@/lib/images";

interface TrustItem {
  title: string;
  description: string;
  detail: string;
  image: string;
  alt: string;
}

export async function TrustBar(): Promise<React.ReactElement> {
  const t = await getTranslations("home.trust");
  const items = t.raw("items") as TrustItem[];

  return (
    <AnimatedSection className="bg-[var(--background)] py-16 md:py-24">
      <Container>
        <div className="grid gap-6 border-y border-black/10 py-10 lg:grid-cols-[0.7fr_1.3fr] lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--clay)]">{t("label")}</p>
            <h2 className="mt-4 font-display text-4xl leading-tight text-[var(--forest)] text-balance md:text-5xl">
              {t("title")}
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-8 text-[var(--muted)] lg:justify-self-end">{t("description")}</p>
        </div>

        <AnimatedGroup className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {items.map((item) => (
            <AnimatedItem key={item.title}>
              <article className="h-full overflow-hidden rounded-[8px] border border-black/10 bg-white shadow-[0_18px_60px_rgba(33,36,28,0.06)]">
                <AnimatedImageFrame className="relative aspect-[4/3] overflow-hidden bg-[var(--linen)]">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                    placeholder="blur"
                    blurDataURL={blurDataUrl}
                  />
                </AnimatedImageFrame>
                <div className="p-5">
                  <h3 className="font-display text-3xl leading-tight text-[var(--forest)]">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{item.description}</p>
                  <p className="mt-4 border-t border-black/10 pt-4 text-xs leading-6 text-[var(--forest)]">{item.detail}</p>
                </div>
              </article>
            </AnimatedItem>
          ))}
        </AnimatedGroup>
      </Container>
    </AnimatedSection>
  );
}
