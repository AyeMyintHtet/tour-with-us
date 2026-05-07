import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { Container } from "@/components/common/Container";

interface NavigationItem {
  href: string;
  label: string;
}

export async function SiteHeader(): Promise<React.ReactElement> {
  const locale = await getLocale();
  const t = await getTranslations("navigation");
  const navigationItems: NavigationItem[] = [
    { href: `/${locale}#tours`, label: t("destinations") },
    { href: `/${locale}#services`, label: t("services") },
    { href: `/${locale}#process`, label: t("process") },
    { href: `/${locale}#contact`, label: t("contact") }
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[rgba(29,42,36,0.78)] text-white backdrop-blur-xl">
      <Container className="flex h-20 items-center justify-between gap-5">
        <Link href={`/${locale}`} className="flex items-center gap-3" aria-label={t("home")}>
          <Image
            src="/brand/tour-with-us-logo.png"
            alt=""
            width={52}
            height={52}
            priority
            className="size-12 shrink-0 object-contain"
          />
          <span className="font-display text-xl tracking-wide sm:text-2xl">{t("home")}</span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm text-white/76 lg:flex">
          {navigationItems.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-white">
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href={`/${locale}#tours`}
          className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[var(--forest)] transition hover:bg-[var(--gold)]"
        >
          {t("reserve")}
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </Link>
      </Container>
    </header>
  );
}
