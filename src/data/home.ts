import type { Locale } from './routes';

export const homeContent: Record<Locale, {
  metaTitle: string;
  metaDescription: string;
  heroKicker: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImageAlt: string;
  primaryCta: string;
  secondaryCta: string;
  hoursTitle: string;
  bookingTitle: string;
  bookingHours: string[];
  aboutKicker: string;
  aboutTitle: string;
  conditionsTitle: string;
  conditions: { title: string; items: string[] }[];
  paragraphs: string[];
  durationTitle: string;
  durationItems: string[];
  durationNote: string;
  feesTitle: string;
  feesParagraphs: string[];
  galleryTitle: string;
  closingTitle: string;
  closingText: string;
}> = {
  fr: {
    metaTitle: 'Ostéopathie à Montréal | Muriel Aubry',
    metaDescription: 'Ostéopathie à Montréal avec Muriel Aubry, D.O., Ph.D. Prenez rendez-vous pour une approche manuelle personnalisée, globale et complémentaire à la médecine.',
    heroKicker: 'Ostéopathie à Montréal',
    heroTitle: 'Prenons notre santé en main!',
    heroSubtitle: 'Une approche manuelle douce, globale et personnalisée pour rétablir mobilité, équilibre et fluidité de mouvement.',
    heroImageAlt: 'Illustration dynamique d’une personne en mouvement',
    primaryCta: 'Prendre RDV',
    secondaryCta: 'En savoir plus',
    hoursTitle: 'Horaires',
    bookingTitle: 'Heures des rendez-vous',
    bookingHours: [
      'Lundi, mardi, jeudi, vendredi : 9 h à 18 h'
    ],
    aboutKicker: 'À propos de l’ostéopathie',
    aboutTitle: 'Une lecture globale du corps',
    conditionsTitle: 'Champs d’application',
    conditions: [
      {
        title: 'Système musculosquelettique',
        items: [
          'Cervicalgie, dorsalgie, lombalgie',
          'Problèmes aux épaules, genoux ou pieds',
          'Entorses, tendinites'
        ]
      },
      {
        title: 'Système nerveux et vasculaire',
        items: [
          'Migraines, céphalées, certains types de vertiges',
          'Anxiété, stress, fatigue, irritabilité, trouble du sommeil',
          'Névralgies (sciatique, cruralgie, cervico-brachiale, intercostale)',
          'Lourdeur des jambes'
        ]
      },
      {
        title: 'Système digestif et viscéral',
        items: [
          'Troubles de la digestion (constipation, diarrhée, gastrite, ballonnement)',
          'Troubles génito-urinaires (suivi de grossesse, règles douloureuses, dyspareunie)',
          'Troubles ORL (sinusite, bourdonnement d’oreilles, acouphène, otite, bruxisme, bronchite)'
        ]
      },
      {
        title: 'Conséquences de traumatismes',
        items: [
          'Accidents de la route',
          'Chutes et chocs',
          'Chirurgie/cicatrices'
        ]
      }
    ],
    paragraphs: [
      'L’ostéopathie est une approche manuelle complémentaire à la médecine basée sur une connaissance approfondie de l’anatomie, de la physiologie et des interrelations entre les différents systèmes du corps humain.',
      'Par des tests mécaniques et une palpation fine, il est possible d’identifier les structures dont la mobilité et la fonction sont affectées et de comprendre les causes ainsi que les compensations à la base des problématiques.',
      'Par des manœuvres douces et spécifiques, le traitement ostéopathique s’adresse aux causes des problématiques. Il permet de rétablir mobilité et équilibre entre les différentes structures avec une approche globale du corps.',
      'Les concepts d’interrelation structure/fonction, d’autorégulation et de globalité du corps sont centraux en ostéopathie.'
    ],
    durationTitle: 'Durée des séances',
    durationItems: [
      'Première séance : 1 h à 1 h 30',
      'Séances suivantes : 1 h'
    ],
    durationNote: 'Les séances sont d’une durée d’une heure, mais peuvent dépasser le temps prévu en fonction du patient, de ses antécédents médicaux, de la problématique rencontrée ou dans le cadre de la première rencontre. Prévoir un temps suffisant pour les cas où la séance serait prolongée.',
    feesTitle: 'Coût par séance',
    feesParagraphs: [
      'Depuis octobre 2020, les frais de traitement ostéopathique doivent inclure les taxes provinciales et fédérales.',
      'Le paiement peut être fait par chèque, en argent comptant ou par virement Interac.',
      'Un reçu est remis aux fins d’assurances ou d’impôts.'
    ],
    galleryTitle: 'Mobilité, équilibre et interrelations',
    closingTitle: 'Pour une meilleure mobilité et fluidité de mouvement!',
    closingText: 'Prenez rendez-vous par WhatsApp, message texte ou courriel.'
  },
  en: {
    metaTitle: 'Osteopathy in Montreal | Muriel Aubry',
    metaDescription: 'Osteopathy in Montreal with Muriel Aubry, D.O., Ph.D. Book an appointment for a personalized, holistic manual approach complementary to medicine.',
    heroKicker: 'Osteopathy in Montreal',
    heroTitle: 'Let’s take control of our health!',
    heroSubtitle: 'A gentle, holistic and personalized manual approach to restore mobility, balance and fluidity of movement.',
    heroImageAlt: 'Dynamic illustration of a person in motion',
    primaryCta: 'Make an appointment',
    secondaryCta: 'Learn more',
    hoursTitle: 'Office Hours',
    bookingTitle: 'Booking hours',
    bookingHours: [
      'Monday, Tuesday, Thursday, Friday: 9:00 a.m. to 6:00 p.m.'
    ],
    aboutKicker: 'About osteopathy',
    aboutTitle: 'A whole-body perspective',
    conditionsTitle: 'Health conditions addressed',
    conditions: [
      {
        title: 'Musculoskeletal system',
        items: [
          'Neck pain, back pain',
          'Shoulder, knee or foot problems (pain, dysfunction)',
          'Sprain, tendinitis'
        ]
      },
      {
        title: 'Nervous system and vascular system',
        items: [
          'Migraine, headache, certain types of vertigo',
          'Anxiety, stress, fatigue, irritability, sleep disorder',
          'Neuralgia (e.g.: sciatic, cruralgia, cervico-brachial, intercostal)',
          'Heavy legs'
        ]
      },
      {
        title: 'Digestive system and visceral system',
        items: [
          'Digestive problems (constipation, diarrhea, gastritis, bloating)',
          'Genitourinary problems: pregnancy follow-up, painful menstrual periods, dyspareunia',
          'ORL disorders: sinusitis, ringing in the ear, tinnitus, otitis, bruxism, bronchitis'
        ]
      },
      {
        title: 'Post-traumatic pain due to',
        items: [
          'Traffic accidents',
          'Falls or impacts',
          'Surgeries/scars'
        ]
      }
    ],
    paragraphs: [
      'Osteopathy is a manual approach that is complementary to medicine and that requires in-depth knowledge of anatomy, physiology and the specific interactions between the different systems of the human body.',
      'Through a variety of tests requiring a refined and trained palpation, it is possible to identify structures that have less mobility and function than the rest of the body and to investigate the possible causes and compensations of those dysfunctions.',
      'By focusing on a holistic approach and through gentle specific techniques, the therapist addresses the causes of dysfunction in order to return mobility and balance within the body’s different structures.',
      'Osteopathy focuses mainly on the concepts of body unity, self-regulation and structure-function interrelationships.'
    ],
    durationTitle: 'Osteopathic treatments',
    durationItems: [
      'Initial visit and treatment: 60 to 90 min',
      'Follow-up visits and osteopathic treatments: 60 min'
    ],
    durationNote: 'Osteopathic treatments are 60 minutes, but depending on the patient’s state and medical history, on the encountered problem or as an initial consultation, they can exceed the allocated time. Please allow sufficient time in case of an extended consultation.',
    feesTitle: 'Fees',
    feesParagraphs: [
      'Since October 2020, osteopathic treatment fees must include provincial and federal taxes.',
      'Payments can be made in cash, by cheque, or by Interac e-Transfer.',
      'A receipt will be provided for insurance or tax purposes.'
    ],
    galleryTitle: 'Mobility, balance and interrelationships',
    closingTitle: 'For better mobility and fluidity of movement!',
    closingText: 'Book an appointment by WhatsApp, text message or email.'
  }
};
