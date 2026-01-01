import { Search, CreditCard, Play, Award } from "lucide-react";

const steps = [
  {
    icon: Search,
    step: "০১",
    title: "কোর্স বাছাই করুন",
    description: "আপনার পছন্দ ও ক্যারিয়ার গোল অনুযায়ী সঠিক কোর্স খুঁজে নিন।",
  },
  {
    icon: CreditCard,
    step: "০২",
    title: "এনরোল করুন",
    description: "সহজ পেমেন্ট অপশনে কোর্সে এনরোল করুন। EMI সুবিধাও আছে।",
  },
  {
    icon: Play,
    step: "০৩",
    title: "শেখা শুরু করুন",
    description: "ভিডিও লেকচার দেখুন, অ্যাসাইনমেন্ট করুন, লাইভ ক্লাসে অংশ নিন।",
  },
  {
    icon: Award,
    step: "০৪",
    title: "সার্টিফিকেট পান",
    description: "কোর্স কমপ্লিট করে ভেরিফায়েড সার্টিফিকেট অর্জন করুন।",
  },
];

const ProcessSection = () => {
  return (
    <section className="section-padding bg-gradient-to-b from-secondary/30 to-background">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            শেখার প্রক্রিয়া
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            কীভাবে{" "}
            <span className="gradient-text">শেখা শুরু</span> করবেন?
          </h2>
          <p className="text-muted-foreground text-lg">
            মাত্র ৪টি সহজ ধাপে আপনার শেখার যাত্রা শুরু করুন
          </p>
        </div>

        {/* Process Steps */}
        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-primary/20 via-primary to-primary/20 -translate-y-1/2" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div
                key={index}
                className="relative group animate-fade-up"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                {/* Card */}
                <div className="glass-card rounded-2xl p-6 text-center hover-lift relative z-10 bg-card">
                  {/* Step Number */}
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-bold flex items-center justify-center">
                    {step.step}
                  </div>

                  {/* Icon */}
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform duration-300">
                    <step.icon className="w-8 h-8 text-primary" />
                  </div>

                  <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
