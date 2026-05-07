import { getTranslations } from "next-intl/server";

export default async function Loading(): Promise<React.ReactElement> {
  const t = await getTranslations("loading");

  return (
    <main className="grid min-h-screen place-items-center bg-[var(--forest)] px-6 text-white">
      <p className="text-sm uppercase tracking-[0.35em] text-white/70">{t("message")}</p>
    </main>
  );
}
