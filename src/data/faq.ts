import type { Locale } from './routes';

export const faqContent: Record<Locale, {
  metaTitle: string;
  metaDescription: string;
  heroKicker: string;
  heroTitle: string;
  heroIntro: string;
  sessionTitle: string;
  sessionIntro: string;
  steps: { title: string; items: string[] }[];
  postTitle: string;
  postParagraphs: string[];
  dressTitle: string;
  dressText: string;
  countTitle: string;
  countParagraphs: string[];
  prevention: string;
}> = {
  fr: {
    metaTitle: 'Questions et informations | Muriel Aubry Ostéopathie',
    metaDescription: 'Déroulement d’une séance d’ostéopathie, recommandations après la séance, vêtements conseillés et nombre de séances requises.',
    heroKicker: 'Questions et informations',
    heroTitle: 'À quoi s’attendre pendant une séance?',
    heroIntro: 'Une séance combine l’écoute de votre historique, une évaluation ostéopathique et un traitement adapté à votre état de santé.',
    sessionTitle: 'Déroulement d’une séance',
    sessionIntro: `Les séances d'ostéopathie incluent une anamnèse, une évaluation et le traitement ostéopathique. Durant la première rencontre, le praticien aura besoin de connaître votre passé médical et vos antécédents. Vos clichés radiographiques et résultats de tests médicaux récents seront utiles, même s’ils n’apparaissent pas être en lien direct avec la problématique.`,
    steps: [
      {
        title: 'Anamnèse',
        items: [
          'Raison de la consultation (symptômes et leur mode de présentation)',
          'Antécédents médicaux, chirurgicaux, traumatiques',
          'Liens entre les différents systèmes'
        ]
      },
      {
        title: 'Évaluation ostéopathique',
        items: [
          'Tests posturaux',
          'Tests palpatoires et fonctionnels (musculaires, articulaires, vertébraux, viscéraux et cranio-sacrés)'
        ]
      },
      {
        title: 'Traitement ostéopathique',
        items: [
          'Normalisation par des manœuvres douces qui sont spécifiques à la problématique, à l’âge et à l’état de santé du patient.',
          'Explication du traitement ostéopathique au patient. Conseils et recommandation éventuelle d’exercices pour consolider les effets du traitement ostéopathique.'
        ]
      }
    ],
    postTitle: 'Après la séance',
    postParagraphs: [
      `À la suite d'une séance d’ostéopathie, vous pouvez dans certains cas vous sentir fatigué. La sensation douloureuse peut persister ou se modifier quelques heures après une séance, puis diminuer fortement dans les 24-72 h qui suivent. Durant cette période, certaines personnes peuvent ressentir des symptômes variés (raideurs, courbatures, déséquilibres digestifs, maux de tête), alors que le corps s’achemine vers un nouvel équilibre et intègre le traitement.`,
      `Il est habituellement préférable de limiter les efforts importants dans les 24-72 h qui suivent la consultation (sport, travaux ménagers intenses ou jardinage, déménagement, etc.). Il est aussi conseillé de bien s’hydrater après un traitement.`
    ],
    dressTitle: 'Comment se vêtir?',
    dressText: 'L’examen peut être fait en sous-vêtements ou habillé selon la problématique et les préférences du patient. Il est donc suggéré d’amener des vêtements souples et confortables facilitant l’examen et le traitement (short, leggings ou pantalon ample, camisole).',
    countTitle: 'Combien de séances sont requises?',
    countParagraphs: [
      `Le nombre de séances qu’il faudra effectuer pour obtenir une amélioration importante peut varier selon qu’il s’agit d’une problématique aiguë (souvent 1 ou 2 séances) ou chronique (environ 3 à 5 séances).`,
      `Si plus d'une séance est jugée nécessaire, le temps habituellement alloué entre chaque consultation sera habituellement de 8 à 10 jours dans des cas aigus et de trois semaines ou plus dans des cas chroniques. Il est considéré comme souhaitable de laisser suffisamment de temps au patient pour atteindre au mieux sa propre homéostasie à la suite d'un traitement.`,
      `Si nécessaire, l’ostéopathe peut vous diriger vers un autre professionnel de la santé.`
    ],
    prevention: `L’ostéopathie a une visée curative, mais aussi préventive, si bien qu’il n’est pas nécessaire d’avoir mal pour consulter en ostéopathie.`
  },
  en: {
    metaTitle: 'FAQ and information | Muriel Aubry Osteopathy',
    metaDescription: 'What to expect during an osteopathic session, post-consultation recommendations, clothing suggestions and how many sessions may be required.',
    heroKicker: 'FAQ and information',
    heroTitle: 'What to expect during a session?',
    heroIntro: 'A session combines your health history, an osteopathic physical examination and treatment adapted to your health status.',
    sessionTitle: 'What happens during a session?',
    sessionIntro: 'Every osteopathic consultation includes the establishment of a health record based on the medical history of the patient, a physical examination and the treatment. During the initial consultation, the osteopath will conduct a health survey, paying close attention to complaints, health issues or medical interventions that you may have received in the past. A review of your most recent blood tests, X-rays and other medical tests will be useful, even though they might not appear to be directly linked to the problem.',
    steps: [
      {
        title: 'Establishment of a health record',
        items: [
          'Reason for consulting (symptoms and how they occurred)',
          'Medical, surgical and traumatic history',
          'Links between the body’s different systems'
        ]
      },
      {
        title: 'Osteopathic physical examination',
        items: [
          'Postural tests',
          'Functional and palpation tests (muscular, articular, spine, visceral and craniosacral)'
        ]
      },
      {
        title: 'Osteopathic treatment',
        items: [
          'Normalization of mobility and function by choosing the osteopathic therapy techniques appropriate for every patient’s issue, age and health status.',
          'Explanation of the identified reasons for specific dysfunctions, goals and effects of the treatment to the patient. Tips and possible exercise recommendations in order to reinforce the benefits of the treatment.'
        ]
      }
    ],
    postTitle: 'Post-consultation',
    postParagraphs: [
      'Following a session, you may experience drowsiness or tiredness. Pain sensation may continue or change after treatment, and decrease significantly during the next 24-72 hours. While the body moves towards a new balanced state and processes the treatment, some people may experience various symptoms (stiffness, muscle soreness, unbalanced digestive system, headaches).',
      'It is preferable to limit any important physical effort within one or two days after the consultation (avoid demanding physical or sport-like activities, intense household chores, gardening, moving furniture, etc.). It is also important to keep hydrated after treatment.'
    ],
    dressTitle: 'How to dress?',
    dressText: 'Based on the problem and the patient’s preference, the physical examination can be performed while fully dressed or in underwear. In order to facilitate the examination and the treatment, it is suggested to bring loose and comfortable clothes (shorts, leggings or loose pants, camisole).',
    countTitle: 'How many sessions are required?',
    countParagraphs: [
      'The number of sessions required in order to see a significant improvement will vary depending on whether it is an acute problem (often 1 or 2 sessions) or a chronic problem (approximately 3 to 5 sessions).',
      'If more than one session is deemed necessary, the time period allocated in-between consultations is about 8 to 10 days for acute cases, and 3 weeks or more for chronic cases. It is preferable to leave sufficient time in-between sessions in order to allow the patient to properly reach his own homeostasis after treatment.',
      'If necessary, the osteopath can refer you to another health professional.'
    ],
    prevention: 'While osteopathy has a curative purpose, it can also be a preventive therapy. It is not necessary to feel pain to consult.'
  }
};
