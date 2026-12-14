import Contact from "@/components/Contact";
import Layout from "@/components/Layout";
import { useStaticPageMeta } from "@/hooks/use-page-meta";

const ContactPage = () => {
  useStaticPageMeta("contact");
  return (
    <Layout>
      <Contact headingLevel="h1" />
    </Layout>
  );
};

export default ContactPage;
