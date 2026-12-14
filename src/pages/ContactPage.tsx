import Contact from "@/components/Contact";
import Layout from "@/components/Layout";
import { useStaticPageMeta } from "@/hooks/use-page-meta";
import PageBanner from "@/components/PageBanner";
import { useLanguage } from "@/contexts/LanguageContext";

const ContactPage = () => {
  useStaticPageMeta("contact");
  const { t } = useLanguage();
  return (
    <Layout>
      <PageBanner
        eyebrow={t("contact.sectionLabel")}
        title={t("contact.headline")}
      />
      <Contact showHeader={false} />
    </Layout>
  );
};

export default ContactPage;
