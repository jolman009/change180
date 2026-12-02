import Services from "@/components/Services";
import Layout from "@/components/Layout";
import { useStaticPageMeta } from "@/hooks/use-page-meta";

const ServicesPage = () => {
  useStaticPageMeta("services");
  return (
    <Layout>
      <Services />
    </Layout>
  );
};

export default ServicesPage;
