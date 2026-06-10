import { getTranslations } from "next-intl/server";
import { DemoCard } from "@/components/layout/DemoCard";
import { demos } from "@/data/demos";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "HomePage" });

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <section className="mb-12 text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          {t("heroTitle")}
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          {t("heroDescription")}
        </p>
      </section>

      {/* Demo Grid */}
      <section id="demos">
        <h2 className="mb-6 text-2xl font-semibold tracking-tight">
          {t("allDemos")}
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {demos.map((demo) => (
            <DemoCard key={demo.slug} demo={demo} locale={locale} />
          ))}
        </div>
      </section>
    </div>
  );
}
