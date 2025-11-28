import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";
import logo from "@/assets/gurumisha-logo.png";

const Hero = () => {
  const scrollToMission = () => {
    document.getElementById('mission')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary via-primary/90 to-primary/80">
      {/* Abstract background shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -right-1/4 w-[800px] h-[800px] bg-secondary/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] bg-secondary/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border-2 border-primary-foreground/10 rounded-full" />
      </div>

      <div className="container mx-auto px-4 relative z-10 text-center animate-fade-in">
        <div className="mb-8">
          <img 
            src={logo} 
            alt="Gurumisha Boychild Initiative Logo" 
            className="h-48 md:h-64 lg:h-72 w-auto mx-auto drop-shadow-2xl"
          />
        </div>
        <div className="w-32 h-1 bg-secondary mx-auto mb-12" />
        <p className="text-xl md:text-2xl lg:text-3xl text-primary-foreground font-inter italic mb-16 max-w-3xl mx-auto">
          Amplifying the Man's Voice
        </p>
        <Button 
          onClick={scrollToMission}
          size="lg"
          variant="secondary"
          className="group font-semibold text-lg px-8 py-6"
        >
          Discover Our Mission
          <ArrowDown className="ml-2 w-5 h-5 group-hover:translate-y-1 transition-transform" />
        </Button>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary-foreground/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-2 bg-primary-foreground/50 rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
