import { Button } from "@/components/ui/button";
import { Mail, MessageCircle } from "lucide-react";
import logo from "@/assets/gurumisha-logo.png";
import { Link } from "react-router-dom";

const Contact = () => {
  return (
    <section className="py-24 bg-gradient-to-br from-primary via-primary/95 to-primary/90 relative overflow-hidden">
      {/* Abstract background shapes */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-6xl font-black text-primary-foreground mb-6 animate-fade-in">
            Ready to Raise Your Voice?
          </h2>
          <p className="text-xl md:text-2xl text-primary-foreground/90 mb-12 font-inter leading-relaxed max-w-2xl mx-auto">
            Join a community where your voice matters. Where brotherhood creates
            safe spaces. Where speaking up leads to real change.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button
              size="lg"
              variant="secondary"
              className="group font-semibold text-lg px-8 py-6"
              asChild
            >
              <a
                href="https://wa.me/254701199316"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center"
              >
                <MessageCircle className="mr-2 w-5 h-5 group-hover:scale-110 transition-transform" />
                Get Involved
              </a>
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="font-semibold text-lg px-8 py-6 bg-primary-foreground/10 hover:bg-primary-foreground/20 text-primary-foreground border-primary-foreground/30 hover:border-primary-foreground/50"
              asChild
            >
              <a
                href="mailto:gurumishaboychildinitiative@gmail.com"
                className="flex items-center"
              >
                <Mail className="mr-2 w-5 h-5" />
                Contact Us
              </a>
            </Button>
          </div>

          <div className="border-t-2 border-primary-foreground/20 pt-12">
            <img
              src={logo}
              alt="Gurumisha Boychild Initiative Logo"
              className="h-32 md:h-40 w-auto mx-auto mb-6 drop-shadow-lg brightness-0 invert"
            />
            <p className="text-lg text-primary-foreground/70 font-inter">
              Supported by{" "}
              <a
                href="https://www.back-tobasics.org"
                target="_blank"
                rel="noopener noreferrer"
                className="bold hover:underline text-primary-foreground transition"
              >
                Back To Basics Kenya
              </a>
            </p>

            <p className="text-lg text-primary-foreground/70 font-inter italic">
              in collaboration with Others
            </p>
            <p className="text-sm text-primary-foreground/50 font-inter mt-4">
              <Link to="/admin" className="hover:underline">Admin Login</Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
