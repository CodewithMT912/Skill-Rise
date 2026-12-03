import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/home/Hero";
import Categories from "@/components/home/Categories";
import FeaturedCourses from "@/components/home/FeaturedCourses";
import WhySkillRise from "@/components/home/WhySkillRise";
import HowItWorks from "@/components/home/HowItWorks";
import LearningBenefits from "@/components/home/LearningBenefits";
import LearningExperience from "@/components/home/LearningExperience";
import FinalCTA from "@/components/home/FinalCTA";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Categories />
      <FeaturedCourses />
      <WhySkillRise />
      <HowItWorks />
      <LearningBenefits />
      <LearningExperience />
      <FinalCTA />
      <Footer />
    </>
  );
}