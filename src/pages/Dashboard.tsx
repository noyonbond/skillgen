import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  GraduationCap, BookOpen, Award, Clock, Play, 
  Download, User, Settings, LogOut, Menu, X,
  ChevronRight, Bell
} from "lucide-react";

const enrolledCourses = [
  {
    id: 1,
    title: "ওয়েব ডেভেলপমেন্ট বুটক্যাম্প",
    progress: 65,
    totalLessons: 120,
    completedLessons: 78,
    nextLesson: "React Hooks Deep Dive",
    color: "from-blue-500 to-cyan-500",
  },
  {
    id: 2,
    title: "ডিজিটাল মার্কেটিং মাস্টারক্লাস",
    progress: 30,
    totalLessons: 80,
    completedLessons: 24,
    nextLesson: "Google Ads Campaign Setup",
    color: "from-purple-500 to-pink-500",
  },
  {
    id: 3,
    title: "গ্রাফিক ডিজাইন প্রফেশনাল",
    progress: 100,
    totalLessons: 90,
    completedLessons: 90,
    nextLesson: null,
    color: "from-orange-500 to-red-500",
  },
];

const certificates = [
  {
    id: 1,
    course: "গ্রাফিক ডিজাইন প্রফেশনাল",
    date: "১৫ ডিসেম্বর ২০২৪",
    downloadUrl: "#",
  },
];

const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const stats = [
    { icon: BookOpen, label: "এনরোল কোর্স", value: "৩" },
    { icon: Play, label: "সম্পন্ন লেসন", value: "১৯২" },
    { icon: Award, label: "সার্টিফিকেট", value: "১" },
    { icon: Clock, label: "মোট সময়", value: "১২০ ঘণ্টা" },
  ];

  return (
    <>
      <Helmet>
        <title>ড্যাশবোর্ড - শিক্ষা একাডেমি</title>
        <meta name="description" content="আপনার শেখার অগ্রগতি ট্র্যাক করুন।" />
      </Helmet>

      <div className="min-h-screen bg-background flex">
        {/* Sidebar */}
        <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-card border-r border-border transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 transition-transform duration-300`}>
          <div className="flex flex-col h-full">
            {/* Logo */}
            <div className="p-4 border-b border-border">
              <Link to="/" className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 text-primary-foreground" />
                </div>
                <span className="text-lg font-bold gradient-text">শিক্ষা একাডেমি</span>
              </Link>
            </div>

            {/* Nav */}
            <nav className="flex-1 p-4 space-y-1">
              <Link to="/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-primary/10 text-primary font-medium">
                <BookOpen className="w-5 h-5" />
                <span>আমার কোর্স</span>
              </Link>
              <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-secondary transition-colors">
                <Award className="w-5 h-5" />
                <span>সার্টিফিকেট</span>
              </a>
              <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-secondary transition-colors">
                <User className="w-5 h-5" />
                <span>প্রোফাইল</span>
              </a>
              <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-secondary transition-colors">
                <Settings className="w-5 h-5" />
                <span>সেটিংস</span>
              </a>
            </nav>

            {/* Logout */}
            <div className="p-4 border-t border-border">
              <Link to="/" className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors">
                <LogOut className="w-5 h-5" />
                <span>লগআউট</span>
              </Link>
            </div>
          </div>
        </aside>

        {/* Overlay */}
        {sidebarOpen && (
          <div 
            className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Main Content */}
        <main className="flex-1 min-h-screen">
          {/* Header */}
          <header className="sticky top-0 z-30 bg-card/80 backdrop-blur-xl border-b border-border">
            <div className="flex items-center justify-between px-4 md:px-6 h-16">
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setSidebarOpen(true)}
                  className="lg:hidden p-2 rounded-lg hover:bg-secondary"
                >
                  <Menu className="w-5 h-5" />
                </button>
                <h1 className="text-xl font-semibold">আমার ড্যাশবোর্ড</h1>
              </div>
              <div className="flex items-center gap-3">
                <button className="relative p-2 rounded-lg hover:bg-secondary">
                  <Bell className="w-5 h-5" />
                  <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-accent" />
                </button>
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground font-medium">
                  র
                </div>
              </div>
            </div>
          </header>

          <div className="p-4 md:p-6 space-y-8">
            {/* Welcome */}
            <div className="glass-card rounded-2xl p-6 bg-gradient-to-r from-primary/10 to-accent/10">
              <h2 className="text-2xl font-bold mb-2">স্বাগতম, রাকিব! 👋</h2>
              <p className="text-muted-foreground">আপনার শেখার যাত্রা চালিয়ে যান। আজকে নতুন কিছু শিখুন!</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {stats.map((stat, index) => (
                <div key={index} className="glass-card rounded-xl p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <stat.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold">{stat.value}</div>
                      <div className="text-xs text-muted-foreground">{stat.label}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Enrolled Courses */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">এনরোল করা কোর্স</h2>
                <Link to="/courses" className="text-sm text-primary hover:underline">
                  আরও কোর্স দেখুন
                </Link>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {enrolledCourses.map((course) => (
                  <div key={course.id} className="glass-card rounded-2xl overflow-hidden hover-lift">
                    <div className={`h-3 bg-gradient-to-r ${course.color}`} />
                    <div className="p-5 space-y-4">
                      <h3 className="font-semibold line-clamp-1">{course.title}</h3>
                      
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">অগ্রগতি</span>
                          <span className="font-medium">{course.progress}%</span>
                        </div>
                        <Progress value={course.progress} className="h-2" />
                        <p className="text-xs text-muted-foreground">
                          {course.completedLessons}/{course.totalLessons} লেসন সম্পন্ন
                        </p>
                      </div>

                      {course.nextLesson ? (
                        <Button size="sm" variant="gradient" className="w-full">
                          <Play className="w-4 h-4" />
                          চালিয়ে যান
                        </Button>
                      ) : (
                        <Button size="sm" variant="outline" className="w-full">
                          <Award className="w-4 h-4" />
                          সার্টিফিকেট
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Certificates */}
            {certificates.length > 0 && (
              <div>
                <h2 className="text-xl font-semibold mb-4">সার্টিফিকেট</h2>
                <div className="space-y-3">
                  {certificates.map((cert) => (
                    <div key={cert.id} className="glass-card rounded-xl p-4 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
                          <Award className="w-6 h-6 text-primary-foreground" />
                        </div>
                        <div>
                          <h4 className="font-medium">{cert.course}</h4>
                          <p className="text-sm text-muted-foreground">অর্জিত: {cert.date}</p>
                        </div>
                      </div>
                      <Button size="sm" variant="outline">
                        <Download className="w-4 h-4" />
                        ডাউনলোড
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </>
  );
};

export default Dashboard;
