import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Github, Linkedin } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const Contact = () => {
  const { t } = useLanguage();
  
  return (
    <section id="contact" className="py-20 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-8 text-gradient animate-fade-in-up">
          {t('contact.title')}
        </h2>
        <p className="text-xl text-muted-foreground mb-12 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          {t('contact.description')}
        </p>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="glass-card p-6 rounded-2xl hover:glow-effect transition-all animate-scale-in">
            <div className="flex flex-col items-center">
              <div className="p-4 bg-primary/10 rounded-full mb-4">
                <Mail className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2 text-foreground">Email</h3>
              <p className="text-sm text-muted-foreground">ameny.nemlaghi@example.com</p>
            </div>
          </div>

          <div className="glass-card p-6 rounded-2xl hover:glow-effect transition-all animate-scale-in" style={{ animationDelay: "0.1s" }}>
            <div className="flex flex-col items-center">
              <div className="p-4 bg-primary/10 rounded-full mb-4">
                <Phone className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2 text-foreground">{t('contact.phone')}</h3>
              <p className="text-sm text-muted-foreground">Available on request</p>
            </div>
          </div>

          <div className="glass-card p-6 rounded-2xl hover:glow-effect transition-all animate-scale-in" style={{ animationDelay: "0.2s" }}>
            <div className="flex flex-col items-center">
              <div className="p-4 bg-primary/10 rounded-full mb-4">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2 text-foreground">{t('contact.location')}</h3>
              <p className="text-sm text-muted-foreground">Tunisia</p>
            </div>
          </div>
        </div>

        <div className="flex gap-4 justify-center mb-12 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
          <Button className="gap-2 glow-effect hover:scale-105 transition-all">
            <Mail className="w-4 h-4" />
            Send Message
          </Button>
        </div>

        <div className="flex gap-6 justify-center animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
          <Button variant="ghost" size="icon" className="rounded-full hover:scale-110 transition-all hover:glow-effect">
            <Github className="w-6 h-6" />
          </Button>
          <Button variant="ghost" size="icon" className="rounded-full hover:scale-110 transition-all hover:glow-effect">
            <Linkedin className="w-6 h-6" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Contact;
