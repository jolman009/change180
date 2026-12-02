import About from "@/components/About";
import Layout from "@/components/Layout";
import { useStaticPageMeta } from "@/hooks/use-page-meta";

const AboutPage = () => {
  useStaticPageMeta("about");
  return (
    <Layout>
      <About />
    </Layout>
  );
};

export default AboutPage;
