import FAQ from "@/components/FAQ";
import Layout from "@/components/Layout";
import { useStaticPageMeta } from "@/hooks/use-page-meta";
import PageBanner from "@/components/PageBanner";
import { useLanguage } from "@/contexts/LanguageContext";

const FAQPage = () => {
  useStaticPageMeta("faq");
  const { t } = useLanguage();
  return (
    <Layout>
      <PageBanner
        eyebrow={t("faq.sectionLabel")}
        title={t("faq.headline")}
        subtitle={t("faq.description")}
      />
      <FAQ showHeader={false} />
    </Layout>
  );
};

export default FAQPage;
