import { Code, Wrench, Database, GitBranch, TestTube, Workflow } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const Skills = () => {
  const { t } = useLanguage();
  const skillCategories = [
    {
      icon: TestTube,
      title: t('skills.testManagement'),
      skills: ["Jira", "TestLink", "ClickUp", "Linear", "Excel"]
    },
    {
      icon: Code,
      title: t('skills.automation'),
      skills: ["Selenium", "Cypress", "JUnit", "BDD"]
    },
    {
      icon: GitBranch,
      title: t('skills.cicd'),
      skills: ["Jenkins", "Docker", "GitHub", "GitLab", "SVN"]
    },
    {
      icon: Database,
      title: t('skills.databases'),
      skills: ["MySQL", "SQL Server", "MongoDB", "Oracle"]
    },
    {
      icon: Wrench,
      title: t('skills.development'),
      skills: ["Java", "JavaScript", "Python", "Angular", "React", "Node.js", "Spring Boot"]
    },
    {
      icon: Workflow,
      title: t('skills.methodologies'),
      skills: ["Agile", "Scrum", "DevOps", "Test-Driven Development"]
    }
  ];

  const testTypes = [
    "Functional Testing",
    "Non-Functional Testing",
    "Manual Testing",
    "Automated Testing",
    "Regression Testing",
    "Integration Testing",
    "System Testing",
    "Smart Contract Testing",
    "Unit Testing",
    "Performance Testing"
  ];

  return (
    <section id="skills" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-gradient">
          {t('skills.title')}
        </h2>

        {/* Skill Categories */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div
                key={index}
                className="glass-card p-6 rounded-2xl hover:glow-effect transition-all animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-secondary text-foreground rounded-full text-sm font-medium hover:scale-105 transition-all cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Test Types */}
        <div className="glass-card p-8 rounded-2xl animate-fade-in-up">
          <h3 className="text-2xl font-bold text-center mb-8 text-accent">{t('skills.testTypes')}</h3>
          <div className="flex flex-wrap gap-3 justify-center">
            {testTypes.map((test, index) => (
              <span
                key={test}
                className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium border border-primary/20 hover:bg-primary/20 hover:scale-105 transition-all cursor-default"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                {test}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
