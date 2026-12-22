export const services = [
  {
    title: "Landing-page",
    description:
      "Une page organisée comme un mini-site pour présenter votre activité et capter vos visiteurs",
    upfrontFee: "200",
    monthlyPrice: "19",
    duration: "24",
    items: [
      "Page organisée en plusieurs sections",
      "Menu avec navigation par section",
      "Page contact avec formulaire dédié",
      "Design personnalisé",
      "Optimisation SEO",
      "Optimisation mobile",
    ],
  },
  {
    title: "Site vitrine",
    description:
      "Un site professionnel pour présenter clairement votre entreprise, vos services ou vos activités",
    upfrontFee: "600",
    monthlyPrice: "49",
    duration: "24",
    items: [
      "Présentation de l'entreprise",
      "5 à 8 pages statiques",
      "Liste des services",
      "Galerie de réalisations ou produits",
      "Formulaire de contact",
      "Intégration des réseaux sociaux",
      "Optimisation SEO",
      "Optimisation mobile",
      "Design personnalisé",
    ],
  },
  {
    title: "Site web dynamique",
    description:
      "Un site web évolutif avec espace d'administration et fonctionnalités personnalisées",
    upfrontFee: "800",
    monthlyPrice: "79",
    duration: "24",
    items: [
      "Contenu et fonctionnalités dynamiques",
      "Base de données dédiée",
      "Gestion des contenus depuis votre espace",
      "Interface administrateur",
      "Formulaire de contact",
      "Suivi des statistiques",
      "Intégration des réseaux sociaux",
      "Optimisation SEO",
      "Optimisation mobile",
      "Design personnalisé",
    ],
  },
];

export const plans = [
  {
    title: "Essentiel",
    price: "29",
    highlight: false,
  },
  {
    title: "Confort",
    price: "59",
    highlight: true,
  },
  {
    title: "Sérénité",
    price: "99",
    highlight: false,
  },
];

export const pricingRows = [
  {
    label: "Délai de prise en charge",
    values: ["Réponse sous 72h", "Réponse sous 48h", "Prioritaire sous 12h"],
  },
  {
    label: "Modifications incluses",
    values: ["20 min/mois", "45 min/mois", "1h30/mois"],
  },
  {
    label: "Mises à jour serveur & code",
    values: [true, true, true],
  },
  {
    label: "Sauvegarde base de données",
    values: [true, true, true],
  },
  {
    label: "Hébergement + nom de domaine",
    values: ["Inclus", "Inclus", "Inclus"],
  },
  {
    label: "Supervision",
    values: [false, "Heures ouvrées", "Continue 24/7 + alertes"],
  },
  {
    label: "Support",
    values: ["Ticket GLPI", "Ticket prioritaire", "Ticket + contact direct"],
  },
];

export const supportPlans = [
  {
    title: "Essentiel",
    price: "29",
    highlight: false,
    full: false,
    intro:
      "Pour un site qui tourne sans incident majeur : l’essentiel est couvert, avec une réponse garantie sous <strong>72h</strong>.",
    items: [
      "Réponse sous 72h en cas de demande",
      "20 min/mois de modifications incluses",
      "Hébergement et nom de domaine inclus",
    ],
  },
  {
    title: "Confort",
    price: "59",
    highlight: true,
    full: false,
    intro:
      "Le bon équilibre pour un site actif : réponse accélérée sous <strong>48h</strong> et supervision en heures ouvrées.",
    items: [
      "Réponse sous 48h en cas de demande",
      "45 min/mois de modifications incluses",
      "Supervision du serveur en heures ouvrées",
    ],
  },
  {
    title: "Sérénité",
    price: "99",
    highlight: true,
    full: true,
    intro:
      "Pour ne plus jamais surveiller vous-même : prise en charge <strong>prioritaire sous 12h</strong>, supervision continue et un contact direct dédié.",
    items: [
      "Prise en charge prioritaire sous 12h",
      "1h30/mois de modifications incluses",
      "Supervision continue 24/7 avec alertes",
      "Support par ticket + contact direct dédié",
    ],
    info: {
      title: "Idéal pour les sites dynamiques",
      paragraphs: [
        "Cette formule est particulièrement adaptée aux sites web dynamiques et aux outils accessibles depuis un navigateur : espace administrateur, données personnalisées, formulaires avancés ou fonctionnalités métier.",
        "Lorsque votre activité dépend directement de votre site, vous bénéficiez d’un suivi renforcé et d’une prise en charge prioritaire en cas de problème.",
      ],
    },
  },
];
