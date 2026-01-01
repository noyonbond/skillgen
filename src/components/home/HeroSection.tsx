import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Play, ArrowRight, Users, BookOpen, Award } from "lucide-react";

const HeroSection = () => {
  const stats = [
    { icon: Users, value: "১০,০০০+", label: "শিক্ষার্থী" },
    { icon: BookOpen, value: "৫০+", label: "কোর্স" },
    { icon: Award, value: "৯৫%", label: "সাফল্যের হার" },
  ];

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[var(--gradient-hero)]" />
      <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/10 rounded-full blur-3xl" />
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border)/0.3)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.3)_1px,transparent_1px)] bg-[size:60px_60px]" />

      <div className="container-custom relative z-10 px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 animate-fade-up">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse-soft" />
              <span className="text-sm font-medium text-primary">নতুন ব্যাচ শুরু হচ্ছে!</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight animate-fade-up delay-100">
              দক্ষতা অর্জন করুন,{" "}
              <span className="gradient-text">ক্যারিয়ার গড়ুন</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl animate-fade-up delay-200">
              বাংলাদেশের সেরা মেন্টরদের সাথে শিখুন। বাস্তবভিত্তিক প্রজেক্ট করুন। 
              চাকরি বা ফ্রিল্যান্সিং-এ সফল হোন। আজই শুরু করুন আপনার সাফল্যের যাত্রা।
            </p>

            <div className="flex flex-wrap gap-4 animate-fade-up delay-300">
              <Link to="/courses">
                <Button variant="hero" size="xl">
                  শেখা শুরু করুন
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Button variant="hero-outline" size="xl">
                <Play className="w-5 h-5" />
                ডেমো দেখুন
              </Button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 pt-8 animate-fade-up delay-400">
              {stats.map((stat, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <stat.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Hero Image/Illustration */}
          <div className="relative hidden lg:block animate-fade-up delay-200">
            <div className="relative z-10">
              {/* Main Card */}
              <div className="glass-card rounded-3xl p-6 shadow-hover">
                <div className="aspect-video rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-primary/90 flex items-center justify-center cursor-pointer hover:scale-110 transition-transform duration-300 shadow-glow">
                    <Play className="w-8 h-8 text-primary-foreground ml-1" />
                  </div>
                </div>
                <div className="mt-4 space-y-2">
                  <h3 className="font-semibold text-lg">ফ্রি মাস্টারক্লাস</h3>
                  <p className="text-sm text-muted-foreground">ক্যারিয়ার গাইডলাইন ও সাকসেস টিপস</p>
                </div>
              </div>

              {/* Floating Cards */}
              <div className="absolute -top-6 -left-6 glass-card rounded-2xl p-4 animate-float">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center">
                    <Award className="w-5 h-5 text-accent-foreground" />
                  </div>
                  <div>
                    <div className="font-semibold text-sm">সার্টিফিকেট</div>
                    <div className="text-xs text-muted-foreground">কোর্স শেষে</div>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-4 -right-4 glass-card rounded-2xl p-4 animate-float" style={{ animationDelay: "1s" }}>
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent border-2 border-card" />
                    ))}
                  </div>
                  <div className="text-sm">
                    <span className="font-semibold">২৫০+</span>
                    <span className="text-muted-foreground ml-1">সক্রিয়</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
