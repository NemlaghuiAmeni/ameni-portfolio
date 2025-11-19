import { Briefcase, Calendar } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const Experience = () => {
  const { t } = useLanguage();
  const experiences = [
    {
      title: "Ingénieur test et validation (testeur QA)",
      company: "Dar Blockchain",
      period: "September 2024 - Present",
      description: "Working on blockchain sector projects with comprehensive testing strategies",
      technologies: [
        "Linear", "JUnit", "Selenium", "Remix", "Swagger", "Figma", "Slack", "ClickUp", "Github", "Vercel"
      ],
      frameworks: [
        "JavaScript", "Next.js", "Node.js", "Nest.js", "Express.js", "MongoDB"
      ],
      testTypes: ["Functional Testing", "Manual Testing", "Automated Testing", "Smart Contract Testing"]
    },
    {
      title: "Ingénieur Informatique Java-PL/SQL",
      company: "BFI GROUP",
      period: "November 2022 - January 2024",
      description: "Banking sector projects with focus on quality and actuarial requirements",
      technologies: ["Java", "PL/SQL", "Oracle", "SVN"],
      responsibilities: [
        "Functional requirements analysis for actuaries",
        "Task progress tracking and monitoring",
        "Automated unit test development",
        "UML design implementation",
        "Database migrations and mapping"
      ]
    },
    {
      title: "Formation & Stage Testeur QA",
      company: "PROTEAM SA INTERNATIONAL",
      period: "May 2022 - July 2022",
      description: "Software testing and validation training with Agile methodology",
      technologies: ["Selenium", "TestLink", "Scrum"],
      testTypes: [
        "Functional/Non-functional Testing",
        "Manual/Automated Testing",
        "Regression Testing",
        "Integration Testing",
        "System Testing"
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 px-4 bg-gradient-to-b from-transparent to-secondary/20">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-gradient">
          {t('experience.title')}
        </h2>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="glass-card p-8 rounded-2xl hover:glow-effect transition-all animate-fade-in-up"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <Briefcase className="w-5 h-5 text-primary" />
                    <h3 className="text-2xl font-bold text-foreground">{exp.title}</h3>
                  </div>
                  <p className="text-xl text-primary font-semibold mb-2">{exp.company}</p>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm">{exp.period}</span>
                </div>
              </div>

              <p className="text-muted-foreground mb-6">{exp.description}</p>

              {exp.technologies && (
                <div className="mb-4">
                  <p className="text-sm font-semibold text-accent mb-2">Technologies:</p>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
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

              {exp.frameworks && (
                <div className="mb-4">
                  <p className="text-sm font-semibold text-accent mb-2">Frameworks:</p>
                  <div className="flex flex-wrap gap-2">
                    {exp.frameworks.map((fw) => (
                      <span
                        key={fw}
                        className="px-3 py-1 bg-accent/10 text-accent rounded-full text-xs font-medium border border-accent/20"
                      >
                        {fw}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {exp.testTypes && (
                <div className="mb-4">
                  <p className="text-sm font-semibold text-accent mb-2">Test Types:</p>
                  <div className="flex flex-wrap gap-2">
                    {exp.testTypes.map((test) => (
                      <span
                        key={test}
                        className="px-3 py-1 bg-secondary text-foreground rounded-full text-xs font-medium border border-border"
                      >
                        {test}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {exp.responsibilities && (
                <div>
                  <p className="text-sm font-semibold text-accent mb-2">Key Responsibilities:</p>
                  <ul className="space-y-2">
                    {exp.responsibilities.map((resp, idx) => (
                      <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="text-primary mt-1">▸</span>
                        {resp}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
