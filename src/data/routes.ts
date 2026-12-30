export type Locale = 'fr' | 'en';
export type PageKey = 'home' | 'therapist' | 'questions' | 'contact' | 'privacy';

export const locales: Locale[] = ['fr', 'en'];

export const withBase = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
export const asset = withBase;

export const routes: Record<Locale, Record<PageKey, string>> = {
  fr: {
    home: withBase('/'),
    therapist: withBase('/th-rapeute/'),
    questions: withBase('/questions/'),
    contact: withBase('/nous-joindre/'),
    privacy: withBase('/about-7/')
  },
  en: {
    home: withBase('/en/'),
    therapist: withBase('/en/th-rapeute/'),
    questions: withBase('/en/questions/'),
    contact: withBase('/en/nous-joindre/'),
    privacy: withBase('/en/about-7/')
  }
};

export const contact = {
  email: 'murielaubryosteo@gmail.com',
  emailHref: 'mailto:murielaubryosteo@gmail.com',
  phoneDisplay: '514 512-9040',
  whatsAppHref: 'https://wa.me/15145129040',
  smsHref: 'sms:+15145129040',
  addressLines: [
    '2704, Chemin Côte-Ste-Catherine',
    'Montréal, QC H3T\u00A01B7'
  ],
  linkedin: 'https://ca.linkedin.com/in/murielaubry',
  researchGate: 'https://www.researchgate.net/profile/Muriel_Aubry/research',
  mapEmbed: 'https://www.google.com/maps?q=2704%20Chemin%20C%C3%B4te-Sainte-Catherine%2C%20Montr%C3%A9al%2C%20QC%20H3T%201B7&output=embed'
};

export const ui = {
  fr: {
    htmlLang: 'fr-CA',
    siteName: 'Ostéopathie à Montréal',
    tagline: 'Prenons notre santé en main!',
    nav: {
      home: 'Accueil',
      therapist: 'Thérapeute',
      questions: 'Questions',
      contact: 'Contact'
    },
    appointment: 'Prendre RDV',
    languageLabel: 'Langue',
    otherLanguage: 'English',
    otherLocale: 'en' as Locale,
    menu: 'Menu',
    close: 'Fermer',
    skip: 'Aller au contenu principal',
    footerTitle: 'Ostéopathie à Montréal',
    credentials: 'Muriel AUBRY, D.O., Ph.D (Biochimie) | Ostéopathe, membre d’Ostéopathie Québec',
    privacy: 'Politique de confidentialité',
    rights: 'Tous droits réservés.',
    memberAlt: 'Membre d’Ostéopathie Québec',
    whatsApp: 'WhatsApp',
    email: 'Courriel',
    backHome: 'Retour à l’accueil'
  },
  en: {
    htmlLang: 'en-CA',
    siteName: 'Osteopathy in Montreal',
    tagline: 'Let’s take control of our health!',
    nav: {
      home: 'Home',
      therapist: 'Therapist',
      questions: 'FAQ',
      contact: 'Contact'
    },
    appointment: 'Make an appointment',
    languageLabel: 'Language',
    otherLanguage: 'Français',
    otherLocale: 'fr' as Locale,
    menu: 'Menu',
    close: 'Close',
    skip: 'Skip to main content',
    footerTitle: 'Ostéopathie à Montréal',
    credentials: 'Muriel AUBRY, D.O., Ph.D (Biochemistry) | Osteopath, member of Ostéopathie Québec',
    privacy: 'Privacy Policy',
    rights: 'All rights reserved.',
    memberAlt: 'Member of Ostéopathie Québec',
    whatsApp: 'WhatsApp',
    email: 'Email',
    backHome: 'Back to home'
  }
};
