import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Clock, Users, Star, Search, Filter } from "lucide-react";

const allCourses = [
  {
    id: 1,
    title: "ওয়েব ডেভেলপমেন্ট বুটক্যাম্প",
    description: "HTML, CSS, JavaScript, React সহ সম্পূর্ণ ওয়েব ডেভেলপমেন্ট শিখুন। প্রজেক্ট-বেসড লার্নিং।",
    duration: "৬ মাস",
    students: "২,৫০০+",
    rating: 4.9,
    level: "শুরু থেকে",
    price: "৮,৯৯৯",
    originalPrice: "১৫,০০০",
    category: "ডেভেলপমেন্ট",
    color: "from-blue-500 to-cyan-500",
  },
  {
    id: 2,
    title: "ডিজিটাল মার্কেটিং মাস্টারক্লাস",
    description: "SEO, Social Media, Google Ads, Content Marketing সহ সম্পূর্ণ ডিজিটাল মার্কেটিং।",
    duration: "৪ মাস",
    students: "১,৮০০+",
    rating: 4.8,
    level: "সব লেভেল",
    price: "৬,৯৯৯",
    originalPrice: "১২,০০০",
    category: "মার্কেটিং",
    color: "from-purple-500 to-pink-500",
  },
  {
    id: 3,
    title: "গ্রাফিক ডিজাইন প্রফেশনাল",
    description: "Photoshop, Illustrator, Figma দিয়ে প্রফেশনাল গ্রাফিক ডিজাইন শিখুন।",
    duration: "৫ মাস",
    students: "১,২০০+",
    rating: 4.9,
    level: "শুরু থেকে",
    price: "৭,৪৯৯",
    originalPrice: "১৩,০০০",
    category: "ডিজাইন",
    color: "from-orange-500 to-red-500",
  },
  {
    id: 4,
    title: "ডাটা সায়েন্স উইথ পাইথন",
    description: "Python, Pandas, NumPy, Machine Learning সহ ডাটা সায়েন্স ক্যারিয়ার গড়ুন।",
    duration: "৮ মাস",
    students: "৯০০+",
    rating: 4.7,
    level: "ইন্টারমিডিয়েট",
    price: "১২,৯৯৯",
    originalPrice: "২০,০০০",
    category: "ডাটা সায়েন্স",
    color: "from-green-500 to-teal-500",
  },
  {
    id: 5,
    title: "ভিডিও এডিটিং মাস্টারি",
    description: "Premiere Pro, After Effects দিয়ে প্রফেশনাল ভিডিও এডিট ও মোশন গ্রাফিক্স।",
    duration: "৩ মাস",
    students: "১,৫০০+",
    rating: 4.8,
    level: "শুরু থেকে",
    price: "৫,৯৯৯",
    originalPrice: "১০,০০০",
    category: "ভিডিও",
    color: "from-indigo-500 to-purple-500",
  },
  {
    id: 6,
    title: "ফ্রিল্যান্সিং মাস্টারক্লাস",
    description: "Upwork, Fiverr-এ সফল ফ্রিল্যান্সার হওয়ার কমপ্লিট গাইড ও স্ট্র্যাটেজি।",
    duration: "২ মাস",
    students: "৩,০০০+",
    rating: 4.9,
    level: "সব লেভেল",
    price: "৩,৯৯৯",
    originalPrice: "৮,০০০",
    category: "ফ্রিল্যান্সিং",
    color: "from-amber-500 to-orange-500",
  },
  {
    id: 7,
    title: "মোবাইল অ্যাপ ডেভেলপমেন্ট",
    description: "React Native দিয়ে Android ও iOS অ্যাপ তৈরি করুন। একবার কোড, দুই প্ল্যাটফর্ম।",
    duration: "৫ মাস",
    students: "৮০০+",
    rating: 4.7,
    level: "ইন্টারমিডিয়েট",
    price: "৯,৯৯৯",
    originalPrice: "১৬,০০০",
    category: "ডেভেলপমেন্ট",
    color: "from-cyan-500 to-blue-500",
  },
  {
    id: 8,
    title: "UI/UX ডিজাইন ফান্ডামেন্টালস",
    description: "ইউজার রিসার্চ থেকে প্রোটোটাইপিং পর্যন্ত সম্পূর্ণ UI/UX ডিজাইন প্রসেস।",
    duration: "৪ মাস",
    students: "৬০০+",
    rating: 4.8,
    level: "শুরু থেকে",
    price: "৬,৪৯৯",
    originalPrice: "১১,০০০",
    category: "ডিজাইন",
    color: "from-pink-500 to-rose-500",
  },
];

const categories = ["সব", "ডেভেলপমেন্ট", "মার্কেটিং", "ডিজাইন", "ডাটা সায়েন্স", "ভিডিও", "ফ্রিল্যান্সিং"];

const Courses = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("সব");

  const filteredCourses = allCourses.filter((course) => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "সব" || course.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <Helmet>
        <title>কোর্সসমূহ - শিক্ষা একাডেমি</title>
        <meta name="description" content="বাংলাদেশের সেরা অনলাইন কোর্স। ওয়েব ডেভেলপমেন্ট, ডিজিটাল মার্কেটিং, গ্রাফিক ডিজাইন এবং আরও অনেক কিছু শিখুন।" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navbar />
        
        <main className="pt-24 pb-16">
          <div className="container-custom">
            {/* Header */}
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h1 className="text-3xl md:text-4xl font-bold mb-4">
                আমাদের{" "}
                <span className="gradient-text">কোর্সসমূহ</span>
              </h1>
              <p className="text-muted-foreground text-lg">
                আপনার ক্যারিয়ার গোল অনুযায়ী সঠিক কোর্স বেছে নিন
              </p>
            </div>

            {/* Search & Filter */}
            <div className="flex flex-col md:flex-row gap-4 mb-8">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  placeholder="কোর্স খুঁজুন..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 h-12"
                />
              </div>
              <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0">
                <Filter className="w-5 h-5 text-muted-foreground shrink-0" />
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(category)}
                    className="whitespace-nowrap"
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>

            {/* Courses Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredCourses.map((course, index) => (
                <Link
                  key={course.id}
                  to={`/courses/${course.id}`}
                  className="group glass-card rounded-2xl overflow-hidden hover-lift animate-fade-up"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  {/* Thumbnail */}
                  <div className={`aspect-video bg-gradient-to-br ${course.color} p-4 flex items-end`}>
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-full bg-card/90 text-xs font-medium">
                        {course.category}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-4 space-y-3">
                    <h3 className="font-semibold group-hover:text-primary transition-colors line-clamp-2">
                      {course.title}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {course.description}
                    </p>

                    {/* Meta */}
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {course.duration}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="w-3.5 h-3.5" />
                        {course.students}
                      </span>
                      <span className="flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                        {course.rating}
                      </span>
                    </div>

                    {/* Price */}
                    <div className="flex items-center justify-between pt-3 border-t border-border/50">
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-bold text-primary">৳{course.price}</span>
                        <span className="text-xs text-muted-foreground line-through">৳{course.originalPrice}</span>
                      </div>
                      <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary">
                        {course.level}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {filteredCourses.length === 0 && (
              <div className="text-center py-16">
                <p className="text-muted-foreground text-lg">কোনো কোর্স পাওয়া যায়নি</p>
              </div>
            )}
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Courses;
