import Services from "@/components/Services";
import Layout from "@/components/Layout";
import { useStaticPageMeta } from "@/hooks/use-page-meta";

const ServicesPage = () => {
  useStaticPageMeta("services");
  return (
    <Layout>
      <Services headingLevel="h1" />
    </Layout>
  );
};

export default ServicesPage;
