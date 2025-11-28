import { Eye, HandHeart, Zap } from "lucide-react";

const Pillars = () => {
  const pillars = [
    {
      icon: Eye,
      title: "Visibility",
      description: "Men speaking about their fears, frustrations, and real experiences without judgment.",
      gradient: "from-primary to-primary/80"
    },
    {
      icon: HandHeart,
      title: "Belonging",
      description: "Ensuring every voice finds support, not isolation. A community that stands together.",
      gradient: "from-secondary to-secondary/80"
    },
    {
      icon: Zap,
      title: "Momentum",
      description: "Each voice inspires another. Creating a ripple effect of courage and authenticity.",
      gradient: "from-primary to-secondary"
    }
  ];

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Abstract decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-5xl md:text-6xl font-black mb-6">
            Our <span className="text-gradient-primary">Three Pillars</span>
          </h2>
          <p className="text-xl text-foreground/70 font-inter max-w-2xl mx-auto">
            The foundation of everything we do to create lasting change
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pillars.map((pillar, index) => (
            <div
              key={pillar.title}
              className="group relative animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl transform group-hover:scale-105 transition-transform duration-300" />
              <div className="relative p-8 rounded-2xl border-2 border-border hover:border-primary/30 transition-all bg-background/80 backdrop-blur-sm">
                <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${pillar.gradient} flex items-center justify-center mb-6 transform group-hover:rotate-6 transition-transform duration-300`}>
                  <pillar.icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-3xl font-bold mb-4">{pillar.title}</h3>
                <p className="text-lg text-foreground/70 font-inter leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-primary/5 via-secondary/5 to-primary/5 rounded-2xl p-8 border-2 border-primary/10">
            <p className="text-xl md:text-2xl font-inter text-foreground/80 italic">
              "Together, these pillars create an ecosystem where men feel safe to share, 
              supported in their journey, and inspired to continue the conversation."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pillars;
