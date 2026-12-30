import type { Locale } from './routes';

type PrivacySection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

export const privacyContent: Record<Locale, {
  metaTitle: string;
  metaDescription: string;
  heroKicker: string;
  heroTitle: string;
  intro: string[];
  sections: PrivacySection[];
  updatedLabel: string;
  updatedDate: string;
  responsibleTitle: string;
  translationNote?: string;
}> = {
  fr: {
    metaTitle: 'Politique de confidentialité | Muriel Aubry Ostéopathie',
    metaDescription: 'Politique de confidentialité et sécurité des renseignements personnels de Muriel Aubry, Ostéopathe.',
    heroKicker: 'À propos de moi',
    heroTitle: 'Politique de confidentialité et sécurité des documents personnels',
    intro: [
      `Muriel Aubry, Ostéopathe reconnaît l’importance d’assurer la protection des renseignements personnels qu’elle recueille via son site Internet (www.murielaubryosteo.info), par tout autre moyen technologique ou lors des consultations.`,
      `À ce titre, Muriel Aubry, Ostéopathe, est responsable de la protection des renseignements personnels qu’elle détient ou qu’elle confie, le cas échéant, à un tiers.`,
      `Par « renseignements personnels », il convient d’entendre tout renseignement qui concerne une personne physique et qui permet, directement ou non, de l’identifier.`,
      `La présente Politique de confidentialité s’applique à toute personne qui visite notre site Internet et utilise les différents services qui y sont présentés ou interagit avec nous par le biais de celui-ci ou de tout autre moyen technologique.`,
      `Elle fait état de la manière dont Muriel Aubry, Ostéopathe protège vos renseignements personnels, et ce, afin de tenir compte des exigences des lois applicables en la matière au Québec, à savoir la Loi sur la protection des renseignements personnels dans le secteur privé (RLRQ, c. P-39.1) et la loi 25.`
    ],
    sections: [
      {
        heading: '1) Renseignements personnels que nous recueillons',
        paragraphs: [
          `Dans le cadre de vos interactions avec nous, Muriel Aubry, Ostéopathe recueille certains renseignements personnels vous concernant. Les renseignements personnels que nous recueillons sont nécessaires afin de vous offrir les services demandés. Ces renseignements varient en fonction des personnes auprès de qui ils sont recueillis.`,
          `Renseignements personnels et données vous concernant susceptibles d'être recueillis via le site Internet et autres moyens technologiques :`
        ],
        bullets: [
          'Nom complet',
          'Adresse postale, adresse courriel',
          'Téléphone (au domicile et/ou travail, et/ou cellulaire)',
          'Date de naissance',
          'Date et durée des consultations ainsi que le prix facturé pour le service',
          `Informations sur les occupations, condition de santé, antécédents médicaux et médication communiquées par le client par un moyen technologique ou que le client souhaite faire numériser. À noter que ces informations sur les occupations et le dossier médical sont, en toute autre circonstance incluant durant les consultations, uniquement consignées dans le dossier du client sur papier.`
        ]
      },
      {
        heading: '2) Finalité de la collecte',
        paragraphs: ['Muriel Aubry, Ostéopathe recueille vos renseignements personnels pour atteindre les objectifs décrits ci-dessous.'],
        bullets: [
          'prendre les rendez-vous en ligne, par courriel ou par téléphone',
          'contacter le client si nécessaire (en lien avec les services offerts et les requêtes du client)',
          'évaluer les besoins du client, informer des options et services offerts',
          'fournir les soins de façon sécuritaire en respectant les contre-indications partielles ou totales selon la santé du client, effectuer un suivi efficace entre chaque rendez-vous',
          'remettre un reçu d’assurance en respect des normes'
        ]
      },
      {
        heading: '3) Moyens par lesquels vos renseignements personnels sont recueillis',
        paragraphs: [`Muriel Aubry, Ostéopathe recueille vos renseignements personnels par le biais de son site internet, de courriels, messages textes selon le(s) moyen(s) initiés ou appropriés pour le patient, plateformes de nos fournisseurs externes (Calendrier, CRM/Comptabilité-Facturation).`]
      },
      {
        heading: '4) Consentement',
        paragraphs: [
          `En visitant notre site Internet ou encore en nous fournissant des renseignements personnels (par courriel, en remplissant un de nos formulaires en ligne, par téléphone/message texte, par nos réseaux sociaux), Muriel Aubry, Ostéopathe considère que vous consentez à leur utilisation et à leur communication aux fins mentionnées ci-dessus.`,
          `Vous pouvez en tout temps retirer votre consentement à l’utilisation et à la communication des renseignements personnels collectés par Muriel Aubry, Ostéopathe. Vous pouvez exercer votre droit en communiquant avec nous à l’adresse suivante : murielaubryosteo@gmail.com. Le retrait de votre consentement pourrait nous empêcher de vous fournir ou de continuer à vous fournir certains de nos services.`
        ]
      },
      {
        heading: '5) Utilisation et communication',
        paragraphs: [
          `En aucun cas, Muriel Aubry, Ostéopathe n’utilise ni ne communique vos renseignements personnels sans votre consentement. Toutefois, Muriel Aubry, Ostéopathe peut être tenu de communiquer vos renseignements personnels à des tiers, sans votre consentement, lorsque la loi nous le permet, par exemple : aux autorités qui ont le droit de les exiger, pour se conformer à toute ordonnance d’un tribunal ou encore si nous croyons que la communication est nécessaire en raison d’une situation d’urgence mettant en danger la vie, la santé ou la sécurité de la personne concernée ou encore pour prévenir un acte de violence, dont un suicide.`
        ]
      },
      {
        heading: '6) Conservation des renseignements personnels',
        paragraphs: [
          `Muriel Aubry, Ostéopathe conserve vos renseignements personnels uniquement pendant la durée nécessaire pour réaliser les fins pour lesquelles ils ont été collectés, sauf lorsque la loi prévoit une durée de conservation différente pour répondre aux exigences légales.`,
          `En général, vos renseignements personnels sont traités et hébergés au Québec. Toutefois, dans le cas où ceux-ci seraient communiqués ou hébergés à l’extérieur, Muriel Aubry, Ostéopathe s’assure que vos renseignements personnels sont protégés de manière adéquate et que le transfert est prévu par entente.`
        ]
      },
      {
        heading: '7) Mesures de sécurité',
        paragraphs: [
          `Muriel Aubry, Ostéopathe protège vos renseignements personnels par des mesures de sécurité appropriées à la nature de ceux-ci et ce, afin d'éviter qu’une personne puisse y avoir accès, les utiliser, les communiquer à des tiers alors qu’elle n’y était pas autorisée ou encore afin de prévenir les pertes ou toute autre atteinte à la protection de ceux-ci.`,
          `Nous avons pris des mesures pour faire en sorte que seuls les membres de notre personnel qui doivent avoir accès à vos renseignements personnels dans le cadre de leurs fonctions soient autorisés à y accéder. Nous nous assurons également que les tiers à qui nous communiquons vos renseignements personnels prennent les mesures pour assurer le caractère confidentiel des renseignements que nous leur confions et qu’ils ne les utilisent que pour les fins prévues à l’entente conclue avec eux. L'accès à toutes les informations numériques est contrôlé par des mots de passe connus uniquement de la propriétaire (Muriel Aubry). L'accès aux informations sur support papier est contrôlé par l'utilisation de classeurs verrouillables dans une pièce à accès restreint.`
        ]
      },
      {
        heading: '8) Accès et rectification à vos renseignements personnels',
        paragraphs: [
          'Il est important que les renseignements personnels que nous détenons à votre sujet soient à jour. Veuillez nous informer de tout changement quant à ceux-ci.',
          'De plus, vous pouvez soumettre une demande :'
        ],
        bullets: [
          'd’accès à vos renseignements personnels',
          'de rectification de vos renseignements personnels',
          'de retrait de votre consentement à l’utilisation ou à la communication de vos renseignements personnels',
          'de cessation de la diffusion de vos renseignements personnels, de désindexation',
          'de portabilité (à partir du 22 septembre 2024)'
        ]
      },
      {
        heading: '9) Porter plainte',
        paragraphs: [
          `Nous reconnaissons l’importance de protéger vos renseignements personnels. Advenant le cas où vous souhaitez déposer une plainte quant à la protection que Muriel Aubry, Ostéopathe accorde aux renseignements personnels qu’elle détient, vous pouvez le faire en contactant Muriel Aubry à titre de responsable de la protection des renseignements personnels par courriel à l'adresse suivante : murielaubryosteo@gmail.com ou par lettre à l'adresse postale : 2704 chemin de la Côte-Sainte-Catherine, Montréal, QC H3T 1B7.`
        ]
      },
      {
        heading: '10) Nous contacter',
        paragraphs: [
          `Vous pouvez communiquer avec nous au sujet de la présente Politique de confidentialité ou encore formuler des commentaires, exercer vos droits, déposer une plainte en contactant Muriel Aubry à titre de responsable de la protection des renseignements personnels par courriel à l'adresse suivante : murielaubryosteo@gmail.com ou par lettre à l'adresse postale : 2704 chemin de la Côte-Sainte-Catherine, Montréal, QC H3T 1B7.`
        ]
      }
    ],
    updatedLabel: 'Mise à jour de la politique',
    updatedDate: '10 mars 2024',
    responsibleTitle: 'Responsable de la protection des renseignements personnels'
  },
  en: {
    metaTitle: 'Privacy Policy | Muriel Aubry Osteopathy',
    metaDescription: 'Privacy policy and security of personal information for Muriel Aubry, Osteopath.',
    heroKicker: 'About me',
    heroTitle: 'Privacy policy and security of personal documents',
    intro: [
      `Muriel Aubry, Osteopath, recognizes the importance of protecting the personal information she collects through her website (www.murielaubryosteo.info), by any other technological means or during consultations.`,
      `In this capacity, Muriel Aubry, Osteopath, is responsible for protecting the personal information she holds or entrusts, where applicable, to a third party.`,
      `“Personal information” means any information concerning a natural person that directly or indirectly allows that person to be identified.`,
      `This Privacy Policy applies to anyone who visits our website, uses the various services presented on it, or interacts with us through it or through any other technological means.`,
      `It describes how Muriel Aubry, Osteopath, protects your personal information in order to take into account the requirements of applicable Québec laws, namely the Act respecting the protection of personal information in the private sector (CQLR, c. P-39.1) and Law 25.`
    ],
    sections: [
      {
        heading: '1) Personal information we collect',
        paragraphs: [
          `In the course of your interactions with us, Muriel Aubry, Osteopath, collects certain personal information about you. The personal information we collect is necessary to provide you with the requested services. This information varies depending on the people from whom it is collected.`,
          `Personal information and data about you that may be collected through the website and other technological means:`
        ],
        bullets: [
          'Full name',
          'Mailing address, email address',
          'Telephone (home and/or work, and/or mobile)',
          'Date of birth',
          'Date and duration of consultations as well as the price charged for the service',
          `Information about occupations, health condition, medical history and medication communicated by the client through a technological means or that the client wishes to have digitized. Please note that this occupational and medical-record information is, in all other circumstances including during consultations, recorded only in the client’s paper file.`
        ]
      },
      {
        heading: '2) Purpose of collection',
        paragraphs: ['Muriel Aubry, Osteopath, collects your personal information to achieve the objectives described below.'],
        bullets: [
          'schedule appointments online, by email or by telephone',
          'contact the client if necessary (in connection with the services offered and the client’s requests)',
          'assess the client’s needs and inform them of available options and services',
          'provide care safely while respecting partial or total contraindications according to the client’s health, and provide effective follow-up between appointments',
          'issue an insurance receipt in accordance with standards'
        ]
      },
      {
        heading: '3) Means by which your personal information is collected',
        paragraphs: [`Muriel Aubry, Osteopath, collects your personal information through her website, emails and text messages according to the means initiated or appropriate for the patient, and through platforms of our external providers (Calendar, CRM/Accounting-Billing).`]
      },
      {
        heading: '4) Consent',
        paragraphs: [
          `By visiting our website or by providing personal information to us (by email, by completing one of our online forms, by telephone/text message, or through our social networks), Muriel Aubry, Osteopath, considers that you consent to its use and communication for the purposes mentioned above.`,
          `You may withdraw your consent at any time to the use and communication of personal information collected by Muriel Aubry, Osteopath. You may exercise this right by contacting us at murielaubryosteo@gmail.com. Withdrawing your consent may prevent us from providing or continuing to provide some of our services.`
        ]
      },
      {
        heading: '5) Use and communication',
        paragraphs: [
          `Under no circumstances does Muriel Aubry, Osteopath, use or communicate your personal information without your consent. However, Muriel Aubry, Osteopath, may be required to communicate your personal information to third parties without your consent when permitted by law, for example: to authorities legally entitled to require it, to comply with a court order, or if we believe communication is necessary because of an emergency endangering the life, health or safety of the person concerned, or to prevent an act of violence, including suicide.`
        ]
      },
      {
        heading: '6) Retention of personal information',
        paragraphs: [
          `Muriel Aubry, Osteopath, keeps your personal information only for the time necessary to achieve the purposes for which it was collected, unless the law provides for a different retention period to meet legal requirements.`,
          `In general, your personal information is processed and hosted in Québec. However, if it is communicated or hosted outside Québec, Muriel Aubry, Osteopath, ensures that your personal information is adequately protected and that the transfer is provided for by agreement.`
        ]
      },
      {
        heading: '7) Security measures',
        paragraphs: [
          `Muriel Aubry, Osteopath, protects your personal information using security measures appropriate to its nature, in order to prevent a person from accessing it, using it or communicating it to third parties without authorization, and to prevent loss or any other breach of its protection.`,
          `We have taken measures to ensure that only staff members who must have access to your personal information in the course of their duties are authorized to access it. We also ensure that third parties to whom we communicate your personal information take measures to ensure the confidentiality of the information entrusted to them and that they use it only for the purposes provided for in the agreement concluded with them. Access to all digital information is controlled by passwords known only to the owner (Muriel Aubry). Access to paper records is controlled through lockable binders in a restricted-access room.`
        ]
      },
      {
        heading: '8) Access to and rectification of your personal information',
        paragraphs: [
          'It is important that the personal information we hold about you is up to date. Please inform us of any change to it.',
          'You may also submit a request:'
        ],
        bullets: [
          'for access to your personal information',
          'for rectification of your personal information',
          'to withdraw your consent to the use or communication of your personal information',
          'to cease disseminating your personal information, or for de-indexation',
          'for portability (effective September 22, 2024)'
        ]
      },
      {
        heading: '9) Filing a complaint',
        paragraphs: [
          `We recognize the importance of protecting your personal information. If you wish to file a complaint regarding the protection that Muriel Aubry, Osteopath, provides to the personal information she holds, you may do so by contacting Muriel Aubry as the person responsible for the protection of personal information by email at murielaubryosteo@gmail.com or by mail at 2704 chemin de la Côte-Sainte-Catherine, Montréal, QC H3T 1B7.`
        ]
      },
      {
        heading: '10) Contact us',
        paragraphs: [
          `You may contact us about this Privacy Policy, formulate comments, exercise your rights, or file a complaint by contacting Muriel Aubry as the person responsible for the protection of personal information by email at murielaubryosteo@gmail.com or by mail at 2704 chemin de la Côte-Sainte-Catherine, Montréal, QC H3T 1B7.`
        ]
      }
    ],
    updatedLabel: 'Policy updated',
    updatedDate: 'March 10, 2024',
    responsibleTitle: 'Responsible for the protection of personal information'
  }
};
