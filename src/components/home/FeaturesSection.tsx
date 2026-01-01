import { BookOpen, Users, Briefcase, Clock, Award, HeadphonesIcon } from "lucide-react";

const features = [
  {
    icon: BookOpen,
    title: "বাস্তবভিত্তিক শিক্ষা",
    description: "থিওরি নয়, প্র্যাক্টিক্যাল প্রজেক্ট দিয়ে শিখুন। ইন্ডাস্ট্রি স্ট্যান্ডার্ড টুলস ব্যবহার করুন।",
  },
  {
    icon: Users,
    title: "অভিজ্ঞ মেন্টর",
    description: "ইন্ডাস্ট্রি এক্সপার্টদের কাছ থেকে সরাসরি শিখুন। লাইভ সেশনে প্রশ্ন করুন।",
  },
  {
    icon: Briefcase,
    title: "ক্যারিয়ার সাপোর্ট",
    description: "রিজিউমি রিভিউ, মক ইন্টারভিউ ও জব প্লেসমেন্ট সাপোর্ট পান।",
  },
  {
    icon: Clock,
    title: "লাইফটাইম এক্সেস",
    description: "একবার এনরোল করুন, সারাজীবন শিখুন। আপডেটেড কন্টেন্ট ফ্রি পান।",
  },
  {
    icon: Award,
    title: "সার্টিফিকেট",
    description: "কোর্স শেষে ভেরিফায়েড সার্টিফিকেট পান। LinkedIn-এ শেয়ার করুন।",
  },
  {
    icon: HeadphonesIcon,
    title: "২৪/৭ সাপোর্ট",
    description: "যেকোনো সমস্যায় আমাদের সাপোর্ট টিম সবসময় আপনার পাশে।",
  },
];

const FeaturesSection = () => {
  return (
    <section className="section-padding bg-secondary/30">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            কেন আমরা সেরা
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            কেন আমাদের{" "}
            <span className="gradient-text">বেছে নেবেন?</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            আমরা শুধু কোর্স বিক্রি করি না, আপনার সাফল্য নিশ্চিত করি
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group glass-card rounded-2xl p-6 hover-lift animate-fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
