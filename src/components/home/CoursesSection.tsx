import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Clock, Users, Star, ArrowRight } from "lucide-react";

const courses = [
  {
    id: 1,
    title: "ওয়েব ডেভেলপমেন্ট বুটক্যাম্প",
    description: "HTML, CSS, JavaScript, React সহ সম্পূর্ণ ওয়েব ডেভেলপমেন্ট শিখুন।",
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
    description: "SEO, Social Media, Google Ads সহ সম্পূর্ণ ডিজিটাল মার্কেটিং।",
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
    description: "Photoshop, Illustrator, Figma দিয়ে প্রফেশনাল ডিজাইন শিখুন।",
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
    description: "Python, Pandas, ML সহ ডাটা সায়েন্স ক্যারিয়ার গড়ুন।",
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
    description: "Premiere Pro, After Effects দিয়ে প্রফেশনাল ভিডিও এডিট।",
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
    description: "Upwork, Fiverr-এ সফল ফ্রিল্যান্সার হওয়ার কমপ্লিট গাইড।",
    duration: "২ মাস",
    students: "৩,০০০+",
    rating: 4.9,
    level: "সব লেভেল",
    price: "৩,৯৯৯",
    originalPrice: "৮,০০০",
    category: "ফ্রিল্যান্সিং",
    color: "from-amber-500 to-orange-500",
  },
];

const CoursesSection = () => {
  return (
    <section className="section-padding">
      <div className="container-custom">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              জনপ্রিয় কোর্স
            </span>
            <h2 className="text-3xl md:text-4xl font-bold">
              আমাদের{" "}
              <span className="gradient-text">কোর্সসমূহ</span>
            </h2>
          </div>
          <Link to="/courses">
            <Button variant="outline" className="group">
              সব কোর্স দেখুন
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>

        {/* Courses Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course, index) => (
            <Link
              key={course.id}
              to={`/courses/${course.id}`}
              className="group glass-card rounded-2xl overflow-hidden hover-lift animate-fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Thumbnail */}
              <div className={`aspect-video bg-gradient-to-br ${course.color} p-6 flex items-end`}>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-card/90 text-xs font-medium">
                    {course.category}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-card/90 text-xs font-medium">
                    {course.level}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5 space-y-4">
                <h3 className="font-semibold text-lg group-hover:text-primary transition-colors line-clamp-2">
                  {course.title}
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {course.description}
                </p>

                {/* Meta */}
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {course.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    {course.students}
                  </span>
                  <span className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                    {course.rating}
                  </span>
                </div>

                {/* Price */}
                <div className="flex items-center justify-between pt-4 border-t border-border/50">
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-bold text-primary">৳{course.price}</span>
                    <span className="text-sm text-muted-foreground line-through">৳{course.originalPrice}</span>
                  </div>
                  <Button size="sm" variant="gradient">
                    এনরোল করুন
                  </Button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoursesSection;
