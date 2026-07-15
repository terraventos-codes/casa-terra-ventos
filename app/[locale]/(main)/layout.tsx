import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { WhatsappFab } from "@/components/WhatsappFab";
import { Toast } from "@/components/Toast";
import { getDictionary, type Locale } from "@/lib/i18n";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";

export default async function MainLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const dict = await getDictionary(locale);

  return (
    <>
      <Nav locale={locale} dict={dict} />
      <main className="flex-1">{children}</main>
      <Footer locale={locale} dict={dict} />
      <WhatsappFab locale={locale} dict={dict} />
      <Toast />
    </>
  );
}
