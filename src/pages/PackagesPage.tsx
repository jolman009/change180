import Packages from "@/components/Packages";
import Layout from "@/components/Layout";
import { useStaticPageMeta } from "@/hooks/use-page-meta";

const PackagesPage = () => {
  useStaticPageMeta("packages");
  return (
    <Layout>
      <Packages />
    </Layout>
  );
};

export default PackagesPage;
