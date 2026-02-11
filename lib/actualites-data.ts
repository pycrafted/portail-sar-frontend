export interface SocialAction {
  id: string
  title: string
  titleEn: string
  description: string
  descriptionEn: string
  date: string
  category: 'education' | 'sante' | 'environnement' | 'communautaire'
  image?: string
  video?: string
  location?: string
  linkedInUrl?: string
}

export const ACTUALITES_LIST: SocialAction[] = [
  {
    id: 'afreec2026',
    title: 'La SAR à l\'AFREEC 2026 - Africa Energy Exhibition & Conference',
    titleEn: 'SAR at AFREEC 2026 - Africa Energy Exhibition & Conference',
    description: `La Société Africaine de Raffinage (SAR) à l'AFRICA ENERGY EXHIBITION & CONFERENCE (AFREEC) 2026, du 29 au 31 janvier à Dubaï, un cadre d'échanges dans le secteur de l'énergie.

À cette occasion, le Directeur Général interviendra pour présenter la vision industrielle de la SAR, les opportunités de collaboration, ainsi que les leviers de croissance autour du raffinage et de la sécurité énergétique à travers le développement de projets à forte valeur ajoutée.

Cette participation matérialise la volonté de la SAR de renforcer les synergies avec des partenaires potentiels et d'explorer de nouvelles perspectives d'investissement au service d'un secteur énergétique africain souverain.

#SAR #AFREEC2026 #Partenariats #Investissement #Énergie #Raffinage #Business #Afrique`,
    descriptionEn: `The Société Africaine de Raffinage (SAR) at the AFRICA ENERGY EXHIBITION & CONFERENCE (AFREEC) 2026, from 29 to 31 January in Dubai, a forum for exchange in the energy sector.

On this occasion, the Managing Director will present the industrial vision of SAR, collaboration opportunities, as well as growth levers around refining and energy security through the development of high value-added projects.

This participation reflects SAR's commitment to strengthening synergies with potential partners and exploring new investment perspectives for a sovereign African energy sector.

#SAR #AFREEC2026 #Partnerships #Investment #Energy #Refining #Business #Africa`,
    date: '2026-01-29',
    category: 'communautaire',
    image: '/media/en1.jpg',
    location: 'Dubaï, EAU',
    linkedInUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7422182763686174720'
  },
  {
    id: 'fete-personnel-2026',
    title: 'Retour en images: Fête du Personnel en l\'honneur de nos retraités',
    titleEn: 'Back in images: Staff Party in honor of our retirees',
    description: `Retour en images: Fête du Personnel en l'honneur de nos retraités.

Merci à toute l'équipe de la SAR pour cette cérémonie de reconnaissance et de distinctions honorifiques du personnel, célébrée le jeudi 8 janvier 2026. Un moment de partage et de gratitude envers celles et ceux qui ont contribué à l'histoire de l'entreprise.`,
    descriptionEn: `Back in images: Staff Party in honor of our retirees.

Thanks to the entire SAR team for this personnel recognition and honorary distinctions ceremony, held on Thursday, January 8, 2026. A moment of sharing and gratitude towards those who have contributed to the company's history.`,
    date: '2026-01-08',
    category: 'communautaire',
    image: '/media/cer1.png',
    location: 'SAR, Mbao, Sénégal',
    linkedInUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7417559615602647040'
  },
  {
    id: 'inondations',
    title: 'Solidarité face aux inondations',
    titleEn: 'Solidarity in the face of flooding',
    description: `Animée par sa responsabilité sociale et sa proximité avec les communautés, la Société Africaine de Raffinage (SAR) a marqué sa solidarité face aux récentes inondations.

Le Directeur général, M. Abib Diop, s'est rendu auprès des maires de Diamaguène Sicap Mbao M. Cheikh Aliou Beye, de Tivaouane Diacksao M. Moussa Fall et de Thiaroye sur Mer Me El Modou Ndiaye pour exprimer tout le soutien de la SAR aux populations durement éprouvées.

Solidaire avec les habitants des communes impactées, la SAR réaffirme son engagement à rester aux côtés des collectivités locales dans les moments de difficulté, fidèle à sa vision d'une entreprise citoyenne.`,
    descriptionEn: `Driven by its social responsibility and closeness to communities, the African Refining Company (SAR) has shown its solidarity in the face of recent flooding.

The Managing Director, Mr. Abib Diop, visited the mayors of Diamaguène Sicap Mbao (Mr. Cheikh Aliou Beye), Tivaouane Diacksao (Mr. Moussa Fall) and Thiaroye sur Mer (Me El Modou Ndiaye) to express SAR's full support for the hard-hit populations.

In solidarity with the inhabitants of the affected communes, SAR reaffirms its commitment to stand alongside local authorities in times of difficulty, true to its vision of a citizen company.`,
    date: '2025-01-15',
    category: 'communautaire',
    image: '/media/help1.jpg',
    location: 'Diamaguène Sicap Mbao, Tivaouane Diacksao, Thiaroye sur Mer, Sénégal',
    linkedInUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7365739150181863424'
  },
  {
    id: '1',
    title: 'Réhabilitation de trois écoles primaires',
    titleEn: 'Rehabilitation of three primary schools',
    description: `Dans le cadre de notre politique RSE et fidèle à nos valeurs de solidarité, de responsabilité et de contribution au développement national, la Société Africaine de Raffinage a engagé un programme de soutien à l'éducation.

Nous avons ainsi lancé la réhabilitation de trois écoles primaires, avec pour objectif d'offrir aux élèves et aux enseignants des environnements d'apprentissage plus sûrs, plus adaptés et plus propices à l'excellence.

Ces travaux ont permis :

• La rénovation de salles de classe à l'école baraque de Golf Nord (commune de Golf Sud)

• L'amélioration des infrastructures sanitaires aux écoles Mbaye Diouf et Moustapha Khaly Ndiaye (Commune de Tivaouane Diacksao)

• La mise à niveau des espaces communs.

À travers cette initiative, la SAR réaffirme son rôle d'entreprise citoyenne et sa volonté de contribuer concrètement à la création de meilleures conditions pour l'épanouissement des élèves.`,
    descriptionEn: `As part of our CSR policy and faithful to our values of solidarity, responsibility and contribution to national development, the African Refining Company has launched an education support program.

We have thus launched the rehabilitation of three primary schools, with the aim of offering students and teachers safer, more suitable and more conducive learning environments for excellence.

These works have enabled:

• The renovation of classrooms at the Golf Nord barrack school (Golf Sud commune)

• The improvement of sanitary infrastructure at Mbaye Diouf and Moustapha Khaly Ndiaye schools (Tivaouane Diacksao commune)

• The upgrading of common spaces.

Through this initiative, SAR reaffirms its role as a citizen company and its willingness to contribute concretely to creating better conditions for student development.`,
    date: '2024-01-15',
    category: 'education',
    image: '/media/as1.jpg',
    location: 'Golf Sud et Tivaouane Diacksao, Sénégal',
    linkedInUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7399094091793211392'
  },
  {
    id: '2',
    title: 'Journées Médicales Gratuites - Octobre Rose',
    titleEn: 'Free Medical Days - Pink October',
    description: `L'Amicale des femmes de la SAR (AFSAR) organise la 3ème édition des Journées Médicales Gratuites, du 27 au 31 octobre 2025 au Club House de la SAR. Une semaine de mobilisation, avec des services médicaux gratuits en partenariat avec le Cabinet Mbaye Ndoye & Associés et le District Sanitaire de Mbao.

Au programme :

• Mammographie

• Dépistage du col de l'utérus

• Vaccination des filles de 9 à 14 ans

• Dépistage VIH

• Dépistage des maladies non transmissibles (diabète, hypertension artérielle)

Tous ensemble, contre le Cancer du Sein.`,
    descriptionEn: `The SAR Women's Association (AFSAR) organizes the 3rd edition of Free Medical Days, from October 27 to 31, 2025 at the SAR Club House. A week of mobilization, with free medical services in partnership with Cabinet Mbaye Ndoye & Associés and the Mbao Health District.

Program:

• Mammography

• Cervical cancer screening

• Vaccination for girls aged 9 to 14

• HIV screening

• Screening for non-communicable diseases (diabetes, hypertension)

All together, against Breast Cancer.`,
    date: '2025-10-27',
    category: 'sante',
    image: '/media/as2.jpg',
    location: 'Club House de la SAR, Mbao, Sénégal',
    linkedInUrl: 'https://www.linkedin.com/posts/societe-africaine-de-raffinage_octobrerose-afsar-journaezesmaezdicales-activity-7387465222334328832-bt2Q/?utm_source=share&utm_medium=member_desktop&rcm=ACoAAF1ikIoBmFl_n37qmI2i4FjIlHc2mSByB_g'
  },
  {
    id: '3',
    title: 'Soutien aux infrastructures universitaires',
    titleEn: 'Support for university infrastructure',
    description: `Fidèle à sa politique de Responsabilité Sociétale d'Entreprise (RSE), la Société Africaine de Raffinage (SAR) s'engage pour l'éducation en réhabilitant la salle de conférence du département d'Histoire-Géographie de la FASTEF.

Lors de la réception, le Directeur Général, M. Mamadou Abib Diop, et les autorités universitaires ont salué cette modernisation qui permet la sauvegarde du patrimoine scientifique et l'amélioration des conditions de recherche.

À travers ce partenariat dynamique, la SAR confirme sa volonté de rapprocher le monde industriel du milieu académique pour favoriser l'essor du savoir au Sénégal.`,
    descriptionEn: `True to its Corporate Social Responsibility (CSR) policy, the Société Africaine de Raffinage (SAR) is committed to education by rehabilitating the conference room of the History-Geography department at FASTEF.

During the handover, the Managing Director, Mr. Mamadou Abib Diop, and university authorities welcomed this modernization, which helps preserve scientific heritage and improve research conditions.

Through this dynamic partnership, SAR confirms its willingness to bring the industrial world closer to the academic sphere to foster the growth of knowledge in Senegal.`,
    date: '2025-01-01',
    category: 'education',
    image: '/media/ucad.jpg',
    location: 'FASTEF, UCAD, Dakar, Sénégal',
    linkedInUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7301354919456894976'
  },
  {
    id: '4',
    title: 'Soutien au Festival Wake Up Banlieue',
    titleEn: 'Support for the Wake Up Banlieue Festival',
    description: `La SAR soutient la culture à travers le Festival Wake Up Banlieue.

Le Directeur général de la Société Africaine de Raffinage (SAR), M. Mamadou Abib Diop, a eu l'honneur d'assister à l'ouverture du festival « Wake Up Banlieue », un événement culturel très vibrant et révélateur de talents qui met en lumière l'expression artistique et culturelle des jeunes de la commune de Diamaguène Sicap Mbao, dans la banlieue dakaroise.

En tant que sponsor officiel, la SAR reste profondément engagée à soutenir les initiatives culturelles qui valorisent l'épanouissement et la créativité de la jeune génération.

La SAR s'investit aux côtés des acteurs culturels pour transformer les rêves en réalité et révéler l'énergie et les talents pour le rayonnement de la culture sénégalaise.`,
    descriptionEn: `SAR supports culture through the Wake Up Banlieue Festival.

The Managing Director of the Société Africaine de Raffinage (SAR), Mr. Mamadou Abib Diop, had the honour of attending the opening of the "Wake Up Banlieue" festival, a vibrant cultural event that showcases the artistic and cultural expression of young people from the commune of Diamaguène Sicap Mbao, in the Dakar suburbs.

As official sponsor, SAR remains deeply committed to supporting cultural initiatives that promote the fulfilment and creativity of the younger generation.

SAR is investing alongside cultural players to turn dreams into reality and reveal the energy and talent that contribute to the influence of Senegalese culture.`,
    date: '2025-01-01',
    category: 'communautaire',
    image: '/media/culture.jpg',
    location: 'Diamaguène Sicap Mbao, Dakar, Sénégal',
    linkedInUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7346485373658718210'
  },
  {
    id: '5',
    title: 'Visite à l\'hôpital psychiatrique de Thiaroye',
    titleEn: 'Visit to the Thiaroye Psychiatric Hospital',
    description: `Dans le cadre de sa stratégie RSE et en prélude au lancement de la Fondation SAR, M. Mamadou Abib Diop, Directeur général de la Société Africaine de Raffinage (SAR), a effectué une visite à l'hôpital psychiatrique de Thiaroye. Il s'est entretenu avec le Directeur général de l'établissement, M. Samba Gueye, et son équipe afin d'échanger sur les défis que rencontre la structure hospitalière et identifier ensemble les leviers d'un accompagnement durable.

Cette visite fait suite aux actions déjà entreprises par l'Amicale des Femmes de la SAR (AFSAR), qui s'est mobilisée à plusieurs reprises pour soutenir l'hôpital à travers des dons et initiatives solidaires.

Cette démarche s'inscrit dans la volonté de la SAR de renforcer son engagement sociétal en soutenant des structures de santé essentielles, au service des populations.`,
    descriptionEn: `As part of its CSR strategy and in the run-up to the launch of the SAR Foundation, Mr. Mamadou Abib Diop, Managing Director of the Société Africaine de Raffinage (SAR), paid a visit to the Thiaroye Psychiatric Hospital. He met with the Director General of the institution, Mr. Samba Gueye, and his team to discuss the challenges facing the hospital and identify together the levers for sustainable support.

This visit follows on from actions already taken by the SAR Women's Association (AFSAR), which has mobilised on several occasions to support the hospital through donations and solidarity initiatives.

This approach reflects SAR's commitment to strengthening its societal engagement by supporting essential healthcare structures serving the population.`,
    date: '2025-01-01',
    category: 'sante',
    image: '/media/hopital.jpg',
    location: 'Thiaroye, Sénégal',
    linkedInUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7346568426439467008'
  }
]
