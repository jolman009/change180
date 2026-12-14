import Testimonials from "@/components/Testimonials";
import Layout from "@/components/Layout";
import { useStaticPageMeta } from "@/hooks/use-page-meta";

const TestimonialsPage = () => {
  useStaticPageMeta("testimonials");
  return (
    <Layout>
      <Testimonials headingLevel="h1" />
    </Layout>
  );
};

export default TestimonialsPage;
