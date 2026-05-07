import { Mail } from "lucide-react";
import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { Container } from "@/components/common/Container";

export async function SiteFooter(): Promise<React.ReactElement> {
  const locale = await getLocale();
  const t = await getTranslations("footer");
  const navigation = await getTranslations("navigation");
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-[var(--forest)] py-14 text-white">
      <Container>
        <div className="grid gap-10 border-t border-white/12 pt-10 md:grid-cols-[1.2fr_0.8fr] md:items-end">
          <div>
            <Link href={`/${locale}`} className="font-display text-3xl">
              {navigation("home")}
            </Link>
            <p className="mt-4 max-w-xl text-sm leading-7 text-white/64">{t("description")}</p>
          </div>
          <div className="md:text-right">
            <a
              href={`mailto:${t("contact")}`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--gold)]"
            >
              <Mail aria-hidden="true" className="size-4" />
              {t("contact")}
            </a>
            <p className="mt-5 text-xs uppercase tracking-[0.24em] text-white/44">
              Copyright {year}. {t("rights")}
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
