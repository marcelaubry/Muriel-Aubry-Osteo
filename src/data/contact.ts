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
  whatsAppLabel: string;
  textLabel: string;
  emailActionLabel: string;
  methodsNote: string;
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
    metaDescription: 'Coordonnées, heures de consultation et accès en transport collectif à la clinique de Muriel Aubry à Montréal.',
    heroKicker: 'Contact',
    heroTitle: 'Coordonnées',
    heroIntro: 'Les rendez-vous se prennent par WhatsApp, message texte ou courriel. Partagez simplement vos disponibilités par le moyen qui vous convient.',
    coordinatesTitle: 'Coordonnées',
    emailLabel: 'Courriel',
    phoneLabel: 'WhatsApp / message texte',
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
    appointmentText: 'Les rendez-vous peuvent être pris par WhatsApp ou message texte au 514 512-9040, ou par courriel. Merci d’indiquer vos disponibilités dans votre message.',
    whatsAppLabel: 'WhatsApp',
    textLabel: 'Message texte',
    emailActionLabel: 'Courriel',
    methodsNote: 'Aucun formulaire à remplir : écrivez directement vos disponibilités par WhatsApp, message texte ou courriel.',
    hoursTitle: 'Horaire des consultations',
    hoursLines: [
      'Lundi, mardi, jeudi, vendredi : 9 h à 18 h sur rendez-vous'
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
    metaDescription: 'Contact information, office hours and public transit directions for Muriel Aubry’s osteopathy clinic in Montreal.',
    heroKicker: 'Contact',
    heroTitle: 'Contact information',
    heroIntro: 'Appointments are made by WhatsApp, text message or email. Simply share your availability in the way that suits you best.',
    coordinatesTitle: 'Contact information',
    emailLabel: 'Email',
    phoneLabel: 'WhatsApp / text message',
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
    appointmentText: 'Appointments can be made by WhatsApp or text message at 514-512-9040, or by email. Please include your availability in your message.',
    whatsAppLabel: 'WhatsApp',
    textLabel: 'Text message',
    emailActionLabel: 'Email',
    methodsNote: 'No form to fill out: send your availability directly by WhatsApp, text message or email.',
    hoursTitle: 'Office hours',
    hoursLines: [
      'Monday, Tuesday, Thursday, Friday: 9:00 a.m. to 6:00 p.m. by appointment'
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
