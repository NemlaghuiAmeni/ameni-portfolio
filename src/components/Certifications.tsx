import { Award, Calendar } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const Certifications = () => {
  const { t } = useLanguage();
  const certifications = [
    {
      title: "Formation test logiciel & Certificat ISTQB",
      organization: "GCC Coaching & Consulting",
      period: "September 2025 - October 2025",
      description: "Comprehensive preparation for ISTQB certification",
      topics: [
        "Software testing fundamentals: concepts, processes, and key techniques",
        "Test types: functional, non-functional, regression, etc.",
        "Tester role: contribution to product quality and reliability",
        "Modern methodologies: best practices and current approaches for test management"
      ],
      technologies: [
        "Jira", "Docker", "Selenium", "Java", "Python", "TestLink", "BDD", "Jenkins", "Git", "Postman", "Swagger"
      ]
    },
    {
      title: "Formation Scrum Foundation",
      organization: "Crococoder Académie de Formation",
      period: "January 2024 - April 2024",
      description: "Certified Scrum Foundation professional, mastering Agile methodology and Scrum framework",
      topics: [
        "Scrum framework and principles",
        "Agile methodology in practice",
        "Sprint planning and execution",
        "Team collaboration and ceremonies"
      ]
    }
  ];

  return (
    <section id="certifications" className="py-20 px-4 bg-gradient-to-b from-secondary/20 to-transparent">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-gradient">
          {t('certifications.title')}
        </h2>

        <div className="space-y-8">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="glass-card p-8 rounded-2xl hover:glow-effect transition-all animate-fade-in-up"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Award className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground">{cert.title}</h3>
                  </div>
                  <p className="text-xl text-accent font-semibold mb-2">{cert.organization}</p>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm">{cert.period}</span>
                </div>
              </div>

              <p className="text-muted-foreground mb-6">{cert.description}</p>

              {cert.topics && (
                <div className="mb-6">
                  <p className="text-sm font-semibold text-accent mb-3">Key Topics Covered:</p>
                  <ul className="space-y-2">
                    {cert.topics.map((topic, idx) => (
                      <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="text-primary mt-1 flex-shrink-0">▸</span>
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {cert.technologies && (
                <div>
                  <p className="text-sm font-semibold text-accent mb-3">Technologies Mastered:</p>
                  <div className="flex flex-wrap gap-2">
                    {cert.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium border border-primary/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
