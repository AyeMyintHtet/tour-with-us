import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { PageCurtain } from "@/components/common/PageCurtain";
import { SmoothScrollProvider } from "@/components/common/SmoothScrollProvider";
import { SiteFooter } from "@/components/common/SiteFooter";
import { SiteHeader } from "@/components/common/SiteHeader";
import { routing } from "@/i18n/routing";
import { getSiteUrl, siteName } from "@/lib/site";
import "@/app/globals.css";
import "lenis/dist/lenis.css";

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: Promise<{
    locale: string;
  }>;
}

export function generateStaticParams(): Array<{ locale: string }> {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LocaleLayoutProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata.home" });
  const siteUrl = getSiteUrl();

  return {
    metadataBase: new URL(siteUrl),
    applicationName: siteName,
    title: {
      default: t("title"),
      template: `%s | ${siteName}`
    },
    description: t("description"),
    icons: {
      icon: "/brand/tour-with-us-logo.png",
      apple: "/brand/tour-with-us-logo.png"
    },
    openGraph: {
      title: t("title"),
      description: t("description"),
      url: `/${locale}`,
      siteName,
      images: [
        {
          url: "https://images.unsplash.com/photo-1747447724564-ee7bc64606f2?auto=format&fit=crop&w=1600&q=85",
          width: 1600,
          height: 900,
          alt: "Luxury yacht cruising through clear turquoise water near Phuket"
        }
      ],
      locale,
      type: "website"
    }
  };
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps): Promise<React.ReactElement> {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body>
        <NextIntlClientProvider messages={messages}>
          <SmoothScrollProvider>
            <PageCurtain />
            <SiteHeader />
            {children}
            <SiteFooter />
          </SmoothScrollProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
