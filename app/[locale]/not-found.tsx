import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { Container } from "@/components/common/Container";

export default async function NotFound(): Promise<React.ReactElement> {
  const t = await getTranslations("notFound");
  const locale = await getLocale();

  return (
    <main className="min-h-screen bg-[var(--forest)] pt-32 text-white">
      <Container className="py-24">
        <p className="mb-4 text-sm uppercase tracking-[0.32em] text-[var(--gold)]">{t("title")}</p>
        <p className="max-w-xl text-lg text-white/72">{t("description")}</p>
        <Link
          href={`/${locale}#tours`}
          className="mt-10 inline-flex items-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-[var(--forest)] transition hover:bg-[var(--gold)]"
        >
          {t("action")}
        </Link>
      </Container>
    </main>
  );
}
