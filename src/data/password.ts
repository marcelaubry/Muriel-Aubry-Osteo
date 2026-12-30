import type { Locale } from './routes';

export const passwordContent: Record<Locale, {
  metaTitle: string;
  metaDescription: string;
  heroKicker: string;
  heroTitle: string;
  heroIntro: string;
  formTitle: string;
  name: string;
  birth: string;
  contact: string;
  reason: string;
  firstAppointment: string;
  followupAppointment: string;
  message: string;
  messagePlaceholder: string;
  submit: string;
  note: string;
  responseTime: string;
  parkingLink: string;
}> = {
  fr: {
    metaTitle: 'Demande de mot de passe | Muriel Aubry Ostéopathie',
    metaDescription: 'Demandez le mot de passe nécessaire pour ouvrir les fichiers à accès restreint, dont les instructions de stationnement.',
    heroKicker: 'Fichiers avec accès restreint',
    heroTitle: 'Demande de mot de passe',
    heroIntro: 'Utilisez ce formulaire pour demander le mot de passe du document de stationnement ou d’un autre fichier à accès restreint.',
    formTitle: 'Votre demande',
    name: 'Nom et prénom',
    birth: 'Jour et mois de naissance',
    contact: 'Courriel ou numéro de téléphone',
    reason: 'Raison de la demande',
    firstAppointment: 'Pour mon premier rendez-vous prévu',
    followupAppointment: 'Pour mon rendez-vous de suivi',
    message: 'Message',
    messagePlaceholder: 'Je demande un mot de passe. Merci!',
    submit: 'Préparer le courriel',
    note: 'Le formulaire ouvre votre application courriel avec les informations préremplies. Vous pourrez vérifier le message avant de l’envoyer.',
    responseTime: 'Vous devriez avoir une réponse d’ici moins de 24 h.',
    parkingLink: 'Retour au document de stationnement'
  },
  en: {
    metaTitle: 'Password request | Muriel Aubry Osteopathy',
    metaDescription: 'Request the password required to open restricted-access files, including the parking instructions.',
    heroKicker: 'Restricted-access files',
    heroTitle: 'Password request',
    heroIntro: 'Use this form to request the password for the parking document or another restricted-access file.',
    formTitle: 'Your request',
    name: 'First name and name',
    birth: 'Day and month of birth',
    contact: 'Email or phone number',
    reason: 'Reason of the request',
    firstAppointment: 'For my scheduled first appointment',
    followupAppointment: 'For my follow-up appointment',
    message: 'Message',
    messagePlaceholder: 'Password request. Thanks!',
    submit: 'Prepare email',
    note: 'The form opens your email application with the information pre-filled. You can review the message before sending it.',
    responseTime: 'You should have an answer within 24 hours.',
    parkingLink: 'Back to the parking document'
  }
};
