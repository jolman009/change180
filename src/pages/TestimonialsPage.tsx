import Testimonials from "@/components/Testimonials";
import Layout from "@/components/Layout";
import { useStaticPageMeta } from "@/hooks/use-page-meta";
import PageBanner from "@/components/PageBanner";
import { useLanguage } from "@/contexts/LanguageContext";
import { SHOW_TESTIMONIALS } from "@/lib/testimonials";

const TestimonialsPage = () => {
  useStaticPageMeta("testimonials");
  const { t } = useLanguage();
  return (
    <Layout>
      <PageBanner
        eyebrow={t("testimonials.sectionLabel")}
        title={t("testimonials.headline")}
        subtitle={SHOW_TESTIMONIALS ? t("testimonials.description") : undefined}
      />
      <Testimonials showHeader={false} />
    </Layout>
  );
};

export default TestimonialsPage;
