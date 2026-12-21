/**
 * Resume content, from docs/cv.pdf. Job title updated to "Web Solutions Architect".
 * Collaborations (Faceel-it, Abbeal) are deliberately NOT part of the resume.
 */
import type { Lang } from '../i18n/ui';

export type Item = string | { label: string; items: string[] };
export interface Achievement {
  title: string;
  items: Item[];
}
export interface ResumeJob {
  company: string;
  role: string;
  period: string;
  city: string;
  subject: string;
  skills: string;
  achievements: Achievement[];
}
export interface Resume {
  title: string;
  labels: {
    skills: string;
    experience: string;
    subject: string;
    stack: string;
    achievements: string;
    education: string;
    languages: string;
    more: string;
    contact: string;
  };
  skills: { label: string; value: string }[];
  jobs: ResumeJob[];
  education: { period: string; title: string; detail: string }[];
  languages: { name: string; level: string }[];
  more: { label: string; value: string; href?: string }[];
}

const skillsFr = [
  { label: 'Langages', value: 'TypeScript, JavaScript (ES6+)' },
  { label: 'Frameworks, CMS & API', value: 'React.js, React Native, Redux, React Query, Module Federation' },
  { label: 'Serveurs applicatifs / web', value: 'Node.js, NestJS, Express, API REST' },
  { label: 'Bases de données & ORM', value: 'PostgreSQL, MongoDB, Prisma' },
  { label: 'Architecture', value: 'Nx (monorepo), micro-frontends, architecture modulaire, SCS' },
  { label: 'Tests & qualité', value: 'Jest (UT), Cucumber (BDD), SonarQube (qualité du code)' },
  { label: 'Gestion de version', value: 'Git (GitLab, GitHub & Gitea), Git Flow' },
  { label: 'CI/CD', value: 'GitLab CI/CD, GitHub Actions, Drone CI, Fastlane, docker-compose' },
  { label: 'Infrastructure', value: 'Haute disponibilité (HA) on-premise : Nomad, Consul, Vault, Patroni' },
  { label: 'Méthodologie', value: 'Scrum, code review, pair programming' },
  { label: 'IDE', value: 'Visual Studio Code, Xcode' },
  { label: 'Systèmes', value: 'macOS, Linux' },
];

const skillsEn = [
  { label: 'Languages', value: 'TypeScript, JavaScript (ES6+)' },
  { label: 'Frameworks, CMS & APIs', value: 'React.js, React Native, Redux, React Query, Module Federation' },
  { label: 'Application / web servers', value: 'Node.js, NestJS, Express, REST APIs' },
  { label: 'Databases & ORM', value: 'PostgreSQL, MongoDB, Prisma' },
  { label: 'Architecture', value: 'Nx (monorepo), micro-frontends, modular architecture, SCS' },
  { label: 'Testing & quality', value: 'Jest (UT), Cucumber (BDD), SonarQube (code quality)' },
  { label: 'Version control', value: 'Git (GitLab, GitHub & Gitea), Git Flow' },
  { label: 'CI/CD', value: 'GitLab CI/CD, GitHub Actions, Drone CI, Fastlane, docker-compose' },
  { label: 'Infrastructure', value: 'On-premise high availability (HA): Nomad, Consul, Vault, Patroni' },
  { label: 'Methodology', value: 'Scrum, code review, pair programming' },
  { label: 'IDE', value: 'Visual Studio Code, Xcode' },
  { label: 'Systems', value: 'macOS, Linux' },
];

