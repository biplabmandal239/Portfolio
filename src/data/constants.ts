import {
  BioData,
  EducationItem,
  ExperienceItem,
  ProjectItem,
  SkillCategory
} from '../types/portfolio';

export const Bio: BioData = {
  name: 'Biplab Mandal',
  title: 'Staff Software Engineer',
  description:
    'He builds AI-powered web applications with React and TypeScript. His work spans frontend and backend development.',
  github: 'https://github.com/biplabmandal239',
  resume: '/assets/Biplab-Mandal-CV.pdf',
  linkedin: 'https://www.linkedin.com/in/biplab-mandal-778985271/',
  twitter: 'https://x.com/BiplabM73660655?t=5SXgmjfj_RBn1T_idPfrjg&s=08',
  insta: '',
  facebook: 'https://www.facebook.com/share/1YuSEd6g7X/'
};

const skillGroup = (title: string, names: string[], example?: string): SkillCategory => ({
  example,
  title,
  skills: names.map((name) => ({ name }))
});

export const skills: SkillCategory[] = [
  skillGroup(
    'AI integration',
    ['Conversational UI', 'React', 'TypeScript'],
    'I build interfaces that let people ask questions in plain language and read AI-generated answers within the apps they use.'
  ),
  skillGroup(
    'Real-time web applications',
    ['Data synchronization', 'Offline support'],
    'I build web apps that keep data current across devices and let people continue working when they lose their connection.'
  ),
  skillGroup('Frontend', [
    'React',
    'TypeScript',
    'JavaScript',
    'Redux',
    'Next.js',
    'HTML',
    'CSS',
    'Bootstrap',
    'Material UI'
  ]),
  skillGroup('Backend & data', [
    'Node.js',
    'Express.js',
    'GraphQL',
    'REST APIs',
    'MySQL',
    'PostgreSQL',
    'MongoDB',
    'Firebase'
  ]),
  skillGroup('Mobile', ['React Native', 'iOS', 'Android Studio', 'Ionic React']),
  skillGroup('Developer tools', ['Git', 'GitHub', 'VS Code', 'Postman', 'Figma'])
];

const simpsoftStart = '2023-04-01';
const startMonth = new Date(simpsoftStart).toLocaleDateString('en-US', {
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC'
});

export const experiences: ExperienceItem[] = [
  {
    id: 0,
    img: '/assets/simpsoft-logo.svg',
    role: Bio.title,
    company: 'Simpsoft Solutions Pvt. Ltd.',
    startedAt: simpsoftStart,
    date: startMonth + ' - Present',
    desc: 'I develop web and mobile applications for agriculture, business operations, and cloud storage. I build reusable React components and connect them to REST and GraphQL APIs.',
    skills: [
      'AI integration',
      'React',
      'JavaScript',
      'TypeScript',
      'HTML5',
      'CSS3',
      'Redux',
      'Node.js',
      'React Native',
      'GraphQL'
    ]
  }
];

export const education: EducationItem[] = [
  {
    id: 0,
    img: 'https://www.vidyasagar.ac.in/Content/images/vu_logo_2.jpg',
    school: 'Vidyasagar University',
    date: 'July 2021 - July 2023',
    grade: '8.71 CGPA',
    desc: 'I have successfully completed my Master of Computer Applications (MCA), which has provided me with in-depth knowledge of computer science, software engineering, database management, web and mobile application development, and modern programming technologies. Throughout my academic journey, I worked on various projects that enhanced my problem-solving, analytical, and coding skills. My MCA has prepared me to apply technical expertise in real-world scenarios, contribute effectively to software development, and stay updated with emerging technologies.',
    degree: 'Master of Computer Applications (MCA)'
  },
  {
    id: 1,
    img: 'https://www.collegeadmission.in/uploads/college/logo_image/kharagpur-college-kharagpur-327-logo.jpg',
    school: 'Kharagpur College',
    date: 'July 2018 - July 2021',
    grade: '88.2%',
    desc: 'Studied programming, software development, and databases.',
    degree: 'Bachelor of Computer Applications (BCA)'
  }
];

const ssuitesArtwork = {
  image: '/assets/ssuites.png',
  imageAlt: 'SSuites workflow dashboard with team members and charts'
};

const simpVaultArtwork = {
  image: '/assets/simpvault.png',
  imageAlt: 'SimpVault cloud and padlock logo',
  imageLayout: 'logo'
} as const;

