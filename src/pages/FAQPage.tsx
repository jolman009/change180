import FAQ from "@/components/FAQ";
import Layout from "@/components/Layout";
import { useStaticPageMeta } from "@/hooks/use-page-meta";

const FAQPage = () => {
  useStaticPageMeta("faq");
  return (
    <Layout>
      <FAQ headingLevel="h1" />
    </Layout>
  );
};

export default FAQPage;