const fr: Resume = {
  title: 'Web Solutions Architect',
  labels: {
    skills: 'Compétences',
    experience: 'Expériences',
    subject: 'Sujet',
    stack: 'Compétences',
    achievements: 'Réalisations',
    education: 'Formation',
    languages: 'Langues',
    more: 'Veille et projets personnels',
    contact: 'Contact',
  },
  skills: skillsFr,
  jobs: [
    {
      company: 'Crouzet',
      role: 'Web Solutions Architect',
      period: 'Décembre 2025 – aujourd’hui',
      city: 'Valence, France',
      subject:
        'Conception du portail applicatif interne et structuration d’un pôle web au sein de l’équipe IT Solutions, avec pilotage de prestataires pour les applications métiers.',
      skills:
        'Nx (monorepo) · TypeScript · React.js · Module Federation · NestJS · Prisma · PostgreSQL · Nomad · Consul · Vault · Patroni · GitLab CI/CD · SonarQube · MCP',
      achievements: [
        {
          title: 'Crouzet Hub — portail applicatif interne',
          items: [
            'Première ressource interne en développement web, recrutée pour initier le portail et poser les bases du pôle web (from scratch)',
            {
              label: 'Conception',
              items: [
                'Architecture en micro-frontends (Module Federation) pour permettre à des équipes et prestataires de développer et déployer leurs applications métiers indépendamment',
                'Monorepo Nx pour mutualiser le code et harmoniser les standards',
              ],
            },
            {
              label: 'Front-end',
              items: ['Développement en React.js et TypeScript', 'Authentification unique (SSO) et gestion fine des droits d’accès'],
            },
            { label: 'Back-end', items: ['API NestJS, modélisation et accès aux données avec Prisma et PostgreSQL'] },
            {
              label: 'Infrastructure et déploiement',
              items: [
                'Infrastructure on-premise en haute disponibilité (Nomad, Consul, Vault, Patroni)',
                'Pipelines CI/CD GitLab (tests, qualité, déploiements)',
                'Documentation technique et d’exploitation',
              ],
            },
            {
              label: 'Gouvernance et pilotage',
              items: ['Gouvernance technique du projet et pilotage des prestataires placés sous ma responsabilité'],
            },
          ],
        },
        {
          title: 'Missions transverses',
          items: [
            'Qualité logicielle : déploiement de SonarQube et définition de quality gates pour répondre aux exigences d’un groupe évoluant dans l’aéronautique et d’autres secteurs réglementés',
            'IA : encadrement de l’introduction de l’IA dans l’entreprise, de façon progressive et maîtrisée. Création d’un agent de revue de code intégré à GitLab, avec le serveur MCP associé (via Claude Code et les webhooks GitLab)',
            'IA : développement d’un MCP interne pour l’ERP JD Edwards EnterpriseOne, afin de l’intégrer dans une pipeline d’agent IA',
          ],
        },
      ],
    },
    {
      company: 'Decathlon',
      role: 'Développeur full-stack',
      period: 'Mars 2023 – novembre 2025',
      city: 'Lille, France',
      subject: 'Développement d’une application web de data visualisation.',
      skills: 'Vite · TypeScript · React.js · React Router · React Query · React Table · GitHub Actions · PostgreSQL · Spring Boot',
      achievements: [
        {
          title: 'Trackbox — application web',
          items: [
            'Développement d’une application web de visualisation de données pour le suivi des promesses de livraison (from scratch)',
            { label: 'Conception', items: ['Développement du front-end en respectant les maquettes préalablement conçues'] },
            {
              label: 'Front-end',
              items: ['Initialisation du projet avec Vite', 'Typage strict grâce à TypeScript', 'Respect des quality gates SonarCloud'],
            },
            {
              label: 'Infrastructure et déploiement',
              items: [
                'Pipelines CI/CD pour un déploiement optimal',
                'Règles strictes sur les GitHub Actions afin de délivrer du code fiable et durable',
                'Déploiement sur Kubernetes (pré-prod / prod)',
              ],
            },
            { label: 'Organisation et méthodologie', items: ['Méthode Scrum, sprints de 3 semaines', 'Pair programming'] },
            {
              label: 'Back-end',
              items: ['Montée en compétence sur Spring Boot', 'Développement de nouveaux endpoints pour le front-end', 'Rédaction de tests Cucumber'],
            },
          ],
        },
      ],
    },
    {
      company: 'Banque Nationale du Canada',
      role: 'Développeur mobile',
      period: 'Avril 2022 – février 2023',
      city: 'Montréal, Canada',
      subject: 'Développement de l’application mobile BNC destinée aux particuliers.',
      skills: 'TypeScript · React Native · Redux · GraphQL · Modular Development · GitHub Actions',
      achievements: [
        {
          title: 'BNC Mobile — application mobile',
          items: [
            'Développement de nouvelles fonctionnalités sur l’application BNC Mobile',
            {
              label: 'Conception',
              items: [
                'Modular Programming : développement de l’application divisée en plusieurs modules afin de faciliter le flux des différentes équipes',
                'Développement de nouveaux composants pour la librairie UI de la Banque Nationale',
              ],
            },
            {
              label: 'Front-end',
              items: [
                'Utilisation de TypeScript pour maximiser la lisibilité du code',
                'Documentation stricte afin de respecter les différentes conventions de la structure',
              ],
            },
            {
              label: 'Infrastructure et déploiement',
              items: ['Pipelines CI/CD pour un déploiement optimal', 'Règles strictes sur les GitHub Actions afin de délivrer du code fiable et durable'],
            },
            {
              label: 'Organisation et méthodologie',
              items: ['Méthode Scrum, sprints d’une semaine', 'Équipe mobile divisée en plusieurs « pods » d’environ 5 personnes', 'Revues de code strictes'],
            },
          ],
        },
      ],
    },
    {
      company: 'Université Savoie Mont Blanc',
      role: 'Développeur front-end',
      period: 'Mai 2021 – juillet 2021',
      city: 'Chambéry, France',
      subject: 'Développement d’un escape game interactif afin d’intégrer les nouveaux élèves de l’université.',
      skills: 'React.js · Redux · Node.js · WebSocket · Docker Compose · GitLab CI/CD',
      achievements: [
        {
          title: 'Campus Game — application web',
          items: [
            'Développement d’un site web adapté pour mobile',
            {
              label: 'Conception',
              items: ['Conseils et proposition de solutions au client pour mener à bien ce projet (WebSocket pour le temps réel, hébergement de vidéos sur Vimeo, etc.)'],
            },
            {
              label: 'Front-end',
              items: [
                'Développement de l’application web en React.js',
                'Utilisation de Socket.IO pour mettre en place une notion de temps réel sur l’application, permettant à tous les joueurs d’être synchronisés sur la même partie',
              ],
            },
            {
              label: 'Back-end',
              items: [
                'Pair programming avec mon binôme afin de comprendre les méthodes de développement utilisées côté serveur et inversement',
                'Code review entre les développeurs',
              ],
            },
            {
              label: 'Infrastructure et déploiement',
              items: ['Rédaction de pipelines CI/CD pour le déploiement de l’application en préprod, puis en prod', 'Déploiement de l’application à l’aide de Docker'],
            },
            { label: 'Organisation et méthodologie', items: ['Planification des tâches à l’aide d’un diagramme de Gantt'] },
          ],
        },
      ],
    },
    {
      company: 'GAC Software',
      role: 'Développeur mobile',
      period: 'Juillet 2018 – mars 2022',
      city: 'Lyon, France',
      subject: 'Développement de la première application mobile de l’entreprise, accompagnant la solution web existante.',
      skills: 'React Native · React.js · Redux · PHP · MySQL · Docker Compose · GitLab CI/CD · Detox · Scrum',
      achievements: [
        {
          title: 'MyCarFleet — application mobile',
          items: [
            'Conception et développement d’une application mobile de A à Z',
            {
              label: 'Conception',
              items: ['Développement de maquettes UI/UX à l’aide du logiciel Sketch', 'Rédaction de user stories pour le développement des évolutions de l’application mobile'],
            },
            {
              label: 'Front-end',
              items: ['Développement de l’application en React Native (iOS et Android)', 'Mise en place de tests end-to-end dans l’application'],
            },
            {
              label: 'Back-end',
              items: [
                'Pair programming avec l’équipe back-end pour une montée en compétence sur la stack PHP (Zend)',
                'Développement de routes API au service de l’application mobile',
                'Code review entre tous les membres des équipes',
              ],
            },
            {
              label: 'Infrastructure et déploiement',
              items: ['Rédaction de pipelines CI/CD pour le lancement des tests et la compilation d’une version bêta de l’application à chaque user story terminée (Fastlane)'],
            },
            {
              label: 'Organisation et méthodologie',
              items: ['Utilisation de la méthode Scrum pour la bonne avancée du projet', 'Code reviews régulières pour maintenir la stabilité du code'],
            },
          ],
        },
        {
          title: 'KPI — application web',
          items: [
            'Développement d’une solution permettant aux différents pôles de l’entreprise de saisir leurs données KPI afin de pouvoir les présenter aux réunions mensuelles de l’entreprise',
            { label: 'Développement', items: ['Stack Laravel, Blade, MySQL'] },
          ],
        },
        {
          title: 'Dashboard TV — application web',
          items: [
            'Développement d’un dashboard destiné au téléviseur de la salle de pause, permettant aux employés de suivre l’actualité ainsi que les résultats de l’entreprise',
            'Application web développée en React.js, lancée sur un Raspberry Pi',
          ],
        },
      ],
    },
  ],
  education: [
    { period: '2016 – 2021', title: 'Master of Engineering — SUPINFO', detail: 'Titre RNCP de niveau 7' },
    { period: '2014 – 2015', title: 'Bac STI2D (SIN)', detail: 'Mention assez bien' },
  ],
  languages: [
    { name: 'Français', level: 'langue maternelle' },
    { name: 'Anglais', level: 'avancé' },
  ],
  more: [
    { label: 'Portfolio', value: 'yanou.dev', href: 'https://yanou.dev' },
    { label: 'Événements', value: 'Apple WWDC22 (Cupertino, CA), <React.NotAConf />, BlendWebMix' },
    { label: 'Veille', value: 'HackerOne (@yanouhd), Medium, DEV.to' },
    { label: 'Autre', value: 'Cybersécurité et bug bounty (HackerOne), développement de mini-jeux (profil App Store : Yanis K.)' },
  ],
};

