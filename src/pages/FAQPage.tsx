import FAQ from "@/components/FAQ";
import Layout from "@/components/Layout";
import { useStaticPageMeta } from "@/hooks/use-page-meta";

const FAQPage = () => {
  useStaticPageMeta("faq");
  return (
    <Layout>
      <FAQ />
    </Layout>
  );
};

export default FAQPage;
