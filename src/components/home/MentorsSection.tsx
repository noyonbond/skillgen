import { Linkedin, Github, Globe } from "lucide-react";

const mentors = [
  {
    id: 1,
    name: "আরিফ রহমান",
    role: "সিনিয়র সফটওয়্যার ইঞ্জিনিয়ার",
    expertise: "ওয়েব ডেভেলপমেন্ট",
    experience: "১০+ বছর",
    students: "৫,০০০+",
    color: "from-blue-500 to-cyan-500",
  },
  {
    id: 2,
    name: "সাবরিনা আহমেদ",
    role: "ডিজিটাল মার্কেটিং হেড",
    expertise: "ডিজিটাল মার্কেটিং",
    experience: "৮+ বছর",
    students: "৩,৫০০+",
    color: "from-purple-500 to-pink-500",
  },
  {
    id: 3,
    name: "তানভীর খান",
    role: "ক্রিয়েটিভ ডিরেক্টর",
    expertise: "গ্রাফিক ডিজাইন",
    experience: "১২+ বছর",
    students: "২,৮০০+",
    color: "from-orange-500 to-red-500",
  },
  {
    id: 4,
    name: "রাশেদ হোসেন",
    role: "ডাটা সায়েন্টিস্ট",
    expertise: "ডাটা সায়েন্স ও ML",
    experience: "৭+ বছর",
    students: "১,৫০০+",
    color: "from-green-500 to-teal-500",
  },
];

const MentorsSection = () => {
  return (
    <section className="section-padding bg-secondary/30" id="mentors">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            আমাদের মেন্টর
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            ইন্ডাস্ট্রি{" "}
            <span className="gradient-text">এক্সপার্টদের</span> কাছ থেকে শিখুন
          </h2>
          <p className="text-muted-foreground text-lg">
            অভিজ্ঞ প্রফেশনালদের গাইডেন্সে আপনার ক্যারিয়ার গড়ুন
          </p>
        </div>

        {/* Mentors Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {mentors.map((mentor, index) => (
            <div
              key={mentor.id}
              className="group glass-card rounded-2xl overflow-hidden hover-lift animate-fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Avatar */}
              <div className={`aspect-square bg-gradient-to-br ${mentor.color} flex items-center justify-center relative`}>
                <div className="w-32 h-32 rounded-full bg-card/90 flex items-center justify-center text-5xl font-bold text-foreground">
                  {mentor.name.charAt(0)}
                </div>
                
                {/* Social Links */}
                <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a href="#" className="w-9 h-9 rounded-full bg-card/90 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a href="#" className="w-9 h-9 rounded-full bg-card/90 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">
                    <Github className="w-4 h-4" />
                  </a>
                  <a href="#" className="w-9 h-9 rounded-full bg-card/90 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">
                    <Globe className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Info */}
              <div className="p-5 text-center">
                <h3 className="font-semibold text-lg mb-1">{mentor.name}</h3>
                <p className="text-sm text-primary font-medium mb-2">{mentor.expertise}</p>
                <p className="text-sm text-muted-foreground mb-4">{mentor.role}</p>
                
                <div className="flex justify-center gap-4 text-sm">
                  <div>
                    <span className="font-semibold text-foreground">{mentor.experience}</span>
                    <p className="text-muted-foreground text-xs">অভিজ্ঞতা</p>
                  </div>
                  <div className="w-px bg-border" />
                  <div>
                    <span className="font-semibold text-foreground">{mentor.students}</span>
                    <p className="text-muted-foreground text-xs">শিক্ষার্থী</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MentorsSection;
