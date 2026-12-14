import About from "@/components/About";
import Layout from "@/components/Layout";
import { useStaticPageMeta } from "@/hooks/use-page-meta";

const AboutPage = () => {
  useStaticPageMeta("about");
  return (
    <Layout>
      <About headingLevel="h1" />
    </Layout>
  );
};

export default AboutPage;
