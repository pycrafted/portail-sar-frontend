import { Building2, Droplet, FlaskConical, Database, MapPin, Zap } from "lucide-react"

export interface Project {
  id: string
  slug: string
  name: string
  shortDescription: string
  objective: string
  partners: string
  status: string
  statusType: "completed" | "in-progress" | "planned"
  budget?: string
  icon: typeof Building2
  heroImage: string
  images: string[]
  description: string
  context?: string
  objectives: string[]
  keyFeatures: Array<{
    title: string
    description: string
  }>
}

export const projects: Project[] = [
  {
    id: "sar-2-0",
    slug: "sar-2-0",
    name: "SAR 2",
    shortDescription: "Création d'une deuxième usine de raffinage pour l'autosuffisance énergétique et l'exportation régionale",
    objective: "5,5 Mt/an + pétrochimie",
    partners: "SEDIN Engineering (CNCEC), APIX, FONSIS, Partenaires Turquie et Corée du Sud",
    status: "Études en cours",
    budget: "2-5 Md USD",
    icon: Building2,
    statusType: "in-progress",
    heroImage: "/rafinage.jpeg",
    images: [
      "/sar1.png",
      "/sar22222.png",
      "/sar2.0new1.png",
      "/sar1753964827688.jpg",
      "/sangomar.png",
      "/1.jpeg",
      "/sargust.jpg",
      "/sar1755878210499.jpg",
      "/sar1755852812435.jpg"
    ],
    description: "SAR 2 est l'initiative la plus ambitieuse du Sénégal pour transformer son économie et garantir sa souveraineté énergétique face à l'exploitation de ses ressources pétrolières. Ce projet stratégique majeur s'appuie sur les succès du projet ACATBS, qui a modernisé la raffinerie de Mbao et démontré la faisabilité du traitement du brut de Sangomar. SAR 2 vise à transformer le pays en un pôle d'autosuffisance énergétique et d'exportation régionale, en raffinant l'intégralité des 100 000 barils de pétrole brut produits quotidiennement sur le champ de Sangomar. Le projet ambitionne de porter la capacité totale de raffinage à 5,5 millions de tonnes par an (1,5 Mt de la raffinerie modernisée + 4 Mt du nouveau site), tout en diversifiant les activités vers la pétrochimie.",
    context: "Le projet SAR 2 est la réponse stratégique du Sénégal à son entrée dans l'ère de la production pétrolière locale. Cette ambition s'appuie sur les succès du projet ACATBS (Augmentation de Capacités et Adaptation au Traitement du Brut Sangomar), réalisé par Technip Energies et livré en juin 2022. ACATBS a modernisé la raffinerie de Mbao, augmentant sa capacité de 1,2 à 1,5 million de tonnes par an et l'adaptant au brut léger de Sangomar, avec un premier raffinage réussi de 647 426 barils en février 2025. Cependant, cette capacité reste insuffisante : le Sénégal exporte encore une grande partie de son brut (notamment vers l'Europe) pour l'importer ensuite sous forme de produits finis plus chers, les importations de produits pétroliers représentant 22,2% des importations totales du pays. La demande nationale s'élève à environ 3 millions de tonnes par an, alors que la raffinerie actuelle n'en couvre que la moitié. SAR 2 s'inscrit dans la vision plus large du Plan Sénégal Emergent (PSE) et de la Vision Sénégal 2050, utilisant l'industrie pétrolière comme un moteur d'industrialisation et de création d'emplois, tout en réduisant drastiquement la dépendance aux importations coûteuses.",
    objectives: [
      "Atteindre l'autosuffisance énergétique en couvrant 100% de la demande intérieure en produits pétroliers (essence, gasoil, kérosène, fioul, gaz butane)",
      "Porter la capacité totale de raffinage à 5,5 millions de tonnes par an (1,5 Mt de la raffinerie modernisée + 4 Mt du nouveau site), couvrant la demande nationale et permettant l'exportation",
      "Raffiner l'intégralité des 100 000 barils de pétrole brut produits quotidiennement sur le champ de Sangomar",
      "Positionner le Sénégal comme un hub régional d'exportation vers les pays d'Afrique de l'Ouest (Mali, etc.)",
      "Diversifier les activités vers la pétrochimie (urée pour engrais agricoles, polypropylène pour plastiques)",
      "Créer environ 1500 emplois directs et plus de 3000 emplois indirects",
      "Réduire la dépendance aux importations et offrir des produits pétroliers à des coûts plus abordables",
      "Produire des carburants conformes aux standards internationaux AFRI 6 (équivalent aux normes Euro 5/6)"
    ],
    keyFeatures: [
      {
        title: "Construction d'un deuxième site de raffinage",
        description: "Le projet prévoit la construction d'un deuxième site de raffinage flambant neuf, en plus de l'extension et de la modernisation des installations existantes à Mbao. Cette nouvelle unité ajoutera 4 millions de tonnes de capacité annuelle de traitement, portant le total à 5,5 millions de tonnes par an (1,5 Mt de la raffinerie modernisée + 4 Mt du nouveau site). Cette capacité permettra de traiter l'intégralité des 100 000 barils quotidiens de Sangomar, couvrant la demande nationale de 3 millions de tonnes et permettant l'exportation régionale."
      },
      {
        title: "Technologies avancées d'hydrocraquage et désulfuration",
        description: "Intégration de technologies modernes, notamment l'hydrocraquage et la désulfuration, pour optimiser le raffinage du brut sénégalais et en tirer le maximum de produits à haute valeur ajoutée. Le brut de Sangomar étant un brut léger avec une teneur en soufre élevée, les nouvelles installations intègrent des unités de désulfuration avancées, complétant celles installées lors d'ACATBS. Ces technologies permettront de produire des carburants conformes à la norme AFRI 6 (équivalent Euro 5/6), réduisant drastiquement les émissions de soufre pour la santé publique."
      },
      {
        title: "Complexe pétrochimique intégré",
        description: "Développement d'une composante pétrochimique stratégique pour valoriser les sous-produits du raffinage, incluant la production d'urée pour les engrais agricoles et de polypropylène en granulés pour l'industrie plastique, stimulant ainsi les industries en aval."
      },
      {
        title: "Infrastructure logistique et sea-lines",
        description: "Construction de nouveaux sea-lines (conduites sous-marines) pour faciliter le déchargement du brut et le chargement des produits raffinés. Extension des capacités de stockage et amélioration des infrastructures portuaires pour supporter l'augmentation de production et les exportations régionales."
      },
      {
        title: "Modèle de financement innovant",
        description: "Structuration du projet en partenariat public-privé (PPP), avec un modèle de financement potentiellement sans garantie souveraine de l'État, s'appuyant sur la rentabilité intrinsèque du projet. Collaboration étroite avec l'APIX et le FONSIS pour faciliter les investissements et accélérer les procédures administratives."
      },
      {
        title: "Partenariats internationaux stratégiques",
        description: "Partenariats techniques et financiers avec des acteurs internationaux majeurs : protocoles d'accord signés avec Sedin Engineering (filiale de China National Chemical Engineering Company - CNCEC), intérêt manifesté par la Turquie et la Corée du Sud, avec possibilité de financement intégral du projet par ces partenaires."
      },
      {
        title: "Fondation sur les acquis d'ACATBS",
        description: "SAR 2 s'appuie sur les réalisations techniques du projet ACATBS, qui a démontré la faisabilité du traitement du brut de Sangomar. ACATBS a adapté la raffinerie de Mbao au brut léger sénégalais (contrairement au brut lourd nigérian qu'elle traitait auparavant) et a installé les unités de désulfuration nécessaires pour la norme AFRI 6. Cette première phase, réalisée par Technip Energies avec 80% de contenu local et 1,2 million d'heures sans accident, prouve la capacité technique et opérationnelle de la SAR à gérer le brut national."
      },
      {
        title: "Normes environnementales strictes",
        description: "Production de carburants conformes aux standards internationaux AFRI 6, réduisant considérablement la teneur en soufre et la pollution. Engagement envers l'adoption de pratiques respectueuses de l'environnement et de systèmes de réduction des émissions, avec adhésion aux normes internationales en matière d'impact environnemental."
      }
    ]
  },
  {
    id: "acatbs",
    slug: "acatbs",
    name: "ACATBS",
    shortDescription: "Modernisation de la raffinerie : adaptation au brut Sangomar et augmentation de capacité de 1,2 à 1,5 Mt/an",
    objective: "Adaptation brut Sangomar + capacité 1,5 Mt/an",
    partners: "Technip Energies (EPCM), SENELEC, PETROSEN",
    status: "Terminé juin 2022",
    budget: "~100 M€ (80M CAPEX + 10M shutdown + 10M stockage)",
    icon: Droplet,
    statusType: "completed",
    heroImage: "/sangomar.png",
    images: [
      "/sangomar.png",
      "/rafinage.jpeg",
      "/bateau.jpg",
      "/SCHEMA-DE-RAFFINAGE-DE-LA-SAR.jpg"
    ],
    description: "Le projet ACATBS (Augmentation des Capacités et Adaptation des Unités pour le Traitement du Brut Sangomar) est un projet crucial de modernisation de la Société Africaine de Raffinage (SAR), première entreprise du Sénégal en termes de chiffre d'affaires. Réalisé par Technip Energies et livré en juin 2022, ce projet a permis d'adapter la raffinerie existante de Mbao au pétrole brut national du champ de Sangomar tout en augmentant sa capacité de raffinage de 1,2 à 1,5 million de tonnes par an (soit 30% d'augmentation). La première cargaison de brut de Sangomar a été livrée et raffinée avec succès début février 2025 (647 426 barils), démontrant l'efficacité des adaptations techniques.",
    context: "Avant Sangomar, la SAR, raffinerie la plus ancienne d'Afrique de l'Ouest (opérationnelle depuis 1963), traitait uniquement du pétrole brut importé du Nigeria (Erha, Bonny Light). Avec la découverte et l'exploitation du champ de Sangomar, qui produit jusqu'à 100 000 barils par jour depuis juin 2024, la SAR devait adapter ses installations pour traiter ce brut local aux caractéristiques différentes (densité, teneur en soufre élevée). Le projet ACATBS, lancé en 2019, s'inscrit dans la stratégie de souveraineté énergétique du Sénégal, visant à réduire la dépendance aux importations (qui représentaient 22,2% des importations totales en 2024), capturer davantage de valeur ajoutée localement, et servir de base au projet SAR 2. Le projet couvre désormais environ 55% des besoins nationaux en produits pétroliers.",
    objectives: [
      "Augmenter la capacité de raffinage de 1,2 à 1,5 million de tonnes par an (30% d'augmentation)",
      "Adapter les installations pour traiter le brut de Sangomar (mélange 75% local + 25% importé)",
      "Traiter 24 000 barils par jour du brut Sangomar, mélangé à du brut importé",
      "Produire des carburants de qualité optimale (essence, gasoil, kérosène, fioul Bts)",
      "Renforcer la sécurité et la fiabilité des installations avec des normes QHSE strictes",
      "Préparer l'infrastructure pour servir de base au projet SAR 2"
    ],
    keyFeatures: [
      {
        title: "Nouvelle colonne de pré-flash et extension de distillation",
        description: "Installation d'une nouvelle colonne de pré-flash en amont du four de distillation atmosphérique, avec un four dédié pour la rebouille. Cette unité sépare le naphta léger pour stabilisation, soulageant la colonne atmosphérique existante et optimisant l'efficacité globale. Le train d'échangeurs de chaleur a été modifié pour préchauffer le brut à 180 tonnes par heure aux températures requises."
      },
      {
        title: "Amélioration de l'unité de reformage catalytique",
        description: "Extension de l'unité de reformage catalytique pour augmenter la production de reformat de 12 à 18 tonnes par heure. Les améliorations incluent l'ajout d'un réacteur de désulfuration, un compresseur électrique et de nouveaux échangeurs de chaleur, tout en démantelant les composants obsolètes. Cette modernisation améliore la production d'essence à indice d'octane élevé."
      },
      {
        title: "Extension des capacités de stockage (+62 200 m³)",
        description: "Construction de nouveaux réservoirs pour supporter l'augmentation de production : un réservoir de brut de 50 000 m³ en zone A, un réservoir de gasoil de 4 500 m³ en zone C, un réservoir de fioul de 4 700 m³ en zone C, et un réservoir d'essence de 3 000 m³ en zone C. Ces extensions améliorent la gestion des flux et la flexibilité opérationnelle."
      },
      {
        title: "Modernisation de l'infrastructure électrique",
        description: "Mise à niveau de l'infrastructure électrique avec une ligne sécurisée et dupliquée de 30 kV depuis SENELEC (Société Nationale d'Électricité du Sénégal), incluant de nouveaux postes d'abonnement et de distribution à la raffinerie. Cette amélioration garantit la fiabilité de l'alimentation électrique pour les nouvelles unités."
      },
      {
        title: "Contenu local et formation (80% contrats, 78% main-d'œuvre)",
        description: "Le projet a privilégié le contenu local avec 80% des contrats attribués à des entreprises sénégalaises spécialisées en génie civil, travaux structuraux, tuyauterie et assemblage mécanique. La main-d'œuvre était composée à 78% de travailleurs locaux, avec un pic de plus de 500 travailleurs. Des programmes de formation aux standards internationaux du pétrole et du gaz ont été mis en place, en collaboration avec l'Institut National du Pétrole et du Gaz (INPG) pour des bourses et stages."
      },
      {
        title: "Performance sécurité exemplaire (1,2 million d'heures sans accident)",
        description: "Le projet a atteint un record remarquable de 1,2 million d'heures travaillées sans un seul accident, reflétant des protocoles QHSE (Qualité, Santé, Sécurité, Environnement) robustes. Cette performance exemplaire démontre l'engagement envers la sécurité industrielle et le bien-être des travailleurs."
      },
      {
        title: "Intégration avec arrêt technique réglementaire",
        description: "Le projet a été intégré avec l'arrêt technique métallurgique obligatoire quinquennal pour la conformité réglementaire, minimisant les perturbations opérationnelles en combinant les travaux d'extension avec les requalifications. Les travaux pré-extension ont été complétés avant l'arrêt pour optimiser la durée de l'arrêt au premier trimestre 2022."
      },
      {
        title: "Adaptation au brut Sangomar (mélange 75/25)",
        description: "Les installations ont été adaptées pour traiter le brut de Sangomar, caractérisé par une teneur en soufre élevée, en le mélangeant avec du brut importé (75% Sangomar + 25% importé) pour gérer les problèmes de soufre. Cette approche garantit un raffinage efficace et une qualité optimale des produits finis tout en respectant les normes environnementales."
      }
    ]
  },
  {
    id: "hds-gasoil",
    slug: "hds-gasoil",
    name: "HDS gasoil",
    shortDescription: "Unité d'hydrodésulfuration pour traiter les bruts soufrés à moindre coût",
    objective: "Traiter bruts soufrés bon marché",
    partners: "–",
    status: "Planifié",
    icon: FlaskConical,
    statusType: "planned",
    heroImage: "/rafinage.jpeg",
    images: [
      "/rafinage.jpeg",
      "/laboratoire.jpg",
      "/labo.jpg",
      "/oil-refinery-production-facility-at-sunset.jpg"
    ],
    description: "Le projet HDS (Hydrodésulfuration) gasoil vise à développer une capacité de traitement des bruts soufrés, permettant à la SAR d'utiliser des bruts moins chers tout en respectant les normes environnementales strictes sur la teneur en soufre des produits finis.",
    context: "Les réglementations environnementales de plus en plus strictes exigent une réduction significative de la teneur en soufre dans les produits pétroliers. Le projet HDS permettra de traiter des bruts soufrés moins chers tout en produisant des produits conformes aux normes.",
    objectives: [
      "Traiter les bruts soufrés à moindre coût",
      "Produire du gasoil conforme aux normes environnementales",
      "Réduire la teneur en soufre des produits finis",
      "Améliorer la compétitivité de la SAR",
      "Diversifier les sources d'approvisionnement en brut"
    ],
    keyFeatures: [
      {
        title: "Unité d'hydrodésulfuration",
        description: "Installation d'une unité HDS moderne capable de traiter efficacement les bruts soufrés et de produire du gasoil à faible teneur en soufre."
      },
      {
        title: "Système de récupération",
        description: "Mise en place d'un système de récupération et de valorisation du soufre extrait lors du processus."
      },
      {
        title: "Contrôle qualité avancé",
        description: "Installation d'équipements de contrôle qualité en ligne pour garantir la conformité des produits."
      },
      {
        title: "Optimisation énergétique",
        description: "Intégration de systèmes d'optimisation énergétique pour minimiser la consommation d'énergie du processus."
      }
    ]
  },
  {
    id: "nouveau-bac-50000",
    slug: "nouveau-bac-50000",
    name: "Nouveau bac 50 000 m³",
    shortDescription: "Extension des capacités de stockage avec un nouveau réservoir de 50 000 m³",
    objective: "Stockage brut",
    partners: "–",
    status: "En projet",
    icon: Database,
    statusType: "in-progress",
    heroImage: "/bateau.jpg",
    images: [
      "/bateau.jpg",
      "/rafinage.jpeg",
      "/oil-refinery-production-facility-at-sunset.jpg",
      "/business-partnership-handshake-oil-industry.jpg"
    ],
    description: "Le projet de nouveau bac de 50 000 m³ vise à augmenter significativement les capacités de stockage de brut de la SAR, permettant une meilleure gestion des approvisionnements et une plus grande flexibilité opérationnelle.",
    context: "Avec l'augmentation de la capacité de raffinage et la diversification des sources d'approvisionnement, la SAR doit disposer de capacités de stockage suffisantes pour garantir la continuité des opérations et optimiser la gestion des stocks.",
    objectives: [
      "Augmenter la capacité de stockage de brut de 50 000 m³",
      "Améliorer la flexibilité opérationnelle",
      "Garantir la sécurité d'approvisionnement",
      "Optimiser la gestion des stocks",
      "Réduire les risques de rupture de stock"
    ],
    keyFeatures: [
      {
        title: "Réservoir moderne",
        description: "Construction d'un réservoir de 50 000 m³ avec les dernières technologies de sécurité et de protection de l'environnement."
      },
      {
        title: "Systèmes de sécurité",
        description: "Installation de systèmes de détection, de protection incendie et de prévention des fuites de dernière génération."
      },
      {
        title: "Instrumentation avancée",
        description: "Équipement avec des systèmes de mesure et de contrôle en temps réel pour une gestion optimale des stocks."
      },
      {
        title: "Protection environnementale",
        description: "Mise en place de systèmes de protection de l'environnement (double paroi, systèmes de récupération, etc.)."
      }
    ]
  },
  {
    id: "sangomar",
    slug: "sangomar",
    name: "Projet Sangomar",
    shortDescription: "Gisement pétrolier offshore avec 630 millions de barils de réserves récupérables et production de 100 000 barils/jour",
    objective: "Production pétrolière et gazière pour l'autosuffisance énergétique",
    partners: "Woodside Energy (82%), PETROSEN HOLDING.SA (18%)",
    status: "En production",
    budget: "Phase 1 : ~231 MMbbl",
    icon: MapPin,
    statusType: "completed",
    heroImage: "/sangomar.png",
    images: [
      "/xpetrolier-768x622-1-e1709735547801.png.pagespeed.ic._LyEfzwBwm.png",
      "/yyyyyyFPSO-LSS_Sangomar_Ok-902x1024.jpg.pagespeed.ic.4XEsUe7zHr.jpg",
      "/yayayaya.png",
      "/xRig_de_Sangomar_.jpg.pagespeed.ic.OfE-4QDWhy.png"
    ],
    description: "Le gisement de Sangomar (anciennement SNE) est le premier champ pétrolier en production du Sénégal, découvert en 2014 avec le forage du puits SNE-1. Situé en offshore profond, il représente une ressource stratégique majeure avec 630 millions de barils de pétrole récupérables et 4 TCF (113 milliards de Nm³) de réserves de gaz naturel associé et non associé. La Phase 1 du développement, dont la Décision Finale d'Investissement (FID) a été prise le 09 janvier 2020, produit 100 000 barils par jour via le FPSO Leopold Sedar Senghor depuis 2024, visant la récupération de 231 millions de barils. Le projet alimente directement la raffinerie SAR et contribue à l'autosuffisance énergétique nationale.",
    context: "Le gisement de Sangomar marque l'entrée du Sénégal dans le cercle des pays producteurs de pétrole. Découvert en 2014 avec le forage du puits SNE-1, le champ a été évalué entre fin 2015 et 2018 par l'association CAIRN Energy, CONOCOPHILIPS, FAR Limited et PETROSEN, avec le forage de 8 puits d'évaluation. En juin 2021, les autorités sénégalaises ont approuvé la vente des 15% de parts de FAR à Woodside Energy, qui est devenue l'opérateur majoritaire avec 82% du projet, aux côtés de PETROSEN HOLDING.SA (18%). La Phase 1 comprend 23 puits (production, injection d'eau et de gaz) et utilise le FPSO Leopold Sedar Senghor. Deux ans après le démarrage de la production pétrolière, la production de gaz naturel sera dédiée à la production d'électricité (stratégie Gas-to-Power), avec extraction de GPL pour le marché local. Cette ressource est au cœur de la stratégie énergétique sénégalaise, alimentant directement les projets ACATBS et SAR 2 pour transformer le pays en hub énergétique régional.",
    objectives: [
      "Produire 100 000 barils de pétrole par jour en Phase 1 via le FPSO Leopold Sedar Senghor",
      "Récupérer 231 millions de barils de pétrole (231 MMbbl) en Phase 1",
      "Démarrer la production de gaz naturel deux ans après le démarrage pétrolier pour l'électrification",
      "Extraire et commercialiser le GPL sur le marché local sénégalais",
      "Alimenter la raffinerie SAR en brut local pour réduire les importations",
      "Raccorder les autres gisements (FAN, SNE North) dans les phases ultérieures",
      "Contribuer à la stratégie Gas-to-Power pour l'autosuffisance énergétique du Sénégal"
    ],
    keyFeatures: [
      {
        title: "Réserves pétrolières majeures",
        description: "Le gisement contient 630 millions de barils de pétrole récupérables, dont 231 millions de barils visés en Phase 1. Cette ressource représente la base de la souveraineté énergétique sénégalaise et alimente directement les projets de raffinage SAR."
      },
      {
        title: "Ressources gazières et production future",
        description: "Le champ renferme 4 TCF (113 milliards de Nm³) de gaz naturel associé et non associé. Deux ans après le démarrage de la production pétrolière, la production de gaz naturel sera dédiée à la production d'électricité dans le cadre de la stratégie Gas-to-Power. Par ailleurs, du GPL (Gaz de Pétrole Liquéfié) sera extrait et vendu sur le marché local sénégalais, contribuant à l'approvisionnement énergétique national."
      },
      {
        title: "Développement en phases multiples avec FPSO Leopold Sedar Senghor",
        description: "La Phase 1, dont la Décision Finale d'Investissement (FID) a été prise le 09 janvier 2020, est opérationnelle depuis 2024. Elle comprend 23 puits (production, injection d'eau et de gaz) et utilise le FPSO Leopold Sedar Senghor pour la production, le stockage et le déchargement. Cette phase vise la récupération de 231 millions de barils de pétrole. Les phases ultérieures permettront le raccordement des autres gisements et la production de gaz pour la stratégie Gas-to-Power."
      },
      {
        title: "Intégration avec la raffinerie SAR",
        description: "Le brut de Sangomar est directement acheminé vers la raffinerie de Mbao, où il est traité grâce aux adaptations réalisées dans le cadre du projet ACATBS. Cette intégration réduit la dépendance aux importations et optimise la chaîne de valeur locale."
      },
      {
        title: "Blocs offshore structurés",
        description: "Le gisement s'étend sur les blocs Sangomar Offshore et Sangomar Deep Offshore, avec des profondeurs d'eau variant de 1000 à 2500 mètres. La carte des blocs montre également les découvertes FAN-1, FAN SOUTH-1, SNE-1 et SNE NORTH-1, indiquant le potentiel d'expansion du projet."
      },
      {
        title: "Partenariat stratégique Woodside-PETROSEN",
        description: "Le consortium est dirigé par Woodside Energy (82%), opérateur australien expérimenté en production offshore, et PETROSEN HOLDING.SA (18%), garantissant la participation nationale et l'alignement avec les objectifs énergétiques du Sénégal."
      }
    ]
  },
  {
    id: "gta",
    slug: "gta",
    name: "Projet Grand Tortue Ahmeyin (GTA)",
    shortDescription: "Gisement gazier transfrontalier avec 20 TCF de réserves et production de 2,5 Mt/an de GNL en Phase 1",
    objective: "Production de GNL et gaz naturel pour l'électrification et l'exportation",
    partners: "BP (53,3%), Kosmos Energy (26,7%), PETROSEN (20%)",
    status: "En production",
    budget: "Phase 1 : 2,5 Mt/an GNL",
    icon: Zap,
    statusType: "completed",
    heroImage: "/sangomar.png",
    images: [
      "/sangomar.png",
      "/bateau.jpg",
      "/rafinage.jpeg",
      "/oil-refinery-production-facility-at-sunset.jpg"
    ],
    description: "Le projet Grand Tortue Ahmeyin (GTA) est un gisement gazier transfrontalier majeur situé à la frontière sénégalo-mauritanienne, découvert en 2015. Le champ renferme environ 20 TCF (530 milliards de Nm³) de réserves de gaz naturel. La Phase 1, opérationnelle depuis 2024, produit 2,5 millions de tonnes par an de gaz naturel liquéfié (GNL) et 35 millions de pieds cubes par jour de gaz pour la consommation nationale (production d'électricité). Le projet vise à terme un plateau de production de 10 millions de tonnes de GNL par an, positionnant le Sénégal et la Mauritanie comme acteurs majeurs du marché gazier régional.",
    context: "Le gisement GTA a été découvert en 2015 avec le forage des puits Tortue-1 (Ahmeyin-1) en Mauritanie et Guembeul-1 au Sénégal. L'exploitation de ce champ transfrontalier a nécessité un Accord de Coopération International (ACI) signé le 9 février 2018 entre les deux pays, permettant l'unitisation et l'exploitation conjointe des réservoirs. Cet accord a été complété par un Accord d'Unitisation (UUOA) signé en février 2019. La Décision Finale d'Investissement (FID) de la Phase 1 a été prise fin décembre 2018, avec BP comme opérateur principal. Le projet s'inscrit dans la stratégie Gas-to-Power du Sénégal, contribuant à l'électrification nationale tout en développant une capacité d'exportation de GNL.",
    objectives: [
      "Produire 2,5 millions de tonnes de GNL par an en Phase 1",
      "Fournir 35 millions de pieds cubes par jour de gaz naturel pour la consommation nationale",
      "Atteindre un plateau de production de 10 millions de tonnes de GNL par an à terme",
      "Contribuer à la stratégie Gas-to-Power pour l'électrification du Sénégal",
      "Développer les capacités d'exportation de GNL vers les marchés internationaux",
      "Valoriser les 20 TCF de réserves de gaz naturel du champ transfrontalier"
    ],
    keyFeatures: [
      {
        title: "Réserves gazières majeures",
        description: "Le gisement GTA contient environ 20 TCF (530 milliards de Nm³) de réserves de gaz naturel, représentant l'une des plus importantes ressources gazières d'Afrique de l'Ouest. Cette ressource stratégique alimente à la fois la consommation nationale et les exportations de GNL."
      },
      {
        title: "Infrastructure Phase 1 : Hub GNL et FPSO",
        description: "La Phase 1 comprend un hub terminal de gaz naturel liquéfié situé à 10 km des côtes sénégalaises et une plateforme de production, stockage et déchargement (FPSO) positionnée en haute mer à 35 km des côtes. Cette infrastructure permet la production, la liquéfaction et l'exportation de GNL."
      },
      {
        title: "Coopération transfrontalière sénégalo-mauritanienne",
        description: "Le projet est géré dans le cadre d'un Accord de Coopération International (ACI) et d'un Accord d'Unitisation (UUOA) entre le Sénégal et la Mauritanie, permettant l'exploitation conjointe et équitable des réservoirs transfrontaliers. Cette coopération exemplaire sert de modèle pour d'autres projets régionaux."
      },
      {
        title: "Contribution à l'électrification nationale",
        description: "Le projet fournit 35 millions de pieds cubes par jour de gaz naturel pour la consommation nationale, alimentant la stratégie Gas-to-Power du Sénégal. Cette production contribue directement à l'électrification du pays et réduit la dépendance aux importations d'énergie."
      },
      {
        title: "Partenariat stratégique BP-Kosmos-PETROSEN",
        description: "Le consortium est dirigé par BP (53,3%), opérateur britannique expérimenté en production gazière offshore, Kosmos Energy (26,7%) et PETROSEN (20%), garantissant la participation nationale sénégalaise et l'alignement avec les objectifs énergétiques du pays."
      },
      {
        title: "Développement en phases multiples",
        description: "Le projet GTA sera développé en plusieurs phases pour atteindre progressivement le plateau de production cible de 10 millions de tonnes de GNL par an. La Phase 1, opérationnelle depuis 2024, constitue la base pour les expansions futures."
      },
      {
        title: "Technologie de liquéfaction du gaz naturel",
        description: "Le GNL est produit par refroidissement du gaz naturel à environ -160°C à pression atmosphérique, réduisant son volume d'un facteur de près de 600 tout en conservant son pouvoir calorifique. Cette technologie cryogénique facilite le transport maritime du gaz vers les marchés internationaux."
      },
      {
        title: "Localisation stratégique",
        description: "Le champ GTA est situé en mer à 120 km de Saint-Louis du Sénégal, dans une zone transfrontalière entre le Sénégal et la Mauritanie. Cette localisation optimise l'accès aux infrastructures côtières tout en exploitant les ressources partagées de manière équitable."
      }
    ]
  }
]

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find(project => project.slug === slug)
}

export function getAllProjects(): Project[] {
  return projects
}

