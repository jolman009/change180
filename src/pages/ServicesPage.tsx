import Services from "@/components/Services";
import Layout from "@/components/Layout";
import { useStaticPageMeta } from "@/hooks/use-page-meta";
import PageBanner from "@/components/PageBanner";
import { useLanguage } from "@/contexts/LanguageContext";

const ServicesPage = () => {
  useStaticPageMeta("services");
  const { t } = useLanguage();
  return (
    <Layout>
      <PageBanner
        eyebrow={t("services.sectionLabel")}
        title={t("services.headline")}
        subtitle={t("services.description")}
      />
      <Services showHeader={false} />
    </Layout>
  );
};

export default ServicesPage;
