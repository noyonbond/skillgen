import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

const CTASection = () => {
  return (
    <section className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary/80" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(0_0%_100%/0.1)_1px,transparent_1px),linear-gradient(to_bottom,hsl(0_0%_100%/0.1)_1px,transparent_1px)] bg-[size:40px_40px]" />
      
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/30 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary-foreground/10 rounded-full blur-2xl" />

      <div className="container-custom relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/10 border border-primary-foreground/20 mb-6 animate-fade-up">
            <Sparkles className="w-4 h-4 text-primary-foreground" />
            <span className="text-sm font-medium text-primary-foreground">সীমিত সময়ের অফার!</span>
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6 animate-fade-up delay-100">
            আজই শুরু করুন আপনার সাফল্যের যাত্রা
          </h2>

          <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 leading-relaxed animate-fade-up delay-200">
            হাজারো শিক্ষার্থী ইতিমধ্যে তাদের ক্যারিয়ার গড়েছে আমাদের সাথে।
            এখনই এনরোল করুন এবং পান <span className="font-semibold text-primary-foreground">৪০% পর্যন্ত ডিসকাউন্ট!</span>
          </p>

          <div className="flex flex-wrap justify-center gap-4 animate-fade-up delay-300">
            <Link to="/courses">
              <Button 
                size="xl" 
                className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 shadow-hover"
              >
                আজই এনরোল করুন
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Link to="/courses">
              <Button 
                size="xl" 
                variant="outline"
                className="border-2 border-primary-foreground/30 text-primary-foreground bg-transparent hover:bg-primary-foreground/10"
              >
                ফ্রি ক্লাস দেখুন
              </Button>
            </Link>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap justify-center gap-8 mt-12 pt-8 border-t border-primary-foreground/20 animate-fade-up delay-400">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-foreground">১০,০০০+</div>
              <div className="text-sm text-primary-foreground/70">সন্তুষ্ট শিক্ষার্থী</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-foreground">৫০+</div>
              <div className="text-sm text-primary-foreground/70">কোর্স</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-foreground">৪.৯/৫</div>
              <div className="text-sm text-primary-foreground/70">গড় রেটিং</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-foreground">৯৫%</div>
              <div className="text-sm text-primary-foreground/70">সাফল্যের হার</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
