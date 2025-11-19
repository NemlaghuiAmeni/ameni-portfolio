import { CheckCircle } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const About = () => {
  const { t } = useLanguage();
  const highlights = [
    "4+ years of experience in QA Engineering",
    "Double competency: Development + QA",
    "Full test lifecycle management",
    "Blockchain & Banking sector expertise",
    "Agile/Scrum certified professional",
    "ISTQB certified tester"
  ];

  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-gradient">
          {t('about.title')}
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-slide-in-left">
            <div className="glass-card p-8 rounded-2xl hover:glow-effect transition-all">
              <p className="text-lg leading-relaxed text-muted-foreground mb-6">
                Software Engineer with <span className="text-primary font-semibold">4 years of experience</span> specialized 
                in software testing, quality validation, and continuous improvement. I work on the entire test lifecycle: 
                requirements analysis, test case design, execution (manual and automated), anomaly detection, bug tracking, 
                and final validation.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground">
                Thanks to my <span className="text-accent font-semibold">double competency in development + QA</span>, 
                I design effective test strategies, optimize test coverage, and guarantee the reliability of deliverables. 
                Rigorous, analytical, and quality-oriented, I contribute to QA process improvement and overall project performance.
              </p>
            </div>
          </div>

          <div className="animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            <div className="space-y-4">
              {highlights.map((highlight, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 glass-card p-4 rounded-xl hover:scale-105 transition-all cursor-default"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <span className="text-foreground font-medium">{highlight}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
