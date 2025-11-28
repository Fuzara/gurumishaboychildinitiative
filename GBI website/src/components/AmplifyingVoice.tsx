import { Volume2, Shield, Lightbulb } from "lucide-react";

const AmplifyingVoice = () => {
  return (
    <section className="py-24 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-5xl md:text-6xl font-black mb-6">
              Amplifying the <span className="text-gradient-accent">Man's Voice</span>
            </h2>
            <div className="w-32 h-1 bg-secondary mx-auto mb-8" />
            <p className="text-2xl text-foreground/80 font-inter italic">
              What it really means
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-background/80 backdrop-blur-sm rounded-2xl p-8 border-2 border-primary/20 hover:border-primary/40 transition-all shadow-soft">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center flex-shrink-0">
                  <Volume2 className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-3">Power & Support</h3>
                  <p className="text-lg text-foreground/70 font-inter leading-relaxed">
                    Speaking has power and support behind it. Your voice matters and will be heard with respect.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-background/80 backdrop-blur-sm rounded-2xl p-8 border-2 border-secondary/20 hover:border-secondary/40 transition-all shadow-soft">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-secondary to-secondary/80 flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6 text-secondary-foreground" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-3">Empowerment Through Voice</h3>
                  <p className="text-lg text-foreground/70 font-inter leading-relaxed">
                    You cannot be empowered if you don't speak up. Expression is the first step to change.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="group bg-gradient-to-br from-primary via-primary/90 to-primary/80 rounded-2xl p-10 text-primary-foreground relative overflow-hidden transition-transform duration-500 ease-in-out hover:scale-105 cursor-pointer">
            <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/20 rounded-full blur-3xl" />
            <div className="relative z-10">
              <Lightbulb className="w-16 h-16 mb-6 mx-auto text-white group-hover:text-secondary transition-colors duration-500 ease-in-out" />
              <h3 className="text-3xl md:text-4xl font-black text-center mb-6 text-white group-hover:text-secondary transition-colors duration-500 ease-in-out">
                Creating Reason, Not Pressure
              </h3>
              <div className="space-y-4 text-lg md:text-xl font-inter max-w-3xl mx-auto">
                <p className="text-center leading-relaxed">
                  GURUMISHA is not meant to make men talk. It's about creating the reason for men to want to talk.
                </p>
                <p className="text-center leading-relaxed italic border-t-2 border-primary-foreground/20 pt-4 mt-6">
                  Silent men don't need pressure, they need proof that speaking is safe and useful.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AmplifyingVoice;
