export type Locale = 'fr' | 'en';
export type PageKey = 'home' | 'therapist' | 'questions' | 'contact' | 'password' | 'privacy';

export const locales: Locale[] = ['fr', 'en'];

export const routes: Record<Locale, Record<PageKey, string>> = {
  fr: {
    home: '/',
    therapist: '/th-rapeute/',
    questions: '/questions/',
    contact: '/nous-joindre/',
    password: '/demande-de-mot-de-passe/',
    privacy: '/about-7/'
  },
  en: {
    home: '/en/',
    therapist: '/en/th-rapeute/',
    questions: '/en/questions/',
    contact: '/en/nous-joindre/',
    password: '/en/demande-de-mot-de-passe/',
    privacy: '/en/about-7/'
  }
};

export const contact = {
  email: 'murielaubryosteo@gmail.com',
  emailHref: 'mailto:murielaubryosteo@gmail.com',
  phoneDisplay: '514 512-9040',
  phoneHref: 'tel:+15145129040',
  addressLines: [
    '2704, Chemin Côte-Ste-Catherine',
    'Montréal, QC H3T 1B7'
  ],
  facebook: 'https://www.facebook.com/muriel.aubry.osteo',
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
    passwordRequest: 'Demande de mot de passe',
    rights: 'Tous droits réservés.',
    memberAlt: 'Membre d’Ostéopathie Québec',
    call: 'Appeler',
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
    passwordRequest: 'Password Request',
    rights: 'All rights reserved.',
    memberAlt: 'Member of Ostéopathie Québec',
    call: 'Call',
    email: 'Email',
    backHome: 'Back to home'
  }
};
