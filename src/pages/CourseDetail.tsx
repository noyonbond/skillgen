import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { useState, useEffect, useRef } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PaymentSection from "@/components/course/PaymentSection";
import { Button } from "@/components/ui/button";
import { 
  Clock, Users, Star, Play, CheckCircle, Award, 
  BookOpen, MessageCircle, Download, ChevronDown,
  GraduationCap, BarChart3, Code, ShoppingBag, Building2, Phone, AlarmClock
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const courseData = {
  id: 1,
  title: "ওয়েব ডেভেলপমেন্ট বুটক্যাম্প",
  subtitle: "জিরো থেকে হিরো - সম্পূর্ণ ওয়েব ডেভেলপমেন্ট মাস্টারক্লাস",
  description: "এই কোর্সে আপনি HTML, CSS, JavaScript, React, Node.js সহ সম্পূর্ণ ওয়েব ডেভেলপমেন্ট স্ট্যাক শিখবেন। বাস্তব প্রজেক্ট তৈরি করবেন এবং ক্যারিয়ার গড়ার জন্য প্রস্তুত হবেন।",
  duration: "৬ মাস",
  students: "২,৫০০+",
  rating: 4.9,
  reviews: 450,
  level: "শুরু থেকে",
  price: "৮,৯৯৯",
  originalPrice: "১৫,০০০",
  category: "ডেভেলপমেন্ট",
  color: "from-blue-500 to-cyan-500",
  instructor: {
    name: "আরিফ রহমান",
    role: "সিনিয়র সফটওয়্যার ইঞ্জিনিয়ার",
    experience: "১০+ বছর",
  },
  features: [
    "১০০+ ঘণ্টার ভিডিও লেকচার",
    "২০+ রিয়েল-ওয়ার্ল্ড প্রজেক্ট",
    "লাইফটাইম এক্সেস",
    "সার্টিফিকেট",
    "জব প্লেসমেন্ট সাপোর্ট",
    "ডাউনলোডেবল রিসোর্স",
  ],
  curriculum: [
    {
      title: "Module 1: HTML & CSS Fundamentals",
      lessons: [
        "Introduction to HTML",
        "HTML Elements & Attributes",
        "CSS Basics",
        "Flexbox & Grid",
        "Responsive Design",
      ],
    },
    {
      title: "Module 2: JavaScript Essentials",
      lessons: [
        "JavaScript Basics",
        "DOM Manipulation",
        "ES6+ Features",
        "Async JavaScript",
        "APIs & Fetch",
      ],
    },
    {
      title: "Module 3: React.js",
      lessons: [
        "React Fundamentals",
        "Components & Props",
        "State Management",
        "React Hooks",
        "Building Full Apps",
      ],
    },
    {
      title: "Module 4: Backend & Deployment",
      lessons: [
        "Node.js Basics",
        "Express.js",
        "Database Integration",
        "Authentication",
        "Deployment",
      ],
    },
  ],
};

const CourseDetail = () => {
  const { id } = useParams();
  const paymentSectionRef = useRef<HTMLDivElement>(null);

  const scrollToPayment = () => {
    paymentSectionRef.current?.scrollIntoView({ 
      behavior: 'smooth',
      block: 'center'
    });
  };

  // Countdown Timer - starts from 2 days 3 hours
  const [timeLeft, setTimeLeft] = useState(() => {
    const storedEndTime = localStorage.getItem('offerEndTime');
    if (storedEndTime) {
      const remaining = parseInt(storedEndTime) - Date.now();
      if (remaining > 0) {
        return remaining;
      }
    }
    // Set new countdown: 2 days 3 hours = (2*24 + 3) * 60 * 60 * 1000
    const newEndTime = Date.now() + (2 * 24 + 3) * 60 * 60 * 1000;
    localStorage.setItem('offerEndTime', newEndTime.toString());
    return newEndTime - Date.now();
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        const newTime = prev - 1000;
        if (newTime <= 0) {
          clearInterval(timer);
          return 0;
        }
        return newTime;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
  const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

  return (
    <>
      <Helmet>
        <title>{courseData.title} - শিক্ষা একাডেমি</title>
        <meta name="description" content={courseData.description} />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navbar />

        <main className="pt-20">
          {/* Hero Section */}
          <section className={`bg-gradient-to-br ${courseData.color} py-16 md:py-24 striped-bg relative`}>
            <div className="container-custom px-4 md:px-6 lg:px-8">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div className="text-primary-foreground space-y-6 pl-2 md:pl-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-foreground/20 border border-primary-foreground/30">
                    <span className="text-sm font-medium">{courseData.category}</span>
                  </div>
                  
                  <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold">
                    {courseData.title}
                  </h1>
                  <p className="text-lg text-primary-foreground/80">
                    {courseData.subtitle}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 text-sm">
                    <span className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-current" />
                      {courseData.rating} ({courseData.reviews} রিভিউ)
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      {courseData.students} শিক্ষার্থী
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {courseData.duration}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-primary-foreground/20 flex items-center justify-center text-lg font-bold">
                      {courseData.instructor.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-medium">{courseData.instructor.name}</p>
                      <p className="text-sm text-primary-foreground/70">{courseData.instructor.role}</p>
                    </div>
                  </div>
                </div>

                {/* Video Preview Card */}
                <div className="glass-card rounded-2xl p-6 bg-card">
                  <div className="aspect-video rounded-xl bg-gradient-to-br from-muted to-secondary flex items-center justify-center mb-6">
                    <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center cursor-pointer hover:scale-110 transition-transform shadow-glow">
                      <Play className="w-6 h-6 text-primary-foreground ml-1" />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-3xl font-bold text-primary">৳{courseData.price}</span>
                        <span className="text-muted-foreground line-through ml-2">৳{courseData.originalPrice}</span>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-accent/20 text-accent text-sm font-medium">
                        ৪০% ছাড়
                      </span>
                    </div>

                    <Button variant="hero" size="lg" className="w-full" onClick={scrollToPayment}>
                      এখনই এনরোল করুন
                    </Button>

                    {/* Countdown Timer */}
                    <div className="bg-pink-50 dark:bg-pink-950/30 rounded-xl p-4 border-2 border-dashed border-pink-200 dark:border-pink-800">
                      <div className="flex items-center gap-2 text-pink-600 dark:text-pink-400 mb-2">
                        <AlarmClock className="w-5 h-5" />
                        <span className="font-bold">অফার শেষ হচ্ছে</span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        দাম বেড়ে ৳{courseData.originalPrice} টাকা হওয়ার আগে এনরোল করুন
                      </p>
                      <div className="grid grid-cols-4 gap-2">
                        <div className="bg-card rounded-lg p-2 text-center shadow-sm border border-border">
                          <div className="text-xl font-bold text-pink-600 dark:text-pink-400">
                            {String(days).padStart(2, '0')}
                          </div>
                          <div className="text-xs text-muted-foreground">দিন</div>
                        </div>
                        <div className="bg-card rounded-lg p-2 text-center shadow-sm border border-border">
                          <div className="text-xl font-bold text-pink-600 dark:text-pink-400">
                            {String(hours).padStart(2, '0')}
                          </div>
                          <div className="text-xs text-muted-foreground">ঘণ্টা</div>
                        </div>
                        <div className="bg-card rounded-lg p-2 text-center shadow-sm border border-border">
                          <div className="text-xl font-bold text-pink-600 dark:text-pink-400">
                            {String(minutes).padStart(2, '0')}
                          </div>
                          <div className="text-xs text-muted-foreground">মিনিট</div>
                        </div>
                        <div className="bg-card rounded-lg p-2 text-center shadow-sm border border-border">
                          <div className="text-xl font-bold text-pink-600 dark:text-pink-400">
                            {String(seconds).padStart(2, '0')}
                          </div>
                          <div className="text-xs text-muted-foreground">সেকেন্ড</div>
                        </div>
                      </div>
                    </div>

                    <Button variant="outline" size="lg" className="w-full">
                      <Play className="w-4 h-4" />
                      ফ্রি প্রিভিউ দেখুন
                    </Button>

                    <div className="space-y-2 pt-4 border-t border-border">
                      {courseData.features.map((feature, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm">
                          <CheckCircle className="w-4 h-4 text-primary" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Course Content */}
          <section className="section-padding">
            <div className="container-custom">
              <div className="grid lg:grid-cols-3 gap-12">
                <div className="lg:col-span-2 space-y-12">
                  {/* Course Description - Accordion Style */}
                  <div>
                    <h2 className="text-2xl font-bold mb-6 text-center">কোর্স বিবরণ</h2>
                    
                    <div className="bg-card rounded-2xl shadow-lg overflow-hidden border border-border">
                      {/* Accordion Header */}
                      <Accordion type="single" collapsible defaultValue="course-about">
                        <AccordionItem value="course-about" className="border-none">
                          <AccordionTrigger className="hover:no-underline p-0 [&[data-state=open]>div]:rounded-b-none">
                            <div className="w-full bg-gradient-to-r from-primary to-primary/80 p-4 flex items-center gap-4 rounded-t-2xl transition-all">
                              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                                <span className="text-2xl">💡</span>
                              </div>
                              <div className="text-left text-primary-foreground">
                                <h3 className="font-bold text-lg">{courseData.title}</h3>
                                <p className="text-sm text-primary-foreground/80">{courseData.subtitle}</p>
                              </div>
                            </div>
                          </AccordionTrigger>
                          
                          <AccordionContent className="p-0">
                            <div className="p-6 space-y-6">
                              {/* Main Description */}
                              <div>
                                <h4 className="text-xl font-bold text-foreground mb-3">
                                  আপনার ব্যবসা ও ক্যারিয়ারের জন্য স্মার্ট ডেভেলপমেন্ট
                                </h4>
                                <p className="text-muted-foreground leading-relaxed">
                                  <span className="text-primary font-medium">Bangladesh-এর সবচেয়ে প্র্যাক্টিক্যাল {courseData.title}</span> — নিয়মিত নতুন প্রজেক্ট যোগ করা হয়।
                                </p>
                              </div>
                              
                              <div className="border-t border-border" />
                              
                              {/* What You'll Learn */}
                              <div>
                                <h5 className="font-bold text-foreground mb-3">এই কোর্সে কী শিখবেন?</h5>
                                <ul className="space-y-2">
                                  {courseData.features.slice(0, 3).map((feature, i) => (
                                    <li key={i} className="flex items-start gap-2 text-muted-foreground">
                                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                                      <span>{feature}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                              
                              {/* Read More Button */}
                              <div className="flex justify-center pt-2">
                                <Button variant="outline" className="rounded-full px-6 gap-2">
                                  সম্পূর্ণ পড়ুন
                                  <ChevronDown className="w-4 h-4" />
                                </Button>
                              </div>
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                    </div>
                  </div>

                  {/* Who is this course for */}
                  <div>
                    <h2 className="text-2xl font-bold mb-3 text-center">কাদের জন্য এই কোর্সটি?</h2>
                    <p className="text-center text-muted-foreground mb-8">
                      এই কোর্সটি তাদের জন্য যারা AI অটোমেশন দিয়ে নিজের বিজনেস, ক্যারিয়ার, অথবা ফ্রিল্যান্সিং করতে চান
                    </p>
                    
                    <div className="space-y-4">
                      {/* Fresher */}
                      <div className="bg-card rounded-2xl shadow-md overflow-hidden border border-border">
                        <div className="bg-gradient-to-r from-primary to-primary/80 p-4 flex items-center gap-4">
                          <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                            <GraduationCap className="w-6 h-6 text-primary-foreground" />
                          </div>
                          <div className="text-primary-foreground">
                            <h3 className="font-bold text-lg">ফ্রেশার</h3>
                            <p className="text-sm text-primary-foreground/80">নতুন স্কিল শিখে ক্যারিয়ার শুরু করুন</p>
                          </div>
                        </div>
                        <div className="p-5">
                          <p className="text-muted-foreground leading-relaxed text-sm">
                            আপনি যদি একেবারে নতুন হন, তাহলে AI অটোমেশন আপনার জন্য সেরা শুরু জায়গা হতে পারে। এই স্কিল শেখার জন্য আগের কোনো অভিজ্ঞতা দরকার নেই। আপনি শিখেই লোকাল মার্কেটে ছোট বিজনেসদের জন্য অটোমেশন সেটআপ করে দিতে পারেন, অথবা ফ্রিল্যান্সিং মার্কেটপ্লেসে ক্লায়েন্টদের সার্ভিস দিতে পারেন।
                          </p>
                        </div>
                      </div>

                      {/* Freelancer */}
                      <div className="bg-card rounded-2xl shadow-md overflow-hidden border border-border">
                        <div className="bg-gradient-to-r from-primary to-primary/80 p-4 flex items-center gap-4">
                          <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                            <Users className="w-6 h-6 text-primary-foreground" />
                          </div>
                          <div className="text-primary-foreground">
                            <h3 className="font-bold text-lg">ফ্রিল্যান্সার</h3>
                            <p className="text-sm text-primary-foreground/80">AI অটোমেশন সার্ভিস দিয়ে আয় করুন</p>
                          </div>
                        </div>
                        <div className="p-5">
                          <p className="text-muted-foreground leading-relaxed text-sm">
                            AI অটোমেশন একটি হাই-ডিমান্ড স্কিল যা দিয়ে আপনি বাজারে সহজেই ক্লায়েন্ট পেতে পারবেন এবং ভালো আয় করতে পারবেন। ফাইভার, আপওয়ার্কে AI অটোমেশন সার্ভিস দিয়ে উচ্চ মূল্যে প্রজেক্ট পেতে পারবেন। একবার সেটআপ করে দিলে মাসিক রিকারিং ইনকাম তৈরি করতে পারবেন।
                          </p>
                        </div>
                      </div>

                      {/* Digital Marketer */}
                      <div className="bg-card rounded-2xl shadow-md overflow-hidden border border-border">
                        <div className="bg-gradient-to-r from-primary to-primary/80 p-4 flex items-center gap-4">
                          <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                            <BarChart3 className="w-6 h-6 text-primary-foreground" />
                          </div>
                          <div className="text-primary-foreground">
                            <h3 className="font-bold text-lg">ডিজিটাল মার্কেটার</h3>
                            <p className="text-sm text-primary-foreground/80">ক্লায়েন্টদের পেজ ম্যানেজমেন্ট অটোমেট করুন</p>
                          </div>
                        </div>
                        <div className="p-5">
                          <p className="text-muted-foreground leading-relaxed text-sm">
                            ডিজিটাল মার্কেটিং সার্ভিসে আপনার ক্লায়েন্টদের পেজ ইনবক্স, কমেন্টস ম্যানেজমেন্ট অটোমেট করে অতিরিক্ত চার্জ করতে পারেন। AI এজেন্ট দিয়ে ক্লায়েন্টদের সোশ্যাল মিডিয়া পেজের কমেন্টস, ইনবক্স অটোরিপ্লাই, এবং কাস্টমার সাপোর্ট অটোমেট করে প্রিমিয়াম সার্ভিস হিসেবে অফার করতে পারেন।
                          </p>
                        </div>
                      </div>

                      {/* Web Developer */}
                      <div className="bg-card rounded-2xl shadow-md overflow-hidden border border-border">
                        <div className="bg-gradient-to-r from-primary to-primary/80 p-4 flex items-center gap-4">
                          <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                            <Code className="w-6 h-6 text-primary-foreground" />
                          </div>
                          <div className="text-primary-foreground">
                            <h3 className="font-bold text-lg">ওয়েব ডেভেলপার</h3>
                            <p className="text-sm text-primary-foreground/80">n8n দিয়ে ব্যাকএন্ড অটোমেশন করুন</p>
                          </div>
                        </div>
                        <div className="p-5">
                          <p className="text-muted-foreground leading-relaxed text-sm">
                            ওয়েব ডেভেলপাররা n8n ব্যবহার করে সহজেই ব্যাকএন্ড অটোমেশন, API ইন্টিগ্রেশন, ও ডেটা প্রসেসিং করতে পারেন। কোড ছাড়াই বিভিন্ন সার্ভিস কানেক্ট করুন, ওয়ার্কফ্লো তৈরি করুন এবং ক্লায়েন্টের জন্য দ্রুত সলিউশন ডেলিভার করুন।
                          </p>
                        </div>
                      </div>

                      {/* E-commerce Business */}
                      <div className="bg-card rounded-2xl shadow-md overflow-hidden border border-border">
                        <div className="bg-gradient-to-r from-primary to-primary/80 p-4 flex items-center gap-4">
                          <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                            <ShoppingBag className="w-6 h-6 text-primary-foreground" />
                          </div>
                          <div className="text-primary-foreground">
                            <h3 className="font-bold text-lg">ই-কমার্স ব্যবসায়ী</h3>
                            <p className="text-sm text-primary-foreground/80">অর্ডার ও কাস্টমার সাপোর্ট অটোমেট করুন</p>
                          </div>
                        </div>
                        <div className="p-5">
                          <p className="text-muted-foreground leading-relaxed text-sm">
                            অর্ডার প্রসেসিং, ইনভেন্টরি ম্যানেজমেন্ট, এবং কাস্টমার সাপোর্ট অটোমেট করুন। AI এজেন্ট দিয়ে আপনার ই-কমার্স বিজনেস স্কেল করুন। অর্ডার ট্র্যাকিং এবং নোটিফিকেশন সিস্টেম অটোমেট করুন। AI চ্যাটবট দিয়ে কাস্টমার কোয়েরি হ্যান্ডেল করুন।
                          </p>
                        </div>
                      </div>

                      {/* Agency Owner */}
                      <div className="bg-card rounded-2xl shadow-md overflow-hidden border border-border">
                        <div className="bg-gradient-to-r from-primary to-primary/80 p-4 flex items-center gap-4">
                          <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                            <Building2 className="w-6 h-6 text-primary-foreground" />
                          </div>
                          <div className="text-primary-foreground">
                            <h3 className="font-bold text-lg">এজেন্সি মালিক</h3>
                            <p className="text-sm text-primary-foreground/80">ক্লায়েন্টদের জন্য অটোমেশন সলিউশন তৈরি করুন</p>
                          </div>
                        </div>
                        <div className="p-5">
                          <p className="text-muted-foreground leading-relaxed text-sm">
                            আপনার যদি এজেন্সি থাকে — সেটা মার্কেটিং, ওয়েব ডেভেলপমেন্ট বা বিজনেস কনসালটেন্সি — তাহলে এই কোর্স আপনাকে ক্লায়েন্টদের জন্য হাই-ভ্যালু AI ও অটোমেশন সলিউশন দিতে শিখাবে। আপনি ক্লায়েন্টের জন্য চ্যাটবট, লিড জেনারেশন ফানেল, অর্ডার প্রসেসিং, রিপোর্টিং সবকিছু একদম অটোমেট করতে পারবেন।
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Curriculum */}
                  <div>
                    <h2 className="text-2xl font-bold mb-6">কোর্স কারিকুলাম</h2>
                    <Accordion type="single" collapsible className="space-y-3">
                      {courseData.curriculum.map((module, index) => (
                        <AccordionItem 
                          key={index} 
                          value={`module-${index}`}
                          className="glass-card rounded-xl px-4 border-none"
                        >
                          <AccordionTrigger className="hover:no-underline py-4">
                            <div className="flex items-center gap-3">
                              <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary text-sm font-medium">
                                {index + 1}
                              </span>
                              <span className="font-medium text-left">{module.title}</span>
                            </div>
                          </AccordionTrigger>
                          <AccordionContent className="pb-4">
                            <ul className="space-y-2 ml-11">
                              {module.lessons.map((lesson, i) => (
                                <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                                  <Play className="w-3.5 h-3.5" />
                                  {lesson}
                                </li>
                              ))}
                            </ul>
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </div>

                  {/* Payment Section */}
                  <div ref={paymentSectionRef}>
                    <PaymentSection price={courseData.price} originalPrice={courseData.originalPrice} />
                  </div>

                  {/* Contact/Call Section */}
                  <div className="bg-sky-50 dark:bg-sky-950/30 rounded-2xl p-8 border-2 border-dashed border-sky-200 dark:border-sky-800 text-center">
                    <p className="text-lg text-foreground mb-2">
                      কিনতে কোনো সমস্যা হলে বা কিছু জানার প্রয়োজন হলে
                    </p>
                    <h3 className="text-xl font-bold text-foreground mb-4">কল করুন</h3>
                    <a 
                      href="tel:+8801797339978" 
                      className="inline-flex items-center gap-3 bg-pink-500 hover:bg-pink-600 text-white font-bold px-8 py-4 rounded-xl transition-all hover:scale-105 shadow-lg"
                    >
                      <Phone className="w-5 h-5" />
                      <span className="text-lg">+880 1797-339978</span>
                    </a>
                  </div>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                  <div className="glass-card rounded-2xl p-6">
                    <h3 className="font-semibold mb-4">এই কোর্সে যা থাকছে</h3>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 text-sm">
                        <BookOpen className="w-5 h-5 text-primary" />
                        <span>১০০+ ভিডিও লেকচার</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <Download className="w-5 h-5 text-primary" />
                        <span>ডাউনলোডেবল রিসোর্স</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <MessageCircle className="w-5 h-5 text-primary" />
                        <span>Q&A সাপোর্ট</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <Award className="w-5 h-5 text-primary" />
                        <span>সার্টিফিকেট</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default CourseDetail;
