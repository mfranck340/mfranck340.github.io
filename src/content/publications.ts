type PublicationLink = { label: string; url: string };

type PublicationFigure = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

type Publication = {
  slug: string;
  title: string;
  titleLanguage?: string;
  authors: string[];
  year: number;
  type: 'Conference paper' | 'Journal article' | 'Book chapter';
  venue: string;
  pages?: string;
  summary: string;
  overview: string[];
  figures: [PublicationFigure, ...PublicationFigure[]];
  original?: PublicationLink;
  conferenceReference?: PublicationLink;
  resources?: PublicationLink[];
};

export const publications: Publication[] = [
  {
    slug: 'model-based-to-data-driven-route-tracking-itsc2026',
    title: 'From Model-Based to Data-Driven: a Fair Benchmark of LQR, MPC, Adaptive MPC, and DeePC for Route Tracking Control',
    authors: ['Franck Fierro', 'Rodrigo Gutiérrez-Moreno', 'Elena López-Guillén', 'Rafael Barea', 'Manuel Ocaña', 'Luis M. Bergasa'],
    year: 2026,
    type: 'Conference paper',
    venue: 'IEEE ITSC 2026 · Naples, Italy',
    summary: 'A reproducible CARLA benchmark compares four vehicle route-tracking controllers for accuracy, comfort, robustness and computation time.',
    overview: [
      'Comparing controllers is difficult when each one runs under different conditions. This benchmark puts LQR, MPC, adaptive MPC and DeePC on the same reference route and speed profile, with shared sampling times, actuation limits and evaluation metrics.',
      'In the benchmark, LQR was the most accurate laterally and DeePC tracked speed most closely, while adaptive NMPC offered a balance between smoothness and real-time computation. The project repository provides the controller code, configurations and selected simulation logs.',
    ],
    figures: [
      {
        src: '/publications/carla-route-tracking.webp', width: 960, height: 540,
        alt: 'Rear camera view of a blue car driving through CARLA Town03.',
        caption: 'Still from a separate CARLA recording of the LQR controller on route 16, shared with the benchmark code.',
      },
      {
        src: '/publications/carla-benchmark-overview.webp', width: 1550, height: 886,
        alt: 'Recorded trajectories, speed responses and lateral tracking errors for four controllers on route 16.',
        caption: 'Companion plot generated in the project repository from four recorded route 16 runs. It shows a selected scenario from the benchmark.',
      },
    ],
    conferenceReference: { label: 'IEEE ITSC 2026 conference booklet (PDF)', url: 'https://www.itsc2026naplestalentportal.com/wp-content/uploads/2026/09/ITSC2026_booklet.pdf#page=56' },
    resources: [{ label: 'Code and benchmark data', url: 'https://github.com/mfranck340/route-tracking-benchmark' }],
  },
  {
    slug: 'freight-wagon-monitoring-digital-twin-itsc2026',
    title: 'Intelligent Monitoring System for Freight Wagons Using a Digital Twin and Multimodal Validation',
    authors: ['Franck Fierro', 'Javier Fuentes', 'Rafael Barea', 'Elena López-Guillén', 'Ángel Llamazares', 'Luis M. Bergasa'],
    year: 2026,
    type: 'Conference paper',
    venue: 'IEEE ITSC 2026 · Naples, Italy',
    summary: 'A monitoring system for freight wagons built around a digital twin, continuing the work presented at IEEE IV 2025.',
    overview: [
      'This paper continues the freight wagon digital twin presented at IEEE IV 2025, where trackside cameras photograph passing wagons and the detections feed a digital representation of each one.',
      'My part of the system is the backend service, built with FastAPI and MongoDB, which receives the images and stores the detections. I also deployed and configured the vision models.',
    ],
    figures: [
      {
        src: '/publications/railway-digital-twin.webp', width: 1200, height: 675,
        alt: 'A trackside camera scans wagons, object detection processes the images, and the digital twin represents the wagon.',
        caption: 'Portfolio diagram showing how trackside images feed the digital twin.',
      },
    ],
    conferenceReference: { label: 'IEEE ITSC 2026 conference website', url: 'https://ieee-itsc.org/2026/' },
  },
  {
    slug: 'state-estimation-localization-mapping-scaled-racing-robot2026',
    title: 'An Empirical Benchmark of State Estimation, Localization, and Mapping for Scaled Autonomous Racing',
    authors: ['Fernando Villa-Castell', 'Hugo A. Fitor-Ricote', 'Santiago Montiel-Marín', 'Franck Fierro', 'Fabio Sánchez-García', 'Manuel Ocaña', 'Luis M. Bergasa'],
    year: 2026,
    type: 'Conference paper',
    venue: 'ROBOT 2026 · Barcelona, Spain',
    summary: 'A ROS 2 study on a 1:10 race car found that combining wheel and LiDAR odometry cut full-circuit error by over 90% compared with wheel encoders alone.',
    overview: [
      'The team calibrated a 1:10 racing platform and used an extended Kalman filter to combine wheel encoder and LiDAR odometry. It then compared localization and mapping algorithms on simulated tracks to evaluate the components of a ROS 2 navigation stack.',
      'The combined estimate cut full-circuit odometry error by over 90% against the wheel encoder baseline. During a teleoperated lap of a real circuit, the team also tested onboard mapping with SLAM Toolbox and Cartographer.',
    ],
    figures: [
      {
        src: '/publications/racing-talk-robot2026.webp', width: 720, height: 540,
        alt: 'Conference room during the scaled autonomous racing talk, with the title slide on screen.',
        caption: 'Presentation of the paper at ROBOT 2026 in Barcelona.',
      },
      {
        src: '/publications/racing-sensor-fusion.webp', width: 1200, height: 675,
        alt: 'Wheel odometry and LiDAR odometry feed an extended Kalman filter to estimate vehicle motion.',
        caption: 'Portfolio diagram of the two odometry sources and the improvement reported against wheel encoders alone.',
      },
      {
        src: '/publications/racing-evaluation.webp', width: 1200, height: 675,
        alt: 'Simulation compares localization and mapping algorithms. A teleoperated lap tests mapping on the real car.',
        caption: 'Portfolio diagram of the simulation comparisons and the separate on-car mapping test.',
      },
    ],
    conferenceReference: { label: 'ROBOT 2026 abstract and programme', url: 'https://robot2026.upc.edu/programa/program/session-1b/' },
  },
  {
    slug: 'ros-modular-end-to-end-driving-stack-sensors2026',
    title: 'A ROS-Based Modular End-to-End Architecture: Building and Validating a Safe and Reliable Autonomous Driving Stack',
    authors: ['Fabio Sánchez-García', 'Rodrigo Gutiérrez-Moreno', 'Miguel Antunes-García', 'Santiago Montiel-Marín', 'Franck Fierro', 'Elena López-Guillén', 'Rafael Barea', 'Luis M. Bergasa'],
    year: 2026,
    type: 'Journal article',
    venue: 'Sensors 26(13), 4269',
    summary: 'The RobeSafe group’s modular ROS driving stack combines learned models with an adaptive controller and is evaluated in the CARLA simulator.',
    overview: [
      'The article describes a modular autonomous driving stack built on ROS. It keeps separate stages for perception, mapping, decision making and control, and adds learning-based models and an adaptive predictive controller.',
      'In CARLA, the stack raised its Driving Score from 53.81% to 66.46% over the group’s previous baseline.',
    ],
    figures: [
      {
        src: '/publications/sensors-stack-visualisation.webp', width: 1400, height: 670,
        alt: 'Driving stack display with camera views, object detections and a bird’s-eye map in CARLA.',
        caption: 'Figure 1 of the article: visualisation of the driving stack in CARLA. Sánchez-García et al., Sensors 2026, CC BY 4.0, resized.',
      },
      {
        src: '/publications/sensors-stack-architecture.webp', width: 1400, height: 1109,
        alt: 'Diagram of the stack, from sensors through perception, mapping and decision making to control.',
        caption: 'Figure 2 of the article: architecture of the driving stack. Sánchez-García et al., Sensors 2026, CC BY 4.0, resized.',
      },
    ],
    original: { label: 'Read the open-access article in Sensors', url: 'https://doi.org/10.3390/s26134269' },
  },
  {
    slug: 'low-cost-driver-monitoring-robot2025',
    title: 'Low-Cost Driver Monitoring System Using Deep Learning',
    authors: ['Marco Fernández-Pérez', 'Miguel Antunes-García', 'Santiago Montiel-Marín', 'Franck Fierro', 'Luis M. Bergasa'],
    year: 2025,
    type: 'Conference paper',
    venue: 'ROBOT 2025 · Porto, Portugal',
    pages: 'pp. 231–242',
    summary: 'A low-cost system that uses deep learning to monitor the driver, presented at the Iberian Robotics Conference.',
    overview: [
      'The paper, led by Marco Fernández-Pérez, presents a driver monitoring system based on deep learning and designed to be low cost.',
      'It was presented at ROBOT 2025 in Porto and published by Springer in September 2026, in the volume ROBOT 2025: Advances in Robotics.',
    ],
    figures: [
      {
        src: '/publications/robot-2025-porto.webp', width: 1200, height: 904,
        alt: 'Franck Fierro sitting by the Porto city sign at night.',
        caption: 'In Porto for ROBOT 2025, where the paper was presented.',
      },
    ],
    original: { label: 'Read the original chapter on SpringerLink', url: 'https://doi.org/10.1007/978-3-032-30156-7_17' },
  },
  {
    slug: 'digital-twin-railway-infrastructure-iv2025',
    title: 'Design and Development of a Digital Twin for Monitoring Railway Infrastructure',
    authors: ['Javier Fuentes', 'Franck Fierro', 'Rafael Barea', 'Elena López-Guillén', 'Luis M. Bergasa'],
    year: 2025,
    type: 'Conference paper',
    venue: 'IEEE Intelligent Vehicles Symposium (IV)',
    pages: 'pp. 351–356',
    summary: 'A railway digital twin uses trackside camera images and object detection to represent passing freight wagons and support inspection.',
    overview: [
      'A camera mounted on a trackside gantry captures images of passing freight wagons. The system uses an object detector to identify components relevant to inspection and feeds information from those images into a digital representation of the wagon.',
      'The paper documents the data flow from the physical inspection system to the digital twin and reports field tests of the approach. The team presented the work at IEEE IV 2025.',
    ],
    figures: [
      {
        src: '/publications/railway-poster-iv2025.webp', width: 1200, height: 900,
        alt: 'Photograph from the railway digital twin poster session at IEEE IV 2025.',
        caption: 'Poster session at IEEE IV 2025 in Cluj-Napoca, Romania.',
      },
      {
        src: '/publications/railway-digital-twin.webp', width: 1200, height: 675,
        alt: 'A trackside camera scans wagons, object detection processes the images, and the digital twin represents the wagon.',
        caption: 'Portfolio diagram showing how trackside images feed the digital twin.',
      },
    ],
    original: { label: 'Read the original paper on IEEE Xplore', url: 'https://doi.org/10.1109/IV64158.2025.11097609' },
    resources: [{ label: 'Open-access copy at the University of Alcalá', url: 'https://ebuah.uah.es/dspace/handle/10017/66031' }],
  },
  {
    slug: 'metodologias-activas-robotica-eduemer2025',
    title: 'Impacto de las metodologías activas en la enseñanza universitaria de la robótica: una experiencia docente utilizando el entorno Matlab-ROS y TurtleBot',
    titleLanguage: 'es',
    authors: ['María Elena López Guillén', 'Franck Michael Fierro Chicaiza', 'Rodrigo Gutiérrez Moreno', 'Rafael Barea Navarro', 'Ángel Llamazares Llamazares', 'Luis Miguel Bergasa Pascual'],
    year: 2025,
    type: 'Book chapter',
    venue: 'EDUEMER 2025 · Educación, tecnología emergente y conciencia global',
    pages: 'pp. 2951–2966',
    summary: 'A university robotics teaching study compares project-based work with MATLAB, ROS and TurtleBot against conventional lectures and labs.',
    overview: [
      'The chapter describes a university robotics course that combined project-based learning, a flipped classroom and teamwork. The hands-on work used a TurtleBot and navigation applications developed in a MATLAB–ROS environment.',
      'The group taught with active methods earned higher theory and lab grades, and more students chose to do optional exercises. The sample was small, and the study combined several teaching methods, so it could not isolate the effect of any one method.',
    ],
    figures: [
      {
        src: '/publications/robotics-teaching-stack.webp', width: 1200, height: 675,
        alt: 'A MATLAB navigation application communicates with TurtleBot over ROS and receives sensor feedback.',
        caption: 'Portfolio diagram of how the navigation software communicates with the physical platform.',
      },
      {
        src: '/publications/robotics-navigation-exercise.webp', width: 1200, height: 675,
        alt: 'A sample navigation route goes from a start point around an obstacle to a goal.',
        caption: 'An illustrative navigation exercise with a sample route. The diagram shows how a robot can be used to test a plan in practice.',
      },
    ],
    original: { label: 'Read the original chapter (PDF)', url: 'https://www.eduemer.org/wp-content/uploads/2025/06/EDUEMER-2025-libro_LQ.pdf#page=2958' },
  },
];
