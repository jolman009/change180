import Testimonials from "@/components/Testimonials";
import Layout from "@/components/Layout";
import { useStaticPageMeta } from "@/hooks/use-page-meta";

const TestimonialsPage = () => {
  useStaticPageMeta("testimonials");
  return (
    <Layout>
      <Testimonials />
    </Layout>
  );
};

export default TestimonialsPage;
