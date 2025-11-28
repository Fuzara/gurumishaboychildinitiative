import { Users, Shield, TrendingUp } from "lucide-react";

const Brotherhood = () => {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-5xl md:text-6xl font-black mb-6">
              The Power of <span className="text-gradient-primary">Brotherhood</span>
            </h2>
            <p className="text-xl md:text-2xl text-foreground/70 font-inter italic">
              Being your brother's keeper
            </p>
          </div>

          <div className="bg-gradient-to-br from-muted/50 to-muted/30 rounded-3xl p-10 mb-12 border-2 border-primary/10">
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div className="text-center">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center mx-auto mb-4">
                  <Users className="w-10 h-10 text-primary-foreground" />
                </div>
                <h3 className="text-2xl font-bold mb-3">Hero</h3>
                <p className="text-lg text-foreground/70 font-inter">Brotherhood</p>
              </div>

              <div className="text-center">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-secondary to-secondary/80 flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-10 h-10 text-secondary-foreground" />
                </div>
                <h3 className="text-2xl font-bold mb-3">Action</h3>
                <p className="text-lg text-foreground/70 font-inter">Shielding each other as brothers</p>
              </div>

              <div className="text-center">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-10 h-10 text-primary-foreground" />
                </div>
                <h3 className="text-2xl font-bold mb-3">Outcome</h3>
                <p className="text-lg text-foreground/70 font-inter">A voice that can finally rise</p>
              </div>
            </div>

            <div className="text-center pt-8 border-t-2 border-primary/10">
              <p className="text-2xl md:text-3xl font-bold mb-4">Safe Ground</p>
              <p className="text-xl text-foreground/80 font-inter">
                Safe to speak • Non-judgmental • Supportive
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-primary/5 rounded-2xl p-8 border-2 border-primary/20">
              <h4 className="text-2xl font-bold mb-4 text-primary">What Brotherhood Means</h4>
              <p className="text-lg text-foreground/70 font-inter leading-relaxed">
                Brotherhood is the safe ground where men can finally speak without fear of judgment. 
                It's about creating a space where vulnerability is strength, not weakness.
              </p>
            </div>

            <div className="bg-secondary/5 rounded-2xl p-8 border-2 border-secondary/20">
              <h4 className="text-2xl font-bold mb-4 text-secondary">Our Commitment</h4>
              <p className="text-lg text-foreground/70 font-inter leading-relaxed">
                We stand together, shield one another, and ensure that every man who finds the courage 
                to speak is met with understanding, respect, and unwavering support.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Brotherhood;
