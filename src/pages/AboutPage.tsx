import About from "@/components/About";
import Layout from "@/components/Layout";
import { useStaticPageMeta } from "@/hooks/use-page-meta";
import PageBanner from "@/components/PageBanner";
import { useLanguage } from "@/contexts/LanguageContext";

const AboutPage = () => {
  useStaticPageMeta("about");
  const { t } = useLanguage();
  return (
    <Layout>
      <PageBanner
        eyebrow={t("about.sectionLabel")}
        title={t("about.headline")}
      />
      <About showHeader={false} />
    </Layout>
  );
};

export default AboutPage;
