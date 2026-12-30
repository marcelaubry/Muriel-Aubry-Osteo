import type { Locale } from './routes';

type TherapistContent = {
  metaTitle: string;
  metaDescription: string;
  heroKicker: string;
  heroTitle: string;
  heroIntro: string;
  heroCredentials: string[];
  portraitAlt: string;
  biographyTitle: string;
  biography: string[];
  diplomaTitle: string;
  diplomas: { period: string; title: string; description: string }[];
  continuingTitle: string;
  continuingIntro: string;
  courses: { date: string; text: string }[];
  profilesTitle: string;
  profilesIntro: string;
  linkedinLabel: string;
  researchGateLabel: string;
};

export const therapistContent: Record<Locale, TherapistContent> = {
  fr: {
    metaTitle: 'Thérapeute | Muriel Aubry Ostéopathie',
    metaDescription: 'Profil professionnel de Muriel Aubry, ostéopathe D.O., Ph.D. (biochimie), son parcours scientifique, ses diplômes et sa formation continue.',
    heroKicker: 'Thérapeute',
    heroTitle: 'Muriel AUBRY, Ostéopathe, D.O., Ph.D. (biochimie)',
    heroIntro: 'Une pratique de l’ostéopathie enrichie par une carrière scientifique, une formation clinique approfondie et un accompagnement personnalisé.',
    heroCredentials: ['Ostéopathie D.O. et D.Sc.O.', 'Massothérapie', 'Kinésithérapie', 'Orthothérapie', 'Méthode GDS'],
    portraitAlt: 'Portrait de Muriel Aubry',
    biographyTitle: 'Parcours',
    biography: [
      `Après des études en biochimie à l’Université de Montréal (B. Sc., M. Sc., Ph. D.), Muriel Aubry complète sa formation via des stages postdoctoraux à l’Université de Caroline du Nord en neurosciences et biochimie (États-Unis), puis à l’Université McGill, à Montréal, en neurogénétique et en biologie moléculaire.`,
      `Comme chercheur, elle fonde le laboratoire de régulation de l’expression des gènes à l’Institut de recherches cliniques de Montréal. Elle poursuit ses recherches dans ce domaine comme professeur-chercheur à la Faculté de Médecine de l’Université de Montréal dans le cadre du Département de biochimie et médecine moléculaire. Elle assume la direction de ce Département pendant deux ans puis y est responsable des études de premier cycle (B.Sc.) en biochimie et médecine moléculaire.`,
      `Ses intérêts professionnels et personnels pour les sciences de la santé et l’accompagnement des patients ainsi que pour l’anatomie du mouvement et les effets de l’exercice physique l’amènent à s’orienter vers l’ostéopathie. En 2008, elle entreprend des études au Collège d’Études Ostéopathiques de Montréal et pratique l’ostéopathie en poursuivant sa carrière académique de professeur-chercheur. Depuis 2015, elle se concentre à temps plein à la pratique de l’ostéopathie dans l’optique d’offrir une approche personnalisée et intégrée du maintien ou du retour à la santé sous ses multiples aspects. Sa pratique est enrichie par plusieurs formations annuelles continues et son implication dans la supervision d'étudiants de deuxième cycle au Collège d'Etudes Ostéopathiques de Montréal.`,
      `En 2019, elle obtient un diplôme en Science Ostéopathique (D.Sc.O.) du Collège d'Études Ostéopathiques de Montréal pour son mémoire intitulé: «Effet du traitement ostéopathique chez la femme adulte atteinte de scoliose idiopathique»; elle reçoit pour ce travail de recherche clinique le Prix de mémoire William Gardner Sutherland, D.O. récompensant le mémoire le plus représentatif pour l'avancement dans le domaine de la recherche fondamentale.`
    ],
    diplomaTitle: 'Diplômée en ostéopathie, massothérapie, kinésithérapie, orthothérapie et méthode globale des chaînes musculaires GDS',
    diplomas: [
      {
        period: '2025-2026',
        title: 'Praticienne en orthothérapie',
        description: 'Diplômes de praticien en orthothérapie (200 h)'
      },
      {
        period: '2024-2025',
        title: 'Praticienne en massothérapie et Kinésithérapie',
        description: `Diplômes en massothérapie (600 h) et Kinésithérapie (600 h) — Établissement d'enseignement supérieur Ostéopathie du Canada (EEOC), Laval, Qc`
      },
      {
        period: '2020-2023',
        title: 'Praticienne de la méthode globale des chaînes musculaires GDS',
        description: 'Diplôme «Biomécanique et stratégies de traitement par la méthode des chaines musculaires et articulaires GDS» (209 h) — diplôme délivré par le Centre de formation Philippe Campignion en association avec CERA, Montréal (détails dans formations continues).'
      },
      {
        period: '2019',
        title: 'Ostéopathe — Diplômes en ostéopathie D.O. et D.Sc.O.',
        description: `Mémoire intitulé «Effet du traitement ostéopathique chez la femme adulte atteinte de scoliose idiopathique» — Collège d'Études Ostéopathiques de Montréal. Récipiendaire du Prix de mémoire William Gardner Sutherland, D.O.`
      },
      {
        period: '2008-2015',
        title: `Formation en ostéopathie au Collège d’Études Ostéopathiques de Montréal (CEO)`,
        description: `Programme de premier cycle d’ostéopathie générale et crânienne de 5 ans conduisant après le dépôt d'un mémoire de recherche au titre d'ostéopathe (D.O.)`
      }
    ],
    continuingTitle: 'Formation continue complémentaire en ostéopathie',
    continuingIntro: 'Ateliers et cours suivis, présentés du plus récent au plus ancien.',
    courses: [
      { date: 'Janvier 2026', text: `Approche ostéopathique des pathologies complexes par LMO en lien avec les Merveilleux Vaisseaux décrits en acupuncture — Partie 2, donné par Eric Prat D.O. à l'Institut Camirand Muzzi, Montréal (21 h).` },
      { date: 'Juin 2025', text: `Approche ostéopathique des pathologies complexes par le LMO en lien avec les Merveilleux Vaisseaux décrits en acupuncture, donné par Eric Prat D.O. à l'Institut Camirand Muzzi, Montréal (21 h).` },
      { date: 'Mai 2025', text: `Morphocinétique en pratique II, donné par Jean-Paul Hoppner D.O., M.R.O. à Academy of Progressive Osteopathy, Toronto (30 h).` },
      { date: 'Novembre 2024', text: `Morphocinétique en pratique I, donné par Jean-Paul Hoppner D.O., M.R.O. à Academy of Progressive Osteopathy, Toronto (30 h).` },
      { date: 'Mars 2024', text: `Formation «La bipédie, la marche et la course dans la méthode GDS: Module 3 / La course» donnée par Bernard Valentin et Critina Fritzen à Montréal — organisé à Montréal par Jérémie Fiset (24 h).` },
      { date: 'Décembre 2023', text: `Formation «La bipédie, la marche et la course dans la méthode GDS: Module 2 / La marche» donnée en ligne par Bernard Valentin et Critina Fritzen — organisé à Montréal par Jérémie Fiset (16 h).` },
      { date: 'Octobre 2023', text: `Formation «Étude de cas — Chaînes musculaires GDS» donnée à Montréal par Isabelle Bestel, kinésithérapeute-formatrice, assistée de Jocelyne Castonguay, physiothérapeute, dans le cadre du Centre CERA et du Centre professionnel Campignion (France) (20 heures).` },
      { date: 'Juin 2023', text: `Stage «Mobilisation des nerfs craniens», donné par Anne Hartley, D.O. au Collège d'Études ostéopathiques de Montréal (32 heures).` },
      { date: 'Février 2023', text: `Stage «Stratégie de traitement — Chaînes musculaires GDS / Module 4 — Colonne cervicale et membre supérieur — Accordage myofascial et ostéoarticulaire», donné à Montréal par Isabelle Bestel, kinésithérapeute-formatrice, assistée de Jocelyne Castonguay, physiothérapeute, dans le cadre du Centre CERA et du Centre professionnel Campignion (France) (21 heures).` },
      { date: 'Janvier 2023', text: `Stage «Manipulations ostéo-articulaires viscérales», donné à Montréal par Jean-Pierre Barral, D.O. dans le cadre de l'Institut Camirand Musy (19 h).` },
      { date: 'Décembre 2022', text: `Cours «Stratégie de traitement — Chaînes musculaires GDS / Module 3 — Le tronc et la respiration — Accordage myofascial et ostéoarticulaire», donné à Montréal par Isabelle Bestel, kinésithérapeute-formatrice, assistée de Jocelyne Castonguay, physiothérapeute, dans le cadre du Centre CERA (Montréal) et du Centre professionnel Campignion (France) (21 heures).` },
      { date: 'Octobre 2022', text: `Cours «Stratégie de traitement — Chaînes musculaires GDS / Module 2 — Membre inférieur — Accordage myofascial et ostéoarticulaire», donné à Montréal par Isabelle Bestel, kinésithérapeute-formatrice, assistée de Jocelyne Castonguay, physiothérapeute, dans le cadre du Centre CERA (Montréal) et du Centre professionnel Campignion (France) (21 heures).` },
      { date: 'Septembre 2022', text: `Cours «Embryologie IV: Anatomie et ontogénèse — Homunculus Interni», formation en ligne donnée par Jean-Paul Hoppner D.O., M.R.O. (Morphologicum) (30 heures).` },
      { date: 'Août 2022', text: `Cours «Stratégie de traitement — Chaînes musculaires GDS / Module 1 — Pelvis — Accordage myofascial et ostéoarticulaire», donné à Montréal par Isabelle Bestel, kinésithérapeute-formatrice, assistée de Jocelyne Castonguay, physiothérapeute, dans le cadre du Centre CERA (Montréal) et du Centre professionnel Campignion (France) (21 h).` },
      { date: 'Avril 2022', text: `Cours «Tests et Analyse: Chaînes musculaires GDS», donné à Montréal par Isabelle Bestel, kinésithérapeute-formatrice, assistée de Jocelyne Castonguay, physiothérapeute, dans le cadre du Centre CERA (Montréal) et du Centre professionnel Campignion (France) (21 h).` },
      { date: 'Mars 2022', text: `Cours «Embryologie III: Anatomie et ontogénèse — Homunculus Viscérocrani», formation en ligne donnée par Jean-Paul Hoppner D.O., M.R.O. (Morphologicum) (30 heures).` },
      { date: 'Février 2022', text: `Cours «La pratique basée sur les évidences en ostéopathie», donné en ligne par Chantal Morin, erg., D.O., Ph.D. et Andrée Aubin, D.O. dans le cadre du Centre Ostéopathique du Québec (Montréal) (15 h).` },
      { date: 'Novembre 2021', text: `Stage PA-PA: Chaines musculaires GDS donné en ligne par Renata Ungier, kinésithérapeute-formatrice (12 h), avec partie pratique suivie à Montréal avec Jocelyne Castonguay, physiothérapeute (11 h), dans le cadre du Centre CERA (Montréal) et du Centre professionnel Campignion (France) (23 h).` },
      { date: 'Septembre et novembre 2021', text: `Anatomie comparée du membre supérieur et anatomie comparée du membre inférieur par Pierre Tessier (2 h), et dissection en ligne du membre supérieur et du membre inférieur par Todd Garcia et Pierre Tessier (6 h), Laboratory of Anatomical Enlightenment, Boulder, CO, USA (8 h).` },
      { date: 'Septembre et octobre 2021', text: `Cours «Embryologie II: Anatomie et ontogénèse — Homunculus neurocranii», formation en ligne donnée par Jean-Paul Hoppner D.O., M.R.O. (Morphologicum) (30 heures).` },
      { date: 'Septembre 2021', text: `Stage PM — Chaines musculaires GDS, donné en ligne par Isabelle Bestel, kinésithérapeute-formatrice (12 h), avec partie pratique suivie à Montréal avec Jocelyne Castonguay, physiothérapeute (11 h), dans le cadre du Centre CERA (Montréal) et du Centre professionnel Campignion (France) (23 h).` },
      { date: 'Août 2021', text: `Certificat: Traitements des bébés en ostéopathie, vidéos suivies en ligne préparées par Marie-Claude Laroche, D.O., Natasha Lachapelle et Louise André Pelletier, D.O. (Ostéopathie Chambly) (5 heures).` },
      { date: 'Juillet et août 2021', text: `Stage AM — Chaines musculaires GDS, donné en ligne par Renata Ungier, kinésithérapeute-formatrice (12 h), avec partie pratique suivie à Montréal avec Jocelyne Castonguay, physiothérapeute (11 h), dans le cadre du Centre CERA (Montréal) et du Centre professionnel Campignion (France) (23 h).` },
      { date: 'Mai et juillet 2021', text: `Stage PL — Chaines musculaires GDS, donné en ligne par Isabelle Bestel, kinésithérapeute-formatrice (12 h), avec partie pratique suivie à Montréal avec Jocelyne Castonguay, physiothérapeute (11 h), dans le cadre du Centre CERA (Montréal) et du Centre professionnel Campignion (France) (23 heures).` },
      { date: 'Mars et juin 2021', text: `Stage AL — Chaines musculaires GDS, donné en ligne par Isabelle Bestel, kinésithérapeute-formatrice (12 h), avec partie pratique suivie à Montréal avec Jocelyne Castonguay, physiothérapeute (16 h), dans le cadre du Centre CERA (Montréal) et du Centre professionnel Campignion (France) (28 h).` },
      { date: 'Mars 2021', text: `Cours «Embryologie I: Anatomie et ontogénèse — Principes de base des champs métaboliques», formation en ligne donnée par Jean-Paul Hoppner D.O., M.R.O. (Morphologicum) (30 heures).` },
      { date: 'Janvier, février, mars et mai 2021', text: `Entrainement spinal: 1. Flexibilité, 2. Respiration et système nerveux, 3. Les abdominaux, 4. Posture. Formation en ligne par Émilie Fecteau B.Sc., D.O. (14 heures).` },
      { date: 'Décembre 2020', text: `Formation continue en périnatalité pour les ostéopathes — Exercices thérapeutiques en périnatalité. Formation en ligne par Emilie Fecteau B.Sc., D.O. (14 heures).` },
      { date: 'Septembre 2020', text: `Cours «Introduction à la biomécanique des chaînes G.D.S.», donné en ligne par Philippe Campignion, kinésithérapeute D.E., dans le cadre du Centre CERA (Montréal) et du Centre professionnel Campignion (France) (13 heures).` },
      { date: 'Janvier 2020', text: `Cours «Enseignements Biocinétiques et Biodynamiques de la Science de l'Ostéopathie — Cours 8: La femme enceinte et le post-partum», donné par René Brien, D.O., M.R.O. au Collège d'Études ostéopathiques de Montréal (32 heures).` },
      { date: 'Octobre 2019', text: `Cours «Enseignements Biocinétiques et Biodynamiques de la Science de l'Ostéopathie — Stage 3-4: La dynamique des fluides selon l'approche biocinétique et biodynamique», donné par Manon Smeesters, D.O. et Gael Wurz-Minetti, D.O. au Collège d'Études ostéopathiques de Montréal (32 heures).` },
      { date: 'Septembre 2018', text: `Cours «Le lien mécanique ostéopathique — Stage 4: Le viscéral», donné par le Dr Jacques Michaud, D.O. au Collège d'Études ostéopathiques de Montréal (24 heures).` },
      { date: 'Février 2018', text: `Cours «Le lien mécanique ostéopathique — Stage 3: La tête osseuse», donné par Eric Prat, D.O. au Collège d'Études ostéopathiques de Montréal (24 heures).` },
      { date: 'Novembre 2017', text: `Cours «Le lien mécanique ostéopathique — Stage 1: Le concept appliqué au rachis et au thorax», donné par Hélène Loiselle, D.O. au Collège d'Études Ostéopathiques de Montréal (24 heures).` },
      { date: 'Octobre 2017', text: `Cours «Dysfonctions glandulaires et nerveuses, approche ostéopathique», donné par Nathalie Camirand, D.O., Institut Camirand Muzzi, Montréal (30 heures).` },
      { date: 'Juin 2017', text: `Cours «Trois vertèbres crâniennes: le travail pionnier de Dre Charlotte Weaver, D.O.», donné par Dr Margaret Sorrel, D.O. et Ron Murray, D.O.M.P. au Collège d'Études Ostéopathiques de Montréal (40 heures).` },
      { date: 'Décembre 2016', text: `Cours «Dynamique de l'Encéphale et Spasmes Endôcraniens — Stage 1», donné par Geneviève Forget, D.O. au Collège d'Études Ostéopathiques de Québec (30 heures).` },
      { date: 'Novembre 2016', text: `Cours «Enseignements Biocinétiques et Biodynamiques de la Science de l'Ostéopathie — Stage 1», donné par René Briend, D.O., M.R.O.F. au Collège d'Études Ostéopathiques de Montréal (30 heures).` },
      { date: 'Octobre 2016', text: `Cours «Plagiocéphalies, jour 1, 2, 3», donné par Sylvie Lessard, D.O. au Collège d'Études Ostéopathiques de Montréal (22,5 heures).` },
      { date: 'Octobre 2015', text: `Cours «Ostéopathie et mobilité neuro-méningée», donné par Jeannine van Vliet, D.O., au Collège d’Études d’Ostéopathie de Québec (15 heures).` },
      { date: 'Août 2015', text: `Cours «La face: de la biomécanique à la biodynamie», donné par Bernard Darraillans D.O., Collège d’Études Ostéopathiques de Québec (22,5 heures).` },
      { date: 'Octobre 2014', text: `Cours «Adaptive Body Work: Active Pain Relief and Human Structural Integration», Unit 1, Foundation Principles and Techniques Certification, donné par John Sutherland, Montréal (16 heures).` },
      { date: 'Mai 2014', text: `Cours «La palpation: le dialogue avec le partenaire silencieux et le médecin intérieur», donné par Geneviève Forget, D.O., au Collège d’Études d’Ostéopathie de Québec (30 heures).` },
      { date: 'Mai 2014', text: `Cours «The best of Bernard Darraillans sur le somatoémotionnel», donné par Bernard Darraillans D.O., au Collège d’Études Ostéopathiques de Montréal (30 heures).` },
      { date: 'Juin 2012', text: `Cours «La présence consciente en Ostéopathie», donné par Bernard Darraillans D.O., au Collège d’Études Ostéopathiques de Montréal (30 heures).` },
      { date: 'Juin 2010', text: `Cours «Optimisation des techniques pour un meilleur traitement», donné par Clive Standen D.O., au Collège d’Études Ostéopathiques de Montréal (30 heures).` },
      { date: 'Juin 2009', text: `Cours «Seated Facet release technique: une part de l’héritage de l’ostéopathie venant d’Andrew T. Still», donné par Karen M. Steele D.O., au Collège d’Études Ostéopathiques de Montréal (30 heures).` }
    ],
    profilesTitle: 'Profil académique et recherche',
    profilesIntro: 'Résumé du profil académique en sciences fondamentales et recherche scientifique:',
    linkedinLabel: 'Consulter le profil LinkedIn',
    researchGateLabel: 'Consulter le profil ResearchGate'
  },
  en: {
    metaTitle: 'Therapist | Muriel Aubry Osteopathy',
    metaDescription: 'Professional profile of Muriel Aubry, osteopath D.O., Ph.D. (Biochemistry), including her scientific background, diplomas and continuing education.',
    heroKicker: 'Therapist',
    heroTitle: 'Muriel AUBRY, Osteopath, D.O., Ph.D (Biochemistry)',
    heroIntro: 'An osteopathy practice enriched by a scientific career, advanced clinical training and personalized care.',
    heroCredentials: ['Osteopathy D.O. and D.Sc.O.', 'Massotherapy', 'Kinesitherapy', 'Orthotherapy', 'GDS method'],
    portraitAlt: 'Portrait of Muriel Aubry',
    biographyTitle: 'Background',
    biography: [
      `After completing her studies in biochemistry at the Université de Montréal (B.Sc., M.Sc., Ph.D.), Muriel Aubry engaged in full-time research as a post-doctoral fellow, first in neuroscience and biochemistry at the University of North Carolina (United States), and second in neurogenetics and molecular biology at McGill University, in Montreal. As research Director, she then became head of the gene regulation and expression laboratory, at IRCM (Institut de recherches cliniques de Montréal). She continued her research projects in this field as full professor at the Faculty of Medicine in the Department of Biochemistry and Molecular Medicine of the Université de Montreal. She was Chair of the Department for two years, after which she became director of undergraduate studies (B.Sc.) in biochemistry and molecular medicine.`,
      `Muriel Aubry’s professional and personal interest in health sciences and in patient assistance, as well as her curiosity towards the anatomy of movement and the benefits of physical exercise brought her to reorient her career towards osteopathy. In 2008, she began studying at the Collège d’Études Ostéopathiques de Montréal while practicing osteopathy and pursuing her academic career as a professor and a researcher. Since 2015, she has been practicing osteopathy full-time in order to offer a personalized and integrated approach for the maintenance of health or the return to health in its many forms. Her practice is enriched by several annual continuing education courses and her involvement in the supervision of graduate students at the Collège d'Etudes Ostéopathiques de Montréal.`,
      `In 2019, she obtained a degree in Osteopathic Science (D.Sc.O.) for her thesis entitled "Effect of osteopathic treatment in adult women with idiopathic scoliosis". For this clinical research work, she received the William Gardner Sutherland Memorial Prize, D.O. for the most representative thesis for advancement of osteopathy in the field of basic research.`
    ],
    diplomaTitle: 'Diplomas in osteopathy, massotherapy, kinesitherapy, orthotherapy and the GDS muscle-chain method',
    diplomas: [
      {
        period: '2025-2026',
        title: 'Practitioner in orthotherapy',
        description: 'Diploma of practitioner in orthotherapy (200 h) — Établissement d’enseignement supérieur Ostéopathie du Canada (EEOC), Laval, QC'
      },
      {
        period: '2024-2025',
        title: 'Practitioner in massotherapy and kinesitherapy',
        description: 'Diploma of practitioner in massotherapy (600 h) and of kinesitherapist (600 h) — Établissement d’enseignement supérieur Ostéopathie du Canada (EEOC), Laval, QC'
      },
      {
        period: '2020-2023',
        title: 'GDS muscular and articular chains method',
        description: 'Diploma «Biomechanics and treatment strategies with the GDS method of muscular and articular chains» (209 h) — Centre de formation Philippe Campignion (France), in association with CERA, Montreal (detailed in continuing education).'
      },
      {
        period: '2019',
        title: 'D.Sc.O. (Diploma of Osteopathic Science) and D.O.',
        description: 'Thesis title «Effect of osteopathic treatment in adult woman with idiopathic scoliosis» (translated from French) — Collège d’Études Ostéopathiques de Montréal. Recipient of the William Gardner Sutherland, D.O. Thesis Award.'
      },
      {
        period: '2008-2015',
        title: 'Studies at the Collège d’Études Ostéopathiques de Montréal (CEO)',
        description: 'General and Cranial Osteopathy Program (five-year program at the first cycle level) leading to a diploma of Osteopath (D.O.) after the completion of a thesis.'
      }
    ],
    continuingTitle: 'Continuing education in osteopathy',
    continuingIntro: 'Workshops and courses, presented from newest to oldest.',
    courses: [
      { date: 'January 2026', text: `«Osteopathic approach to complex pathologies by LMO in connection with the Marvelous Vessels described in acupuncture — Part 2», given by Eric Prat D.O. at Institut Camirand Muzzi, Montreal (21 h).` },
      { date: 'June 2025', text: `«Osteopathic approach to complex pathologies by LMO in connection with the Marvelous Vessels described in acupuncture», given by Eric Prat D.O. at Institut Camirand Muzzi, Montreal (21 h).` },
      { date: 'May 2025', text: `«Morphokinetics in practice II», given by Jean-Paul Hoppner D.O., M.R.O. at Academy of Progressive Osteopathy, Toronto (30 h).` },
      { date: 'November 2024', text: `«Morphokinetics in practice I», given by Jean-Paul Hoppner D.O., M.R.O. at Academy of Progressive Osteopathy, Toronto (30 h).` },
      { date: 'March 2024', text: `«Bipedia, walking and running according to the GDS method: Running (Module 3)», given in Montreal by Bernard Valentin and Critina Fritzen — organized in Quebec by Jérémie Fiset (21 h).` },
      { date: 'December 2023', text: `«Bipedia, walking and running according to the GDS method: Walking (Module 2)», given online by Bernard Valentin and Critina Fritzen (16 h) — organized in Quebec by Jérémie Fiset.` },
      { date: 'October 2023', text: `«Case study — GDS muscular chains», given in Montreal by Isabelle Bestel, kinesitherapist, and Jocelyne Castonguay, physiotherapist, in the context of Centre CERA (Montréal) and Centre professionnel Campignion (France) (20 hours).` },
      { date: 'June 2023', text: `«Mobilisation of Cranial Nerves», given by Anne Hartley, D.O. at Collège d'Études Ostéopathiques de Montréal (32 h).` },
      { date: 'February 2023', text: `«Strategies of treatment — GDS muscular chains / Module 4: Cervicals and upper limbs», given in Montréal by Isabelle Bestel, kinesitherapist, and Jocelyne Castonguay, physiotherapist, in the context of Centre CERA (Montréal) and Centre professionnel Campignion (France) (21 h).` },
      { date: 'January 2023', text: `«Visceral osteoarticular manipulations», given in Montréal by Jean-Pierre Barral, D.O., Institut Camirand Muzzi, Montréal (19 h).` },
      { date: 'December 2022', text: `«Strategies of treatment — GDS muscular chains / Module 3: Thorax and respiration», given in Montréal by Isabelle Bestel, kinesitherapist, and Jocelyne Castonguay, physiotherapist, in the context of Centre CERA (Montréal) and Centre professionnel Campignion (France) (21 h).` },
      { date: 'October 2022', text: `«Strategies of treatment — GDS muscular chains / Module 2: Lower limbs», given in Montréal by Isabelle Bestel, kinesitherapist, and Jocelyne Castonguay, physiotherapist, in the context of Centre CERA (Montréal) and Centre professionnel Campignion (France) (21 h).` },
      { date: 'September 2022', text: `«Embryology IV: Anatomy and ontogenesis — Homunculus Interni», given online by Jean-Paul Hoppner D.O., M.R.O. (Morphologicum) (30 h).` },
      { date: 'August 2022', text: `«Strategies of treatment — GDS muscular chains / Module 1: Pelvis», given in Montréal by Isabelle Bestel, kinesitherapist, and Jocelyne Castonguay, physiotherapist, in the context of Centre CERA (Montréal) and Centre professionnel Campignion (France) (21 h).` },
      { date: 'April 2022', text: `«Tests and Analysis: GDS muscular chains», given in Montréal by Isabelle Bestel, kinesitherapist, and Jocelyne Castonguay, physiotherapist, in the context of Centre CERA (Montréal) (21 h).` },
      { date: 'March 2022', text: `«Embryology III: Anatomy and ontogenesis — Homunculus Viscerocrani», given online by Jean-Paul Hoppner D.O., M.R.O. (Morphologicum) (30 h).` },
      { date: 'February 2022', text: `«Evidence-based practice in osteopathy», given online by Chantal Morin, erg., D.O., Ph.D. and Andrée Aubin, D.O. — Centre Ostéopathique du Québec, Montreal (15 h).` },
      { date: 'November 2021', text: `«GDS muscular chain PA-AP», given online by Renata Ungier, kinesitherapist (12 h), with practice given in Montréal by Jocelyne Castonguay, physiotherapist (11 h), in the context of Centre CERA (Montréal) and Centre professionnel Campignion (France) (23 h).` },
      { date: 'September and November 2021', text: `«Anatomie comparée du Membre Supérieur et Anatomie comparée du Membre Inférieur» by Pierre Tessier (2 h), and «Dissection en ligne du Membre Supérieur et du Membre Inférieur» by Todd Garcia and Pierre Tessier (6 h), Laboratory of Anatomical Enlightenment, Boulder, CO, USA (8 h).` },
      { date: 'September and October 2021', text: `«Embryologie II: Anatomy and ontogenesis — Homunculus neurocranii», given online by Jean-Paul Hoppner D.O., M.R.O. (Morphologicum) (30 hours).` },
      { date: 'September 2021', text: `«GDS muscular chain PM», given online by Isabelle Bestel, kinesitherapist (12 h), with practice given in Montréal by Jocelyne Castonguay, physiotherapist (11 h), in the context of Centre CERA (Montréal) and Centre professionnel Campignion (France) (23 h).` },
      { date: 'August 2021', text: `«Certificat: Traitements des bébés en ostéopathie», online videos prepared by Marie-Claude Laroche, D.O., Natasha Lachapelle and Louise André Pelletier, D.O. (Ostéopathie Chambly) (5 hours).` },
      { date: 'July and August 2021', text: `«GDS muscular chain AM», given online by Renata Ungier, kinesitherapist (12 h), with practice given in Montréal by Jocelyne Castonguay, physiotherapist (11 h), in the context of Centre CERA (Montréal) and Centre professionnel Campignion (France) (23 h).` },
      { date: 'May and July 2021', text: `«GDS muscular chain PL», given online by Isabelle Bestel, kinesitherapist (12 h), with practice given in Montréal by Jocelyne Castonguay, physiotherapist (11 h), in the context of Centre CERA (Montréal) and Centre professionnel Campignion (France) (23 h).` },
      { date: 'March and June 2021', text: `«GDS muscular chain AL», given online by Isabelle Bestel, kinesitherapist (12 h), with practice given in Montréal by Jocelyne Castonguay, physiotherapist (16 h), in the context of Centre CERA (Montréal) and Centre professionnel Campignion (France) (28 h).` },
      { date: 'March 2021', text: `«Embryology I: Anatomy and ontogenesis — Basic principles for metabolic fields», given online by Jean-Paul Hoppner D.O., M.R.O. (Morphologicum) (30 hours).` },
      { date: 'January, February, March and May 2021', text: `«Spinal training: 1. Flexibility, 2. Breathing and nervous system, 3. Abdominal muscles, 4. Posture», given online by Émilie Fecteau B.Sc., D.O. (14 hours).` },
      { date: 'December 2020', text: `«Continuing education in perinatal care for osteopaths — Therapeutic exercises in the perinatal period», given online by Emilie Fecteau B.Sc., D.O. (14 hours).` },
      { date: 'September 2020', text: `«Introduction to the biomechanics of the G.D.S. muscular and articular chains», given online by Philippe Campignion, physiotherapist, D.E., as part of the CERA center activities (Montreal) and Centre professionnel Campignion (France) (13 hours).` },
      { date: 'January 2020', text: `«Biokinetic and Biodynamic Teachings of the Science of Osteopathy — Stage 8: Pregnant and post-partum woman», given by René Brien, D.O., M.R.O. at Collège d'Études Ostéopathiques de Montréal (32 hours).` },
      { date: 'October 2019', text: `«Biokinetic and Biodynamic Teachings of the Science of Osteopathy — Stage 3-4: Fluid dynamics according to the biokinetic and biodynamic approach», given by Manon Smeesters, D.O. and Gael Wurz-Minetti, D.O. at Collège d'Études Ostéopathiques de Montréal (32 hours).` },
      { date: 'September 2018', text: `«The Mechanical Link Osteopathic — LMO4. Visceral», given by Dr. Jacques Michaud D.O. at Collège d'Études Ostéopathiques de Montréal (24 hours).` },
      { date: 'February 2018', text: `«The Mechanical Link Osteopathic — LMO3. The Bony Head», given by Eric Prat, D.O. at Collège d'Études Ostéopathiques de Montréal (24 hours).` },
      { date: 'November 2017', text: `«Osteopathic Mechanical Link — LMO 1: LMO concept applied to Rachis and Thorax», given by Hélène Loiselle, D.O. at Collège d'Études Ostéopathiques de Montréal (24 hours).` },
      { date: 'October 2017', text: `«Glandular and Nervous Dysfunction: Osteopathic approach», given by Nathalie Camirand, D.O., Institut Camirand Muzzi, Montréal (30 hours).` },
      { date: 'June 2017', text: `«Three cranial vertebrae: The pioneering work of Dr. Charlotte Weaver, D.O.», given by Dr. Margaret Sorrel, D.O. and Ron Murray, D.O.M.P. at Collège d'Études Ostéopathiques de Montréal (40 hours).` },
      { date: 'December 2016', text: `«Dynamique de l'Encéphale et Spasmes Endôcraniens — Seminar 1», given by Geneviève Forget, D.O. at the Collège d'Études Ostéopathiques de Québec (30 hours).` },
      { date: 'November 2016', text: `«Enseignements Biocinétiques et Biodynamiques de la Science de l'Ostéopathie — Seminar 1», given by René Briend, D.O., M.R.O.F. at the Collège d'Études Ostéopathiques de Montréal (30 hours).` },
      { date: 'October 2016', text: `«Plagiocephaly, day 1, 2, 3», given by Sylvie Lessard, D.O. at the Collège d'Études Ostéopathiques de Montréal (22.5 hours).` },
      { date: 'October 2015', text: `«Ostéopathie et mobilité neuro-méningée», given by Jeannine van Vliet, D.O. at the Collège d’Études d’Ostéopathie de Québec (15 hours).` },
      { date: 'August 2015', text: `«The face: From biomechanics to biodynamy», given by Bernard Darraillans D.O. at the Collège d’Études Ostéopathiques de Québec (22.5 hours).` },
      { date: 'October 2014', text: `«Adaptive Body Work: Active Pain Relief and Human Structural Integration» — Unit 1, Foundation Principles and Techniques Certification, given by John Sutherland in Montreal (16 hours).` },
      { date: 'May 2014', text: `«Palpatory skills: Dialogue Between the Silent Partner and the Physician Within», given by Geneviève Forget D.O. at the Collège d’Ostéopathie de Québec (30 hours).` },
      { date: 'May 2014', text: `«The Best of Bernard Darraillans on Somato Emotional Release», given by Bernard Darraillans D.O. at the Collège d’Études Ostéopathiques de Montréal (30 hours).` },
      { date: 'June 2012', text: `«The Conscious Presence in Osteopathy», given by Bernard Darraillans D.O. at the Collège d’Études Ostéopathiques de Montréal (30 hours).` },
      { date: 'June 2010', text: `«Optimizing Techniques for Better Treatments», given by Clive Standen D.O. at the Collège d’Études Ostéopathiques de Montréal (30 hours).` },
      { date: 'June 2009', text: `«Seated Facet Release Technique From the Still Family», given by Karen M. Steele D.O. at the Collège d’Études Ostéopathiques de Montréal (30 hours).` }
    ],
    profilesTitle: 'Academic profile and research',
    profilesIntro: 'Summary of academic profile in fundamental sciences and scientific research:',
    linkedinLabel: 'View the LinkedIn profile',
    researchGateLabel: 'View the ResearchGate profile'
  }
};
