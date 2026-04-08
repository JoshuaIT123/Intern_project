"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";

type Language = "en" | "fr" | "sw";

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    // Navigation
    "nav.home": "Home",
    "nav.about": "About",
    "nav.agencies": "Agencies",
    "nav.services": "Services",
    "nav.portfolio": "Portfolio",
    "nav.partner": "Partner",
    "nav.volunteer": "Volunteer & Internship",
    "nav.advertise": "Advertise",
    "nav.book": "Book a Session",
    "nav.news": "Give Us News",
    "nav.talent": "Talent Discovery",
    "nav.contact": "Contact",
    "nav.donate": "Donate",
    "nav.streaming": "Streaming",
    "nav.live": "Live",
    "nav.more": "More",
    
    // Common
    "common.watchNow": "Watch Now",
    "common.learnMore": "Learn More",
    "common.contactUs": "Contact Us",
    "common.subscribe": "Subscribe",
    "common.submit": "Submit",
    "common.cancel": "Cancel",
    "common.loading": "Loading...",
    "common.readMore": "Read More",
    "common.chatWithUs": "Chat with us",
    
    // Hero
    "hero.tagline": "Impact. Engage. Empower.",
    "hero.title": "Leading Digital Media in Eastern DRC",
    "hero.subtitle": "Delivering fast, accurate, and impactful journalism to the heart of the community.",
    "hero.watchLive": "Watch Live",
    "hero.supportUs": "Support Our Mission",
    
    // Footer
    "footer.quickLinks": "Quick Links",
    "footer.getInTouch": "Get In Touch",
    "footer.newsletter": "Subscribe to Newsletter",
    "footer.newsletterDesc": "Stay updated with our latest stories and reports.",
    "footer.emailPlaceholder": "Enter your email",
    "footer.rights": "All rights reserved",
    "footer.developedBy": "Developed by THE SEMICOLON COMPANY",
    
    // Theme
    "theme.light": "Light",
    "theme.dark": "Dark",
    "theme.system": "System",
    
    // Language
    "language.en": "English",
    "language.fr": "Français",
    "language.sw": "Kiswahili",
  },
  fr: {
    // Navigation
    "nav.home": "Accueil",
    "nav.about": "À Propos",
    "nav.agencies": "Agences",
    "nav.services": "Services",
    "nav.portfolio": "Portfolio",
    "nav.partner": "Partenaire",
    "nav.volunteer": "Bénévolat & Stage",
    "nav.advertise": "Publicité",
    "nav.book": "Réserver une Session",
    "nav.news": "Nous Donner des Nouvelles",
    "nav.talent": "Découverte de Talents",
    "nav.contact": "Contact",
    "nav.donate": "Faire un Don",
    "nav.streaming": "Diffusion",
    "nav.live": "En Direct",
    "nav.more": "Plus",
    
    // Common
    "common.watchNow": "Regarder Maintenant",
    "common.learnMore": "En Savoir Plus",
    "common.contactUs": "Contactez-Nous",
    "common.subscribe": "S'abonner",
    "common.submit": "Soumettre",
    "common.cancel": "Annuler",
    "common.loading": "Chargement...",
    "common.readMore": "Lire la Suite",
    "common.chatWithUs": "Discuter avec nous",
    
    // Hero
    "hero.tagline": "Impacter. Engager. Autonomiser.",
    "hero.title": "Leader des Médias Numériques dans l'Est de la RDC",
    "hero.subtitle": "Livrer un journalisme rapide, précis et percutant au cœur de la communauté.",
    "hero.watchLive": "Regarder en Direct",
    "hero.supportUs": "Soutenir Notre Mission",
    
    // Footer
    "footer.quickLinks": "Liens Rapides",
    "footer.getInTouch": "Contactez-Nous",
    "footer.newsletter": "Abonnez-vous à la Newsletter",
    "footer.newsletterDesc": "Restez informé de nos dernières histoires et rapports.",
    "footer.emailPlaceholder": "Entrez votre email",
    "footer.rights": "Tous droits réservés",
    "footer.developedBy": "Développé par THE SEMICOLON COMPANY",
    
    // Theme
    "theme.light": "Clair",
    "theme.dark": "Sombre",
    "theme.system": "Système",
    
    // Language
    "language.en": "English",
    "language.fr": "Français",
    "language.sw": "Kiswahili",
  },
  sw: {
    // Navigation
    "nav.home": "Nyumbani",
    "nav.about": "Kuhusu",
    "nav.agencies": "Wakala",
    "nav.services": "Huduma",
    "nav.portfolio": "Portfolio",
    "nav.partner": "Mshirika",
    "nav.volunteer": "Kujitolea & Mafunzo",
    "nav.advertise": "Tangaza",
    "nav.book": "Weka Kikao",
    "nav.news": "Toa Habari",
    "nav.talent": "Ugunduzi wa Talanta",
    "nav.contact": "Wasiliana",
    "nav.donate": "Changia",
    "nav.streaming": "Mtandao",
    "nav.live": "Moja kwa Moja",
    "nav.more": "Zaidi",
    
    // Common
    "common.watchNow": "Tazama Sasa",
    "common.learnMore": "Jifunze Zaidi",
    "common.contactUs": "Wasiliana Nasi",
    "common.subscribe": "Jiunge",
    "common.submit": "Wasiliana",
    "common.cancel": "Ghairi",
    "common.loading": "Inapakia...",
    "common.readMore": "Soma Zaidi",
    "common.chatWithUs": "Zungumza Nasi",
    
    // Hero
    "hero.tagline": "Athiri. Shiriki. Wezesha.",
    "hero.title": "Viongozi wa Vyombo vya Habari Kidigitali Mashariki mwa DRC",
    "hero.subtitle": "Kutoa uandishi wa habari wa haraka, sahihi na wenye athari katika moyo wa jamii.",
    "hero.watchLive": "Tazama Moja kwa Moja",
    "hero.supportUs": "Supporti Dhamira Yetu",
    
    // Footer
    "footer.quickLinks": "Viungo vya Haraka",
    "footer.getInTouch": "Wasiliana Nasi",
    "footer.newsletter": "Jiunge na Jarida",
    "footer.newsletterDesc": "Kuwa wa kwanza kupata habari zetu za hivi punde.",
    "footer.emailPlaceholder": "Weka barua pepe yako",
    "footer.rights": "Haki zote zimehifadhiwa",
    "footer.developedBy": "Imetengenezwa na THE SEMICOLON COMPANY",
    
    // Theme
    "theme.light": "Nuru",
    "theme.dark": "Giza",
    "theme.system": "Mfumo",
    
    // Language
    "language.en": "English",
    "language.fr": "Français",
    "language.sw": "Kiswahili",
  },
};

const LanguageContext = createContext<LanguageContextType>({
  language: "en",
  setLanguage: () => {},
  t: (key: string) => key,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedLanguage = localStorage.getItem("language") as Language | null;
    if (savedLanguage && translations[savedLanguage]) {
      setLanguageState(savedLanguage);
    }
  }, []);

  const setLanguage = (newLanguage: Language) => {
    setLanguageState(newLanguage);
    localStorage.setItem("language", newLanguage);
    document.cookie = `language=${newLanguage};path=/;max-age=31536000`;
  };

  const t = (key: string): string => {
    const translation = translations[language][key as keyof typeof translations["en"]];
    return translation || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

export type { Language };
