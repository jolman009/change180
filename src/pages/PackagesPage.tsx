import Packages from "@/components/Packages";
import Layout from "@/components/Layout";
import { useStaticPageMeta } from "@/hooks/use-page-meta";
import PageBanner from "@/components/PageBanner";
import { useLanguage } from "@/contexts/LanguageContext";

const PackagesPage = () => {
  useStaticPageMeta("packages");
  const { t } = useLanguage();
  return (
    <Layout>
      <PageBanner
        eyebrow={t("packages.sectionLabel")}
        title={t("packages.headline")}
        subtitle={t("packages.description")}
      />
      <Packages showHeader={false} />
    </Layout>
  );
};

export default PackagesPage;
