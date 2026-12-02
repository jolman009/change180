import Layout from "@/components/Layout";
import QuizContainer from "@/components/Quiz/QuizContainer";
import { useStaticPageMeta } from "@/hooks/use-page-meta";

const Quiz = () => {
  useStaticPageMeta("quiz");
  return (
    <Layout>
      <QuizContainer />
    </Layout>
  );
};

export default Quiz;