const en: Resume = {
  title: 'Web Solutions Architect',
  labels: {
    skills: 'Skills',
    experience: 'Experience',
    subject: 'Subject',
    stack: 'Skills',
    achievements: 'Achievements',
    education: 'Education',
    languages: 'Languages',
    more: 'Learning and side projects',
    contact: 'Contact',
  },
  skills: skillsEn,
  jobs: [
    {
      company: 'Crouzet',
      role: 'Web Solutions Architect',
      period: 'December 2025 – present',
      city: 'Valence, France',
      subject:
        'Designing the internal application portal and building a web practice within the IT Solutions team, while managing contractors for business applications.',
      skills:
        'Nx (monorepo) · TypeScript · React.js · Module Federation · NestJS · Prisma · PostgreSQL · Nomad · Consul · Vault · Patroni · GitLab CI/CD · SonarQube · MCP',
      achievements: [
        {
          title: 'Crouzet Hub — internal application portal',
          items: [
            'First in-house web developer, hired to start the portal and lay the foundations of the web practice (from scratch)',
            {
              label: 'Design',
              items: [
                'Micro-frontend architecture (Module Federation) so that teams and contractors can develop and deploy their business applications independently',
                'Nx monorepo to share code and align standards',
              ],
            },
            {
              label: 'Front-end',
              items: ['Development in React.js and TypeScript', 'Single sign-on (SSO) and fine-grained access rights'],
            },
            { label: 'Back-end', items: ['NestJS API, data modeling and access with Prisma and PostgreSQL'] },
            {
              label: 'Infrastructure and deployment',
              items: [
                'Highly available on-premise infrastructure (Nomad, Consul, Vault, Patroni)',
                'GitLab CI/CD pipelines (tests, quality, deployments)',
                'Technical and operations documentation',
              ],
            },
            {
              label: 'Governance and management',
              items: ['Technical governance of the project and management of the contractors under my responsibility'],
            },
          ],
        },
        {
          title: 'Cross-functional work',
          items: [
            'Software quality: deployed SonarQube and defined quality gates to meet the requirements of a group working in aerospace and other regulated industries',
            'AI: leading the introduction of AI in the company, gradually and under control. Built a code review agent integrated with GitLab, with its MCP server (using Claude Code and GitLab webhooks)',
            'AI: built an internal MCP for the JD Edwards EnterpriseOne ERP, to plug it into an AI agent pipeline',
          ],
        },
      ],
    },
    {
      company: 'Decathlon',
      role: 'Full-stack developer',
      period: 'March 2023 – November 2025',
      city: 'Lille, France',
      subject: 'Development of a data visualization web application.',
      skills: 'Vite · TypeScript · React.js · React Router · React Query · React Table · GitHub Actions · PostgreSQL · Spring Boot',
      achievements: [
        {
          title: 'Trackbox — web application',
          items: [
            'Development of a data visualization web application for tracking delivery promises (from scratch)',
            { label: 'Design', items: ['Front-end development following previously designed mockups'] },
            {
              label: 'Front-end',
              items: ['Project initialized with Vite', 'Strict typing with TypeScript', 'Compliance with SonarCloud quality gates'],
            },
            {
              label: 'Infrastructure and deployment',
              items: [
                'CI/CD pipelines for optimal deployment',
                'Strict rules on GitHub Actions to deliver reliable and sustainable code',
                'Deployment on Kubernetes (pre-prod / prod)',
              ],
            },
            { label: 'Organization and methodology', items: ['Scrum, 3-week sprints', 'Pair programming'] },
            {
              label: 'Back-end',
              items: ['Upskilling on Spring Boot', 'Development of new endpoints for the front-end', 'Writing Cucumber tests'],
            },
          ],
        },
      ],
    },
    {
      company: 'National Bank of Canada',
      role: 'Mobile developer',
      period: 'April 2022 – February 2023',
      city: 'Montréal, Canada',
      subject: 'Development of the BNC mobile application for individual customers.',
      skills: 'TypeScript · React Native · Redux · GraphQL · Modular Development · GitHub Actions',
      achievements: [
        {
          title: 'BNC Mobile — mobile application',
          items: [
            'Development of new features on the BNC Mobile application',
            {
              label: 'Design',
              items: [
                'Modular programming: development of the application split into several modules to ease the flow between teams',
                'Development of new components for the National Bank’s UI library',
              ],
            },
            {
              label: 'Front-end',
              items: ['Use of TypeScript to maximize code readability', 'Strict documentation to follow the conventions of the codebase'],
            },
            {
              label: 'Infrastructure and deployment',
              items: ['CI/CD pipelines for optimal deployment', 'Strict rules on GitHub Actions to deliver reliable and durable code'],
            },
            {
              label: 'Organization and methodology',
              items: ['Scrum, 1-week sprints', 'Mobile team split into several “pods” of about 5 people', 'Strict code reviews'],
            },
          ],
        },
      ],
    },
    {
      company: 'Université Savoie Mont Blanc',
      role: 'Front-end developer',
      period: 'May 2021 – July 2021',
      city: 'Chambéry, France',
      subject: 'Development of an interactive escape game to welcome new university students.',
      skills: 'React.js · Redux · Node.js · WebSocket · Docker Compose · GitLab CI/CD',
      achievements: [
        {
          title: 'Campus Game — web application',
          items: [
            'Development of a mobile-friendly website',
            {
              label: 'Design',
              items: ['Advising the client and proposing solutions to carry out the project (WebSocket for real time, video hosting on Vimeo, etc.)'],
            },
            {
              label: 'Front-end',
              items: [
                'Development of the web application in React.js',
                'Use of Socket.IO to add real time to the application, keeping all players in sync on the same game',
              ],
            },
            {
              label: 'Back-end',
              items: ['Pair programming with my teammate to understand the server-side development methods, and vice versa', 'Code review between developers'],
            },
            {
              label: 'Infrastructure and deployment',
              items: ['Writing CI/CD pipelines to deploy the application to preprod, then prod', 'Deployment of the application with Docker'],
            },
            { label: 'Organization and methodology', items: ['Task planning with a Gantt chart'] },
          ],
        },
      ],
    },
    {
      company: 'GAC Software',
      role: 'Mobile developer',
      period: 'July 2018 – March 2022',
      city: 'Lyon, France',
      subject: 'Development of the company’s first mobile application, alongside the existing web solution.',
      skills: 'React Native · React.js · Redux · PHP · MySQL · Docker Compose · GitLab CI/CD · Detox · Scrum',
      achievements: [
        {
          title: 'MyCarFleet — mobile application',
          items: [
            'Design and development of a mobile application from A to Z',
            {
              label: 'Design',
              items: ['UI/UX mockups using Sketch', 'Writing user stories for the evolution of the mobile application'],
            },
            {
              label: 'Front-end',
              items: ['Development of the application in React Native (iOS and Android)', 'End-to-end tests in the application'],
            },
            {
              label: 'Back-end',
              items: [
                'Pair programming with the back-end team to upskill on the PHP (Zend) stack',
                'Development of API routes for the mobile application',
                'Code review among all team members',
              ],
            },
            {
              label: 'Infrastructure and deployment',
              items: ['Writing CI/CD pipelines to run tests and build a beta version of the application for each completed user story (Fastlane)'],
            },
            {
              label: 'Organization and methodology',
              items: ['Scrum to keep the project moving', 'Regular code reviews to keep the code stable'],
            },
          ],
        },
        {
          title: 'KPI — web application',
          items: [
            'Development of a solution allowing the company’s departments to enter their KPI data and present it at the monthly company meetings',
            { label: 'Development', items: ['Laravel, Blade, MySQL'] },
          ],
        },
        {
          title: 'TV dashboard — web application',
          items: [
            'Development of a dashboard for the break room TV, allowing employees to follow company news and results',
            'Web application built in React.js, running on a Raspberry Pi',
          ],
        },
      ],
    },
  ],
  education: [
    { period: '2016 – 2021', title: 'Master of Engineering — SUPINFO', detail: 'RNCP level 7 degree' },
    { period: '2014 – 2015', title: 'French baccalauréat STI2D (SIN)', detail: 'Mention “assez bien”' },
  ],
  languages: [
    { name: 'French', level: 'native' },
    { name: 'English', level: 'advanced' },
  ],
  more: [
    { label: 'Portfolio', value: 'yanou.dev', href: 'https://yanou.dev' },
    { label: 'Events', value: 'Apple WWDC22 (Cupertino, CA), <React.NotAConf />, BlendWebMix' },
    { label: 'Learning', value: 'HackerOne (@yanouhd), Medium, DEV.to' },
    { label: 'Other', value: 'Cybersecurity and bug bounty (HackerOne), mini-game development (App Store profile: Yanis K.)' },
  ],
};

export const resume: Record<Lang, Resume> = { fr, en };
