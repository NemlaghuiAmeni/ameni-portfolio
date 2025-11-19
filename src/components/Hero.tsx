import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail, Download } from "lucide-react";
import profileImage from "@/assets/ameny-profile.jpg";
import { useLanguage } from "@/contexts/LanguageContext";

const Hero = () => {
  const { t } = useLanguage();
  
  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }}></div>
      </div>

      <div className="max-w-6xl mx-auto text-center relative z-10">
        <div className="animate-fade-in-up">
          {/* Profile Image */}
          <div className="mb-8 flex justify-center">
            <div className="relative w-48 h-48 md:w-56 md:h-56">
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-full blur-2xl opacity-30 animate-pulse"></div>
              <img
                src={profileImage}
                alt="Ameny NEMLAGHI - QA Engineer"
                className="relative w-full h-full rounded-full object-cover border-4 border-primary/20 shadow-2xl hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="text-gradient">{t('hero.title')}</span>
          </h1>
          <p className="text-2xl md:text-3xl text-muted-foreground mb-4">
            {t('hero.subtitle')}
          </p>
          <p className="text-lg md:text-xl text-muted-foreground/80 max-w-3xl mx-auto mb-8">
            {t('hero.description')}
          </p>
        </div>

        <div className="flex flex-wrap gap-4 justify-center items-center animate-scale-in" style={{ animationDelay: "0.3s" }}>
          <Button className="gap-2 glow-effect hover:scale-105 transition-all">
            <Mail className="w-4 h-4" />
            {t('hero.contact')}
          </Button>
          <Button variant="outline" className="gap-2 hover:scale-105 transition-all">
            <Download className="w-4 h-4" />
            {t('hero.download')}
          </Button>
          <div className="flex gap-3">
            <Button variant="ghost" size="icon" className="rounded-full hover:scale-110 transition-all">
              <Github className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full hover:scale-110 transition-all">
              <Linkedin className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Tech stack badges */}
        <div className="mt-12 flex flex-wrap gap-3 justify-center animate-fade-in-up" style={{ animationDelay: "0.6s" }}>
          {["Selenium", "Cypress", "Jira", "Jenkins", "Docker", "React", "Node.js"].map((tech) => (
            <span
              key={tech}
              className="px-4 py-2 glass-card rounded-full text-sm font-medium hover:glow-effect transition-all cursor-default"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