export const projects: ProjectItem[] = [
  {
    id: 1,
    title: 'AgScout',
    date: 'May 2025 - Present',
    description:
      'A vineyard management web app with Scout SAGE for AI-assisted questions, live updates, and offline work orders.',
    contributions: [
      'Integrated Scout SAGE into AgScout’s web app so growers can ask questions about their vineyards and get answers based on field observations and viticulture research.',
      'Implemented Server-Sent Events (SSE) so farm teams receive live updates without refreshing the page.',
      'Designed work order workflows to organize daily tasks and track team progress.',
      'Implemented offline sync so field crews can record changes without a connection and sync them when they reconnect.',
      'Built an onboarding flow to guide new users through setup.',
      'Created interactive dashboards for worker productivity, inventory levels, and task progress.',
      'Added maps to show farm fields, worker locations, and equipment usage.'
    ],
    image: '/assets/agscout-tractor.webp',
    imageAlt: 'A green tractor driving between rows of grapevines',
    imageLayout: 'photo',
    tags: [
      'AI integration',
      'SSE',
      'React',
      'TypeScript',
      'Node.js',
      'GraphQL',
      'Redux',
      'CSS3',
      'HTML5'
    ],
    category: 'Web App',
    showCodeButton: false,
    github: '',
    webapp: 'https://amp.agscout.ai/'
  },
  {
    id: 9,
    title: 'SSuites',
    date: 'Nov 2024 - April 2025',
    description:
      'A low-code workspace for building dashboards, managing calendars, and searching across business data.',
    contributions: [
      'Built configurable layouts and interactive charts for business dashboards.',
      'Added calendar views for scheduling and managing events.',
      'Implemented global search and optimized queries.',
      'Added form validation and error handling to configurable screens.'
    ],
    ...ssuitesArtwork,
    tags: ['React', 'JavaScript', 'Redux', 'HTML5', 'CSS3', 'Node.js', 'REST APIs'],
    category: 'Web App',
    showCodeButton: false,
    github: '',
    webapp: 'https://ssuites.simpsoftapps.com/'
  },
  {
    id: 0,
    title: 'SimpVault',
    date: 'Apr 2023 - Oct 2023',
    description:
      'A cloud storage app for backing up files and folders, finding documents, and downloading them on the web.',
    contributions: [
      'Built upload, download, and file search interfaces.',
      'Integrated APIs with JWT authentication and validated data across application layers.',
      'Added form validation and error handling for storage operations.'
    ],
    ...simpVaultArtwork,
    tags: ['React', 'JavaScript', 'Node.js', 'HTML5', 'CSS3', 'Redux'],
    category: 'Web App',
    showCodeButton: false,
    github: '',
    webapp: 'https://simpvault.simpsoftapps.com/'
  },
  {
    id: 3,
    title: 'SimpVault',
    date: 'April 2023 - Oct 2023',
    description:
      'The Android companion to SimpVault brings cloud file storage and search to mobile devices.',
    contributions: [
      'Developed mobile screens in React Native and JavaScript.',
      'Used Redux to manage application state across the Android interface.'
    ],
    ...simpVaultArtwork,
    tags: ['React Native', 'Android Studio', 'JavaScript', 'HTML5', 'CSS3', 'Redux'],
    category: 'Android App',
    showCodeButton: false,
    github: '',
    webapp: 'https://play.google.com/store/apps/details?id=com.simpsoftapps.simpvault'
  },
  {
    id: 10,
    title: 'SSuites',
    date: 'Oct 2023 - April 2025',
    description:
      'The Android version of SSuites gives teams mobile access to their low-code business applications.',
    contributions: [
      'Built React Native interfaces for the mobile version of SSuites.',
      'Connected screens to APIs with Axios and managed state with Redux.'
    ],
    ...ssuitesArtwork,
    tags: ['React Native', 'JavaScript', 'Axios', 'Redux', 'Node.js'],
    category: 'Android App',
    showCodeButton: false,
    github: '',
    webapp: 'https://play.google.com/store/apps/details?id=com.simpsoftapps.ssuites'
  },
  {
    id: 11,
    title: 'AgScout',
    description:
      'AgScout for iPhone and iPad helps crews manage work orders, check maps, and record field notes, even offline.',
    contributions: [
      'Added offline support so crews can keep working when they lose connectivity in the field.',
      'Built mobile work order screens for reviewing and updating tasks.',
      'Added map views to help crews locate fields and work orders.',
      'Developed the field notes feature so crews can record observations during site visits.'
    ],
    image: ['/assets/agscout-inventory.webp', '/assets/agscout-plant.webp'],
    imageAlt:
      'AgScout on iPhone showing vineyard inventory, plant mapping, and vine growth monitoring',
    tags: ['Offline mode', 'Work orders', 'Maps', 'Field notes'],
    category: 'iOS App',
    showCodeButton: false,
    github: '',
    webapp: 'https://apps.apple.com/in/app/agscout-ai-mobile/id6670708246'
  }
];
