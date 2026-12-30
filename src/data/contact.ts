import type { Locale } from './routes';

export const contactContent: Record<Locale, {
  metaTitle: string;
  metaDescription: string;
  heroKicker: string;
  heroTitle: string;
  heroIntro: string;
  coordinatesTitle: string;
  emailLabel: string;
  phoneLabel: string;
  addressLabel: string;
  addressLines: string[];
  metroLabel: string;
  metroValue: string;
  busLabel: string;
  busLines: string[];
  websiteLabel: string;
  roomAlt: string;
  mapTitle: string;
  appointmentTitle: string;
  appointmentText: string;
  form: {
    name: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
    preferredDays: string;
    preferredDaysPlaceholder: string;
    preferences: string;
    anyTime: string;
    morning: string;
    afternoon: string;
    evening: string;
    submit: string;
    note: string;
  };
  hoursTitle: string;
  hoursLines: string[];
  transitTitle: string;
  realtimeTitle: string;
  realtimeText: string;
  stopsTitle: string;
  stopIntro: string;
  north: string;
  south: string;
  northCode: string;
  southCode: string;
  lineLinksTitle: string;
  northLink: string;
  southLink: string;
  phoneScheduleTitle: string;
  phoneScheduleText: string;
  stmLinkText: string;
  memberAlt: string;
}> = {
  fr: {
    metaTitle: 'Contact | Muriel Aubry Ostéopathie',
    metaDescription: 'Coordonnées, formulaire de rendez-vous, heures de consultation et accès en transport collectif à la clinique de Muriel Aubry à Montréal.',
    heroKicker: 'Contact',
    heroTitle: 'Coordonnées',
    heroIntro: 'Les rendez-vous se prennent par téléphone, message texte ou courriel. Le formulaire ci-dessous prépare un courriel avec vos disponibilités.',
    coordinatesTitle: 'Coordonnées',
    emailLabel: 'Courriel',
    phoneLabel: 'Téléphone (cellulaire)',
    addressLabel: 'Adresse',
    addressLines: [
      'Muriel Aubry, D.O., Ph. D.',
      '2704, chemin de la Côte-Sainte-Catherine (coin Woodbury)',
      'Montréal (Québec) H3T 1B7'
    ],
    metroLabel: 'Métro',
    metroValue: 'Université-de-Montréal',
    busLabel: 'Bus',
    busLines: [
      'Ligne 129 (sur Côte-Sainte-Catherine)',
      'Ligne 51 (sur Édouard-Montpetit)'
    ],
    websiteLabel: 'Site Web',
    roomAlt: 'Salle de traitement de la clinique',
    mapTitle: 'Carte de la clinique',
    appointmentTitle: 'Pour prendre un rendez-vous',
    appointmentText: 'Les rendez-vous peuvent être pris par téléphone ou message texte au 514 512-9040, par courriel ou à l’aide du formulaire ci-dessous. Merci de nous indiquer vos disponibilités.',
    form: {
      name: 'Nom',
      email: 'Courriel',
      phone: 'Téléphone (optionnel)',
      subject: 'Sujet',
      message: 'Message',
      preferredDays: 'Journée(s) préférée(s)',
      preferredDaysPlaceholder: 'Indiquez au besoin quelle(s) journée(s) est (sont) préférable(s).',
      preferences: 'Préférences',
      anyTime: 'N’importe quel moment',
      morning: 'Matin',
      afternoon: 'Après-midi',
      evening: 'Soirée',
      submit: 'Préparer le courriel',
      note: 'Le formulaire ouvre votre application courriel avec les informations préremplies. Vous pourrez vérifier le message avant de l’envoyer.'
    },
    hoursTitle: 'Horaire des consultations',
    hoursLines: [
      'Lundi à vendredi : 8 h à 20 h sur rendez-vous',
      'Samedi ou dimanche : urgence selon disponibilité'
    ],
    transitTitle: 'Accès en transport collectif',
    realtimeTitle: 'Horaires d’autobus en temps réel sur votre cellulaire',
    realtimeText: 'Composez le 52786 (LASTM), puis inscrivez dans le message texte le numéro de votre ligne et le code d’arrêt en les séparant par une espace.',
    stopsTitle: 'Arrêts d’autobus devant la clinique',
    stopIntro: 'Ligne 129 — arrêt au coin Côte-Sainte-Catherine / Woodbury',
    north: 'Direction Nord',
    south: 'Direction Sud',
    northCode: 'Code d’arrêt : 51221',
    southCode: 'Code d’arrêt : 51222',
    lineLinksTitle: 'Lignes 129 Nord et 129 Sud',
    northLink: '129 Côte-Sainte-Catherine direction Nord',
    southLink: '129 Côte-Sainte-Catherine direction Sud',
    phoneScheduleTitle: 'Horaires des autobus au téléphone',
    phoneScheduleText: 'Composez le 514 288-6287 (A•U•T•O•B•U•S). Le code d’arrêt à cinq chiffres et le numéro de la ligne de bus vous seront demandés. Vous trouverez ce code sur le panneau à l’arrêt ou en consultant l’outil Horaires de la section Se déplacer de la STM.',
    stmLinkText: 'Consulter la section Se déplacer de la STM',
    memberAlt: 'Logo membre d’Ostéopathie Québec'
  },
  en: {
    metaTitle: 'Contact | Muriel Aubry Osteopathy',
    metaDescription: 'Contact information, appointment form, office hours and public transit directions for Muriel Aubry’s osteopathy clinic in Montreal.',
    heroKicker: 'Contact',
    heroTitle: 'Contact information',
    heroIntro: 'Appointments are made by telephone, text message or email. The form below prepares an email with your availabilities.',
    coordinatesTitle: 'Contact information',
    emailLabel: 'Email',
    phoneLabel: 'Phone (cell phone)',
    addressLabel: 'Address',
    addressLines: [
      'Muriel Aubry, D.O., Ph. D.',
      '2704 Côte-Sainte-Catherine Road (at the corner of Woodbury)',
      'Montreal, QC H3T 1B7'
    ],
    metroLabel: 'Metro',
    metroValue: 'Université-de-Montréal',
    busLabel: 'Bus',
    busLines: [
      'Line 129 (on Côte-Sainte-Catherine)',
      'Line 51 (on Edouard-Montpetit)'
    ],
    websiteLabel: 'Web Site',
    roomAlt: 'Clinic treatment room',
    mapTitle: 'Clinic map',
    appointmentTitle: 'To make an appointment',
    appointmentText: 'Appointments can be made by telephone or text message at 514-512-9040, by email, or by filling out the form below. Please indicate your availabilities.',
    form: {
      name: 'Name',
      email: 'Email',
      phone: 'Phone (optional)',
      subject: 'Subject',
      message: 'Message',
      preferredDays: 'Preferred day(s)',
      preferredDaysPlaceholder: 'Indicate if needed which day(s) of the week work best.',
      preferences: 'Preferences',
      anyTime: 'Any time',
      morning: 'Morning',
      afternoon: 'Afternoon',
      evening: 'Evening',
      submit: 'Prepare email',
      note: 'The form opens your email application with the information pre-filled. You can review the message before sending it.'
    },
    hoursTitle: 'Office hours',
    hoursLines: [
      'Tuesday to Thursday: 8:00 a.m. to 8:00 p.m.',
      'Saturday or Sunday: emergencies, if available'
    ],
    transitTitle: 'Public transit access',
    realtimeTitle: 'Real-time bus schedules on your cell',
    realtimeText: 'Dial 52786 (LASTM), then write your bus line number and the stop code in the text message, using a space to separate them.',
    stopsTitle: 'Bus stops in front of the clinic',
    stopIntro: 'Line 129 — bus stop at the corner of Côte-Sainte-Catherine / Woodbury',
    north: 'North direction',
    south: 'South direction',
    northCode: 'Stop code: 51221',
    southCode: 'Stop code: 51222',
    lineLinksTitle: 'Lines 129 North and 129 South',
    northLink: '129 Côte-Sainte-Catherine direction North',
    southLink: '129 Côte-Sainte-Catherine direction South',
    phoneScheduleTitle: 'Bus schedules on the telephone',
    phoneScheduleText: 'Dial 514 288-6287 (A•U•T•O•B•U•S). You will be asked for the five-digit stop code and the bus line number. You will find this code on the sign at the bus stop or by consulting the Hours tool in the Getting around section of the STM.',
    stmLinkText: 'Open the STM Getting around section',
    memberAlt: 'Ostéopathie Québec member logo'
  }
};
