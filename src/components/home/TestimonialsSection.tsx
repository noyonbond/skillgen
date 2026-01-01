import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "মোহাম্মদ রাকিব",
    role: "ওয়েব ডেভেলপার",
    company: "ফ্রিল্যান্সার",
    image: null,
    rating: 5,
    text: "শিক্ষা একাডেমির ওয়েব ডেভেলপমেন্ট কোর্সটি আমার জীবন বদলে দিয়েছে। এখন আমি মাসে ৫০,০০০+ টাকা আয় করছি ফ্রিল্যান্সিং থেকে।",
  },
  {
    id: 2,
    name: "ফাতিমা আক্তার",
    role: "ডিজিটাল মার্কেটার",
    company: "ABC Company",
    image: null,
    rating: 5,
    text: "মেন্টররা অসাধারণ! প্রতিটি ক্লাসে প্র্যাক্টিক্যাল উদাহরণ দিয়ে শেখান। কোর্স শেষে জব পেতে মাত্র ২ সপ্তাহ লেগেছে।",
  },
  {
    id: 3,
    name: "আহমেদ হাসান",
    role: "গ্রাফিক ডিজাইনার",
    company: "Design Studio",
    image: null,
    rating: 5,
    text: "সাপোর্ট টিম সবসময় সাহায্য করে। যেকোনো সমস্যায় তারা দ্রুত সমাধান দেয়। সার্টিফিকেটটি LinkedIn-এ শেয়ার করে অনেক অফার পেয়েছি।",
  },
  {
    id: 4,
    name: "নাফিসা জামান",
    role: "ফুল স্ট্যাক ডেভেলপার",
    company: "Tech Startup",
    image: null,
    rating: 5,
    text: "বাংলায় এত কোয়ালিটি কন্টেন্ট আগে পাইনি। প্রজেক্ট-বেসড লার্নিং সত্যিই কার্যকর। এখন নিজেই প্রজেক্ট করতে পারি।",
  },
  {
    id: 5,
    name: "সাইফুল ইসলাম",
    role: "ভিডিও এডিটর",
    company: "YouTube Creator",
    image: null,
    rating: 5,
    text: "কোর্স করার পর আমার YouTube চ্যানেলের ভিডিও কোয়ালিটি অনেক বেড়েছে। এখন ক্লায়েন্টদের জন্যও কাজ করছি।",
  },
  {
    id: 6,
    name: "তানভীর রহমান",
    role: "ডাটা অ্যানালিস্ট",
    company: "E-commerce Company",
    image: null,
    rating: 5,
    text: "ডাটা সায়েন্স কোর্সটি অসাধারণ! জিরো থেকে শুরু করে এখন প্রফেশনাল লেভেলে কাজ করছি। স্যালারি ডাবল হয়ে গেছে।",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="section-padding" id="reviews">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            সাফল্যের গল্প
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            শিক্ষার্থীরা{" "}
            <span className="gradient-text">কী বলছেন?</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            হাজারো শিক্ষার্থী তাদের ক্যারিয়ার গড়েছে আমাদের সাথে
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="glass-card rounded-2xl p-6 hover-lift animate-fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Quote Icon */}
              <Quote className="w-10 h-10 text-primary/20 mb-4" />

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-amber-500 fill-amber-500" />
                ))}
              </div>

              {/* Text */}
              <p className="text-muted-foreground leading-relaxed mb-6">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-border/50">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground font-semibold">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-semibold">{testimonial.name}</h4>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.role}, {testimonial.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
