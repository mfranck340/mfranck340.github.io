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
        image: eventPhoto('robot-2026'),
        date: 'November',
        title: 'Attended ROBOT 2026 in Barcelona',
        homeTitle: 'ROBOT 2026 in Barcelona',
        description: 'I attended the 9th Iberian Robotics Conference in Barcelona on 18–20 November, where I presented our paper on localization and mapping for scaled autonomous racing.',
        homeSummary: 'I travelled to Barcelona to present our paper on localization and mapping for scaled autonomous racing.',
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
        description: 'Co-authored a study led by Fernando Villa-Castell, which I presented at ROBOT 2026 in Barcelona. Fusing wheel and LiDAR odometry cut full-circuit error by over 90% compared with wheel encoders alone. The team also tested onboard mapping during a teleoperated lap.',
        homeTitle: 'More accurate odometry for a 1:10 race car',
        homeSummary: 'Our paper shows how combining wheel and LiDAR odometry cut full-circuit error by over 90%.',
      },
      {
        cardType: 'event',
        slug: 'ieee-itsc-2026-naples',
        image: eventPhoto('itsc-2026'),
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
        homeTitle: 'An open benchmark of four controllers',
        homeSummary: 'At IEEE ITSC 2026, I presented a reproducible CARLA comparison of four controllers, with code and selected data available on GitHub.',
      },
      {
        cardType: 'publication',
        publicationSlug: 'freight-wagon-monitoring-digital-twin-itsc2026',
        publicationType: 'Conference Paper',
        publicationVenue: 'IEEE ITSC 2026 · Naples',
        date: 'September',
        title: 'Intelligent Monitoring System for Freight Wagons Using a Digital Twin and Multimodal Validation',
        description: 'First author of a second paper at IEEE ITSC 2026. It continues our work on digital twins for inspecting freight wagons.',
        homeTitle: 'A digital twin to inspect freight wagons',
        homeSummary: 'My second paper as first author at IEEE ITSC 2026.',
      },
      {
        cardType: 'publication',
        publicationSlug: 'ros-modular-end-to-end-driving-stack-sensors2026',
        publicationType: 'Journal Article',
        publicationVenue: 'Sensors 2026',
        date: 'July',
        title: 'A ROS-Based Modular End-to-End Architecture: Building and Validating a Safe and Reliable Autonomous Driving Stack',
        description: 'Co-authored an open-access article led by Fabio Sánchez-García. In CARLA, the group’s modular driving stack raised its Driving Score from 53.81% to 66.46% over the previous baseline.',
        homeTitle: 'A modular autonomous driving stack',
        homeSummary: 'The group’s ROS stack raised its CARLA Driving Score from 53.81% to 66.46%.',
      },
      {
        cardType: 'event',
        slug: 'irobocity-summer-school',
        image: eventPhoto('irobocity-2026'),
        imagePosition: 'center 15%',
        date: 'Summer',
        title: 'iRoboCity Summer School – Madrid',
        description: 'Attended the iRoboCity2030 Summer School on ROS 2, AI and field robotics in Madrid, where my RobeSafe colleagues taught the session on scaled autonomous cars.',
        homeSummary: 'A week of ROS 2, AI and field robotics in Madrid, with a session on scaled autonomous cars taught by my RobeSafe colleagues.',
      },
      {
        cardType: 'milestone',
        milestoneType: 'Paper accepted',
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
        description: 'Attended the Eighth Iberian Robotics Conference – ROBOT 2025 in Porto on 12–14 November, where Marco Fernández-Pérez presented <strong>“Low-Cost Driver Monitoring System Using Deep Learning”</strong>, a paper I co-authored.',
        link: 'https://www.linkedin.com/posts/miguel-antunes-garcia_this-month-i-attended-the-eight-iberian-activity-7400504511750086656-wsfr?utm_source=share&utm_medium=member_desktop&rcm=ACoAACvfGnkBaSwU-q8MIaBbp7wG4zBRpbyS5bY',
        image: '/news/robot25.jpeg',
        icon: linkIcon,
      },
      {
        cardType: 'publication',
        publicationSlug: 'low-cost-driver-monitoring-robot2025',
        publicationType: 'Conference Paper',
        publicationVenue: 'ROBOT 2025 · Porto',
        date: 'November',
        title: 'Low-Cost Driver Monitoring System Using Deep Learning',
        description: 'Co-authored a paper led by Marco Fernández-Pérez and presented at ROBOT 2025. Springer published it in the proceedings in September 2026, pp. 231–242.',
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
        image: eventPhoto('robesafe-demo-2025'),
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
