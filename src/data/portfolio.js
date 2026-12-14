export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export const PERSONAL_INFO = {
  wordmark: 'rakesh.',
  name: 'Pandigunta Rakesh',
  greeting: "Hello, I'm",
  headlineName: 'Pandigunta Rakesh.',
  role: 'Aspiring Software Engineer',
  introduction:
    "I'm a B.Tech student at KL University who enjoys building practical software, exploring new technologies and solving real-world problems. My interests include web development, backend development and cloud computing.",
  portraitPath: '/images/8926.jpg',
  portraitAlt: 'Portrait photograph of Pandigunta Rakesh',
  resumePath: '/RakeshCV.pdf',
  email: 'reddyrakesh5353@gmail.com',
  github: 'https://github.com/raakkeshh',
  linkedin: 'https://www.linkedin.com/in/pandigunta-rakesh-aa6456288/',
};

export const SKILLS_DATA = [
  {
    category: 'Programming',
    items: [
      { name: 'Python', icon: 'python' },
      { name: 'Core Java', icon: 'java' },
    ],
  },
  {
    category: 'Frontend',
    items: [
      { name: 'HTML', icon: 'html' },
      { name: 'CSS', icon: 'css' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'React', icon: 'react' },
    ],
  },
  {
    category: 'Backend',
    items: [
      { name: 'Flask', icon: 'flask' },
      { name: 'REST APIs', icon: 'api' },
    ],
  },
  {
    category: 'Databases',
    items: [
      { name: 'MongoDB', icon: 'mongodb' },
      { name: 'MySQL', icon: 'mysql' },
      { name: 'Firebase', icon: 'firebase' },
    ],
  },
  {
    category: 'Cloud & DevOps',
    items: [
      { name: 'AWS', icon: 'aws' },
      { name: 'Docker', icon: 'docker' },
    ],
  },
  {
    category: 'Developer tools',
    items: [
      { name: 'GitHub', icon: 'github' },
      { name: 'Figma', icon: 'figma' },
    ],
  },
];

export const EXPERIENCE_DATA = [
  {
    id: 'robo-manthan',
    role: 'Web Development Intern',
    company: 'Robo Manthan Pvt. Ltd.',
    location: 'Bangalore, India',
    period: 'March 2025 – June 2025',
    responsibilities: [
      'Led a team of four members.',
      'Developed a web application using React and JavaScript.',
      'Worked with Firebase.',
      'Collaborated with team members throughout application development.',
    ],
    technologies: ['React', 'JavaScript', 'Firebase'],
  },
];

export const EDUCATION_DATA = [
  {
    id: 'kl-university',
    institution: 'KL University',
    program: 'B.Tech — Artificial Intelligence and Data Science',
    period: '2025–2028',
    location: 'Guntur, India',
  },
  {
    id: 'vet-bvl',
    institution: 'VET BVL Polytechnic',
    program: 'Diploma',
    period: '2022–2025',
    location: 'Bangalore, India',
    gpa: 'GPA: 9.6/10',
  },
];

export const CERTIFICATION_DATA = {
  title: 'AWS Certified Cloud Practitioner',
  issuer: 'Amazon Web Services (AWS)',
  issued: 'July 24, 2026',
  validUntil: 'July 24, 2029',
  certificateFile: '/certificates/aws-cloud-practitioner.pdf',
  verificationUrl: 'https://aws.amazon.com/verification',
  credentialNumber: 'b008443d029c487387933bc2f0e9caac',
};

export const PROJECTS_DATA = [
  {
    id: 'geo-track',
    number: '01',
    title: 'Geo Track',
    category: 'Vehicle Safety Application',
    description:
      'Geo Track is a vehicle safety application designed to enhance road safety by identifying nearby vehicle risks and providing real-time alerts and location-based assistance.',
    features: [
      'Nearby vehicle risk detection',
      'Real-time alerts',
      'Driver location tracking',
      'Live navigation',
    ],
    technologies: [
      'Python',
      'Flask',
      'MongoDB',
      'HTML',
      'CSS',
      'JavaScript',
      'Figma',
      'Twilio',
    ],
    coverType: 'image',
    coverImage: '/images/geotrack.webp',
    coverAlt: 'Geo Track original project brand logo',
    coverCaption: 'Original Project Mark — Geo Track',
    githubUrl: 'https://github.com/raakkeshh/Geo-Track',
    liveUrl: 'https://geotrack-finalapp.onrender.com/',
  },
  {
    id: 'shl-recommender',
    number: '02',
    title: 'SHL Assessment Recommendation System',
    category: 'Recommendation System',
    description:
      'An assessment recommendation system that uses semantic search to match user queries and job descriptions with relevant SHL assessments.',
    features: [
      'Semantic search',
      'Assessment recommendations',
      'Query-based assessment matching',
      'Flask-based application',
    ],
    technologies: [
      'Python',
      'Flask',
      'Machine Learning',
      'HTML',
      'CSS',
      'JavaScript',
    ],
    coverType: 'typographic',
    coverCaption: 'Typographic Cover — Semantic Assessment Engine',
    githubUrl: 'https://github.com/raakkeshh/SHL_Final',
    liveUrl: 'https://shl-final-rhb7.onrender.com/',
  },
];

export const CONTACT_DATA = {
  label: '05 / CONTACT',
  heading: "Let's Build Something Together.",
  supportingText:
    "I'm open to internships, software development opportunities and meaningful collaborations. Feel free to reach out.",
  email: 'reddyrakesh5353@gmail.com',
  github: 'https://github.com/raakkeshh',
  linkedin: 'https://www.linkedin.com/in/pandigunta-rakesh-aa6456288/',
  resumePath: '/RakeshCV.pdf',
};
