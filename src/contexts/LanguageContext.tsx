import { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'fr' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  fr: {
    // Navigation
    'nav.about': 'À propos',
    'nav.experience': 'Expérience',
    'nav.skills': 'Compétences',
    'nav.certifications': 'Certifications',
    'nav.contact': 'Contact',
    
    // Hero
    'hero.title': 'Ameny NEMLAGHI',
    'hero.subtitle': 'Ingénieure QA & Spécialiste Tests Logiciels',
    'hero.description': '4 ans d\'expérience en tests logiciels, validation qualité et amélioration continue. Spécialisée en tests fonctionnels & automatisés dans les secteurs blockchain et bancaire.',
    'hero.contact': 'Me Contacter',
    'hero.download': 'Télécharger CV',
    
    // About
    'about.title': 'À Propos de Moi',
    'about.intro': 'Passionnée par la qualité logicielle et l\'excellence technique',
    'about.description': 'En tant qu\'ingénieure QA expérimentée, je me spécialise dans la création de stratégies de test complètes qui garantissent des produits logiciels de haute qualité. Mon expertise couvre les tests manuels et automatisés, avec un focus particulier sur l\'automatisation des tests et l\'amélioration continue des processus.',
    'about.experience': 'Ans d\'Expérience',
    'about.projects': 'Projets Testés',
    'about.automation': 'Taux d\'Automatisation',
    
    // Experience
    'experience.title': 'Expérience Professionnelle',
    'experience.present': 'Présent',
    
    // Skills
    'skills.title': 'Compétences Techniques',
    'skills.testManagement': 'Gestion des Tests',
    'skills.automation': 'Outils d\'Automatisation',
    'skills.cicd': 'CI/CD & Contrôle de Version',
    'skills.databases': 'Bases de Données',
    'skills.development': 'Développement',
    'skills.methodologies': 'Méthodologies',
    'skills.testTypes': 'Maîtrise des Types de Tests',
    
    // Certifications
    'certifications.title': 'Certifications & Formations',
    
    // Contact
    'contact.title': 'Contactez-Moi',
    'contact.description': 'Intéressé par une collaboration ? N\'hésitez pas à me contacter.',
    'contact.phone': 'Téléphone',
    'contact.location': 'Localisation',
    
    // Footer
    'footer.rights': 'Tous droits réservés.',
  },
  en: {
    // Navigation
    'nav.about': 'About',
    'nav.experience': 'Experience',
    'nav.skills': 'Skills',
    'nav.certifications': 'Certifications',
    'nav.contact': 'Contact',
    
    // Hero
    'hero.title': 'Ameny NEMLAGHI',
    'hero.subtitle': 'QA Engineer & Software Testing Specialist',
    'hero.description': '4 years of experience in software testing, quality validation, and continuous improvement. Specialized in functional & automated testing across blockchain and banking sectors.',
    'hero.contact': 'Contact Me',
    'hero.download': 'Download CV',
    
    // About
    'about.title': 'About Me',
    'about.intro': 'Passionate about software quality and technical excellence',
    'about.description': 'As an experienced QA engineer, I specialize in creating comprehensive testing strategies that ensure high-quality software products. My expertise spans both manual and automated testing, with a particular focus on test automation and continuous process improvement.',
    'about.experience': 'Years of Experience',
    'about.projects': 'Projects Tested',
    'about.automation': 'Automation Rate',
    
    // Experience
    'experience.title': 'Professional Experience',
    'experience.present': 'Present',
    
    // Skills
    'skills.title': 'Technical Skills',
    'skills.testManagement': 'Test Management',
    'skills.automation': 'Automation Tools',
    'skills.cicd': 'CI/CD & Version Control',
    'skills.databases': 'Databases',
    'skills.development': 'Development',
    'skills.methodologies': 'Methodologies',
    'skills.testTypes': 'Test Types Mastery',
    
    // Certifications
    'certifications.title': 'Certifications & Training',
    
    // Contact
    'contact.title': 'Get In Touch',
    'contact.description': 'Interested in working together? Feel free to reach out.',
    'contact.phone': 'Phone',
    'contact.location': 'Location',
    
    // Footer
    'footer.rights': 'All rights reserved.',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('fr');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations.fr] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
