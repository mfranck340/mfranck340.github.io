const linkIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="inline ml-2 hover:text-accent transition-colors">
  <path d="M13.213 9.787a3.391 3.391 0 0 0-4.795 0l-3.425 3.426a3.39 3.39 0 0 0 4.795 4.794l.321-.304m-.321-4.49a3.39 3.39 0 0 0 4.795 0l3.424-3.426a3.39 3.39 0 0 0-4.794-4.795l-1.028.961"/>
</svg>`;

const eventPhotos = import.meta.glob<string>('../assets/news/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
  query: '?url',
});
const eventPhoto = (name: string) => Object.entries(eventPhotos)
  .find(([path]) => path.startsWith(`../assets/news/${name}.`))?.[1];

type NewsItem = {
  date: string;
  title: string;
  description: string;
  cardType: 'publication' | 'event' | 'milestone' | 'achievement';
  slug?: string;
  publicationSlug?: string;
  publicationType?: string;
  publicationVenue?: string;
  milestoneType?: string;
  image?: string;
  imageAlt?: string;
  imagePosition?: string;
  eventLayout?: 'wide-image';
  link?: string;
  icon?: string;
  homeTitle?: string;
  homeSummary?: string;
};

export const news: { year: number; items: NewsItem[] }[] = [
  {
    year: 2026,
    items: [
      {
        cardType: 'event',
        slug: 'robot-2026-barcelona',
        eventLayout: 'wide-image',
        image: eventPhoto('robot-2026'),
        imageAlt: 'RobeSafe at the ROBOT 2026 conference in Barcelona.',
        date: 'November',
        title: 'Attended ROBOT 2026 in Barcelona',
        homeTitle: 'ROBOT 2026 in Barcelona',
        description: 'I attended the 9th Iberian Robotics Conference in Barcelona on 18–20 November, where our team presented its work on localization and mapping for scaled autonomous racing.',
        homeSummary: 'I joined the RobeSafe team in Barcelona, where we presented our research on localization and mapping for scaled autonomous racing.',
        link: 'https://robot2026.upc.edu/',
        icon: linkIcon,
      },
      {
        cardType: 'publication',
        publicationSlug: 'state-estimation-localization-mapping-scaled-racing-robot2026',
        publicationType: 'Conference Paper',
        publicationVenue: 'ROBOT 2026 · Barcelona',
        date: 'November',
        title: 'An Empirical Benchmark of State Estimation, Localization, and Mapping for Scaled Autonomous Racing',
        description: 'Co-authored a study led by Fernando Villa-Castell and presented at ROBOT 2026 in Barcelona. Fusing wheel and LiDAR odometry cut full-circuit error by over 90% compared with wheel encoders alone. The team also tested onboard mapping during a teleoperated lap.',
        homeTitle: 'More accurate odometry for a 1:10 race car',
        homeSummary: 'At ROBOT 2026, we showed how combining wheel and LiDAR odometry cut full-circuit error by over 90%.',
      },
      {
        cardType: 'event',
        slug: 'ieee-itsc-2026-naples',
        eventLayout: 'wide-image',
        image: eventPhoto('itsc-2026'),
        imageAlt: 'Franck Fierro at the IEEE ITSC 2026 conference in Naples.',
        date: 'September',
        title: 'Attended IEEE ITSC 2026 in Naples',
        homeTitle: 'IEEE ITSC 2026 in Naples',
        description: 'I attended the 29th IEEE International Conference on Intelligent Transportation Systems in Naples on 15–18 September, where I presented our CARLA route-tracking benchmark.',
        homeSummary: 'I travelled to Naples to present our route-tracking benchmark at IEEE ITSC.',
        link: 'https://ieee-itsc.org/2026/',
        icon: linkIcon,
      },
      {
        cardType: 'publication',
        publicationSlug: 'model-based-to-data-driven-route-tracking-itsc2026',
        publicationType: 'Conference Paper',
        publicationVenue: 'IEEE ITSC 2026 · Naples',
        date: 'September',
        title: 'From Model-Based to Data-Driven: a Fair Benchmark of LQR, MPC, Adaptive MPC, and DeePC for Route Tracking Control',
        description: 'Presented my paper at the IEEE International Conference on Intelligent Transportation Systems (ITSC 2026) in Naples, Italy (15–18 September). It benchmarks model-based (LQR, MPC, Adaptive MPC) and data-driven (DeePC) controllers for route tracking in the CARLA simulator under a fair, reproducible setup. The code and configurations are <strong>open source on GitHub</strong>.',
        homeTitle: 'An open benchmark for route-tracking controllers',
        homeSummary: 'At IEEE ITSC 2026, I presented a reproducible CARLA comparison of four controllers, with code and selected data available on GitHub.',
      },
      {
        cardType: 'event',
        slug: 'irobocity-summer-school',
        date: 'Summer',
        title: 'iRoboCity Summer School – Madrid',
        description: 'With the RobeSafe group, delivered a hands-on mobile robotics class on scaled autonomous cars at the iRoboCity Summer School in Madrid.',
        homeSummary: 'I helped teach a hands-on class on scaled autonomous cars with the RobeSafe group in Madrid.',
      },
      {
        cardType: 'milestone',
        milestoneType: 'Fellowship',
        date: 'May',
        title: 'Paper Accepted at ITSC 2026',
        description: 'A research paper has been accepted at the IEEE International Conference on Intelligent Transportation Systems (ITSC 2026).',
      },
      {
        cardType: 'milestone',
        milestoneType: 'Fellowship',
        date: 'April',
        title: 'Awarded FPI Fellowship at University of Alcalá',
        description: 'I was awarded an FPI fellowship at the University of Alcalá to support my doctoral research in autonomous driving.',
      },
      {
        cardType: 'event',
        slug: 'masters-graduation-2026',
        date: 'March',
        title: 'Master’s Graduation Ceremony',
        description: 'Attended the graduation ceremony for the Master’s Degree in Cybersecurity at the University of Alcalá, where I received the Extraordinary Award as the top-ranked student of my cohort.',
        image: '/news/masters-graduation-2026.jpg',
        imageAlt: 'Franck Fierro at the University of Alcalá master’s graduation ceremony.',
        link: 'https://www.linkedin.com/feed/update/urn:li:activity:7458069977082888192/',
        icon: linkIcon,
      },
      {
        cardType: 'milestone',
        slug: 'cybersecurity-masters-extraordinary-award',
        milestoneType: 'Extraordinary Award',
        date: 'March',
        title: 'Ranked first in my M.Sc. in Cybersecurity',
        description: 'I finished first in my Cybersecurity master’s cohort at the University of Alcalá and received the Extraordinary Award (Premio Extraordinario) at the graduation ceremony.',
        link: 'https://www.linkedin.com/feed/update/urn:li:activity:7458069977082888192/',
        icon: linkIcon,
      }
    ],
  },
  {
    year: 2025,
    items: [
      {
        cardType: 'milestone',
        milestoneType: 'PhD',
        date: 'December',
        title: 'Started PhD at University of Alcalá',
        description: 'I started my PhD at the University of Alcalá, focused on AI for control and decision making in autonomous driving.',
      },
      {
        cardType: 'event',
        date: 'November',
        title: 'Eighth Iberian Robotics Conference – ROBOT 2025',
        description: 'Attended the Eighth Iberian Robotics Conference – ROBOT 2025, accompanying the presentation of the work <strong>“Low-cost Driver Monitoring System Using Deep Learning”</strong> by Marco Fernández Pérez.',
        link: 'https://www.linkedin.com/posts/miguel-antunes-garcia_this-month-i-attended-the-eight-iberian-activity-7400504511750086656-wsfr?utm_source=share&utm_medium=member_desktop&rcm=ACoAACvfGnkBaSwU-q8MIaBbp7wG4zBRpbyS5bY',
        image: '/news/robot25.jpeg',
        imageAlt: 'Attendees at the ROBOT 2025 conference.',
        icon: linkIcon,
      },
      {
        cardType: 'publication',
        publicationSlug: 'metodologias-activas-robotica-eduemer2025',
        publicationType: 'Book chapter',
        publicationVenue: 'EDUEMER 2025',
        date: 'September',
        title: 'Impacto de las metodologías activas en la enseñanza universitaria de la robótica',
        description: 'Co-authored a chapter derived from my bachelor’s thesis, published in <strong>Educación, tecnología emergente y conciencia global</strong>, pp. 2951–2966. It examines active learning in university robotics education using MATLAB, ROS and TurtleBot.',
        link: 'https://www.dykinson.com/libros/educacion-tecnologia-emergente-y-conciencia-global/9791370065560/',
        icon: linkIcon,
      },
      {
        cardType: 'event',
        date: 'September',
        title: 'RobeSafe Autonomous Driving Demo',
        description: 'We showcased our autonomous driving stack at the University of Alcalá during the European Researchers Night.',
        eventLayout: 'wide-image',
        link: 'https://www.linkedin.com/posts/robesafe-research-group_europeanresearchersnight-nocheeuropeadelosinvestigadores-activity-7380154657915944960-GWLr?utm_source=share&utm_medium=member_desktop&rcm=ACoAACvfGnkBaSwU-q8MIaBbp7wG4zBRpbyS5bY',
        icon: linkIcon,
      },
      {
        cardType: 'achievement',
        date: 'September',
        title: 'Master’s Thesis Defense',
        description: 'Defended my Master’s thesis, titled <strong>“Study of Security Measures in Digital Twins: Practical Case of Freight Wagon Monitoring”</strong>, achieving an outstanding grade of 9/10.',
      },
      {
        cardType: 'publication',
        publicationSlug: 'digital-twin-railway-infrastructure-iv2025',
        publicationType: 'Conference Paper',
        publicationVenue: '2025 IEEE Intelligent Vehicles Symposium (IV)',
        date: 'August',
        title: 'Design and Development of a Digital Twin for Monitoring Railway Infrastructure',
        description: 'Co-authored a conference paper published in the proceedings of the 2025 IEEE Intelligent Vehicles Symposium (IV), pp. 351–356. The work presents the design and development of a digital twin for monitoring railway infrastructure.',
        link: 'https://ieeexplore.ieee.org/abstract/document/11097609',
        icon: linkIcon,
      },
      {
        cardType: 'event',
        date: 'June',
        title: 'Poster Presentation at IEEE IV 2025',
        description: 'Presented our work on the design and development of a digital twin for monitoring railway infrastructure during a poster session at the 2025 IEEE Intelligent Vehicles Symposium (IV 2025).',
        image: '/news/iv25.jpeg',
        imageAlt: 'Railway digital twin poster presentation at IEEE IV 2025.',
      }
    ],
  },
  {
    year: 2024,
    items: [
      {
        cardType: 'event',
        date: 'October',
        title: 'RobeSafe Autonomous Driving Demo – AVAD Project',
        description: 'Participated in a public outreach event showcasing an autonomous vehicle developed by the RobeSafe Research Group at the University of Alcalá. The demo presented a real vehicle equipped with onboard sensors for autonomous driving applications.',
        image: '/news/avad-demo-2024.jpg',
        imageAlt: 'RobeSafe’s experimental vehicle on display at the AVAD outreach event.',
        imagePosition: 'center',
        eventLayout: 'wide-image',
        link: 'https://cultura.uah.es/es/evento/Coche-autonomo.-Proyecto-AVAD/',
        icon: linkIcon,
      },
      {
        cardType: 'achievement',
        date: 'July',
        title: 'Bachelor\'s Thesis Defense',
        description: 'I defended my Bachelor\'s thesis, titled <strong>Development of Navigation Applications for the TurtleBot 4 Robot in the Matlab-ROS2 Environment</strong>, receiving a 10/10 grade and an honors distinction.',
      },
    ],
  },
  {
    year: 2023,
    items: [
      {
        cardType: 'milestone',
        milestoneType: 'Research group',
        date: 'September',
        title: 'Joined RobeSafe Research Group',
        description: 'I joined the RobeSafe Research Group through my undergraduate thesis supervisor, who introduced me to the group while supervising my final degree project.',
      },
    ],
  },
];
