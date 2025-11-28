import { Megaphone, Users, Heart } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const Mission = () => {
  return (
    <section id="mission" className="py-24 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-16 animate-fade-in">
          <h2 className="text-5xl md:text-6xl font-black mb-6 text-gradient-primary">
            Our Mission
          </h2>
          <p className="text-xl md:text-2xl text-foreground/80 font-inter leading-relaxed">
            Creating spaces where men can speak publicly without fear or ridicule
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-16">
          <Card className="border-2 border-primary/20 hover:border-primary/40 transition-all shadow-soft hover:shadow-medium">
            <CardContent className="p-8">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center mb-6">
                <Megaphone className="w-8 h-8 text-primary-foreground" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gradient-primary">Voice & Advocacy</h3>
              <p className="text-lg text-foreground/70 font-inter mb-4">
                70% of our work focuses on advocacy - ensuring men can speak up about their real experiences and challenges.
              </p>
              <p className="text-base text-foreground/60 font-inter italic">
                We intend public advocacy and cultural shift from where men are afraid to speak up.
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 border-secondary/20 hover:border-secondary/40 transition-all shadow-soft hover:shadow-medium">
            <CardContent className="p-8">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-secondary to-secondary/80 flex items-center justify-center mb-6">
                <Users className="w-8 h-8 text-secondary-foreground" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gradient-accent">Support Circles</h3>
              <p className="text-lg text-foreground/70 font-inter mb-4">
                30% of our efforts provide direct support - listening, understanding and lifting up those who need it most.
              </p>
              <p className="text-base text-foreground/60 font-inter italic">
                Through advocacy, we create the foundation for meaningful support.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="max-w-3xl mx-auto text-center bg-muted/50 rounded-2xl p-8 border-2 border-primary/10">
          <Heart className="w-12 h-12 text-secondary mx-auto mb-4" />
          <h3 className="text-2xl font-bold mb-4">Primary Objective</h3>
          <p className="text-xl text-foreground/80 font-inter leading-relaxed">
            To increase public moments where men's real experiences and challenges are heard without fear and ridicule
          </p>
        </div>
      </div>
    </section>
  );
};

export default Mission;
