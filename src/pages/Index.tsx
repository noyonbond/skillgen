import { Helmet } from "react-helmet-async";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/home/HeroSection";
import FeaturesSection from "@/components/home/FeaturesSection";
import CoursesSection from "@/components/home/CoursesSection";
import ProcessSection from "@/components/home/ProcessSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import MentorsSection from "@/components/home/MentorsSection";
import CTASection from "@/components/home/CTASection";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>শিক্ষা একাডেমি - বাংলাদেশের সেরা অনলাইন লার্নিং প্ল্যাটফর্ম</title>
        <meta 
          name="description" 
          content="দক্ষতা অর্জন করুন, ক্যারিয়ার গড়ুন। বাংলাদেশের সেরা মেন্টরদের কাছ থেকে ওয়েব ডেভেলপমেন্ট, ডিজিটাল মার্কেটিং, গ্রাফিক ডিজাইন শিখুন।" 
        />
        <meta name="keywords" content="অনলাইন কোর্স, বাংলা কোর্স, ওয়েব ডেভেলপমেন্ট, ডিজিটাল মার্কেটিং, ফ্রিল্যান্সিং" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navbar />
        <main>
          <HeroSection />
          <FeaturesSection />
          <CoursesSection />
          <ProcessSection />
          <TestimonialsSection />
          <MentorsSection />
          <CTASection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
