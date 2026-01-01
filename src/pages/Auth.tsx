import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { GraduationCap, Mail, Lock, User, Eye, EyeOff, ArrowLeft } from "lucide-react";

const Auth = () => {
  const [searchParams] = useSearchParams();
  const [isSignup, setIsSignup] = useState(searchParams.get("mode") === "signup");
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle auth logic here
    console.log("Form submitted:", formData);
  };

  return (
    <>
      <Helmet>
        <title>{isSignup ? "রেজিস্টার" : "লগইন"} - শিক্ষা একাডেমি</title>
        <meta name="description" content="শিক্ষা একাডেমিতে লগইন করুন বা নতুন অ্যাকাউন্ট তৈরি করুন।" />
      </Helmet>

      <div className="min-h-screen bg-background flex">
        {/* Left Side - Form */}
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="w-full max-w-md space-y-8">
            {/* Back Link */}
            <Link 
              to="/" 
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              হোমে ফিরে যান
            </Link>

            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-soft">
                <GraduationCap className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold gradient-text">শিক্ষা একাডেমি</span>
            </div>

            {/* Header */}
            <div>
              <h1 className="text-2xl md:text-3xl font-bold mb-2">
                {isSignup ? "নতুন অ্যাকাউন্ট তৈরি করুন" : "স্বাগতম!"}
              </h1>
              <p className="text-muted-foreground">
                {isSignup 
                  ? "আজই শুরু করুন আপনার শেখার যাত্রা" 
                  : "আপনার অ্যাকাউন্টে লগইন করুন"}
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {isSignup && (
                <div className="space-y-2">
                  <Label htmlFor="name">পুরো নাম</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      id="name"
                      type="text"
                      placeholder="আপনার নাম লিখুন"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="pl-10 h-12"
                      required
                    />
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="email">ইমেইল</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="example@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="pl-10 h-12"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">পাসওয়ার্ড</Label>
                  {!isSignup && (
                    <Link to="/forgot-password" className="text-sm text-primary hover:underline">
                      পাসওয়ার্ড ভুলে গেছেন?
                    </Link>
                  )}
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="pl-10 pr-10 h-12"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <Button type="submit" variant="hero" size="lg" className="w-full">
                {isSignup ? "রেজিস্টার করুন" : "লগইন করুন"}
              </Button>
            </form>

            {/* Switch Mode */}
            <p className="text-center text-sm text-muted-foreground">
              {isSignup ? "ইতিমধ্যে অ্যাকাউন্ট আছে?" : "অ্যাকাউন্ট নেই?"}{" "}
              <button
                type="button"
                onClick={() => setIsSignup(!isSignup)}
                className="text-primary font-medium hover:underline"
              >
                {isSignup ? "লগইন করুন" : "রেজিস্টার করুন"}
              </button>
            </p>
          </div>
        </div>

        {/* Right Side - Image/Gradient */}
        <div className="hidden lg:flex flex-1 bg-gradient-to-br from-primary to-accent items-center justify-center p-12 relative overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(0_0%_100%/0.1)_1px,transparent_1px),linear-gradient(to_bottom,hsl(0_0%_100%/0.1)_1px,transparent_1px)] bg-[size:40px_40px]" />
          
          <div className="relative z-10 text-center text-primary-foreground max-w-md">
            <div className="w-20 h-20 rounded-2xl bg-primary-foreground/20 flex items-center justify-center mx-auto mb-8">
              <GraduationCap className="w-10 h-10" />
            </div>
            <h2 className="text-3xl font-bold mb-4">
              দক্ষতা অর্জন করুন, ক্যারিয়ার গড়ুন
            </h2>
            <p className="text-primary-foreground/80 leading-relaxed">
              বাংলাদেশের সেরা মেন্টরদের কাছ থেকে শিখুন। বাস্তবভিত্তিক প্রজেক্ট করুন। 
              সার্টিফিকেট অর্জন করুন।
            </p>

            <div className="flex justify-center gap-8 mt-12">
              <div>
                <div className="text-3xl font-bold">১০,০০০+</div>
                <div className="text-sm text-primary-foreground/70">শিক্ষার্থী</div>
              </div>
              <div>
                <div className="text-3xl font-bold">৫০+</div>
                <div className="text-sm text-primary-foreground/70">কোর্স</div>
              </div>
              <div>
                <div className="text-3xl font-bold">৯৫%</div>
                <div className="text-sm text-primary-foreground/70">সাফল্য</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Auth;
