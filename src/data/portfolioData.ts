export const PROFILE = {
  name: 'Jeyachandran K',
  role: 'Front End Developer',
  status: '2nd-Year Undergraduate Student',
  degree: 'Bachelor of Computer Application',
  college: 'Dwaraka Doss Goverdhan Doss Vaishnav College',
  location: 'Chennai, Tamil Nadu, India',
  phoneDisplay: '+91 91764 74547',
  phoneRaw: '9176474547',
  phoneHref: 'tel:+919176474547',
  email: 'jeyachandran716@gmail.com',
  emailHref: 'mailto:jeyachandran716@gmail.com',
  githubUrl: 'https://github.com/jeyachandran716-gif',
  githubHandle: 'github.com/jeyachandran716-gif',
  linkedinUrl: 'https://www.linkedin.com/in/jeyachandran-k',
  linkedinHandle: 'linkedin.com/in/jeyachandran-k',
  heroImage: '/src/assets/images/hero_developer_workspace_1798442115094.jpg',
  heroImageAlt: 'Minimalist front-end developer desk with a laptop showing a clean web grid layout, linen notebook, and natural morning window light',
  algorithmImage: '/src/assets/images/project_algorithm_visualizer_1798442117223.jpg',
  algorithmImageAlt: 'Minimalist geometric frosted acrylic blocks and matte cobalt blue bars arranged in ascending order on a white grid floor',
} as const;

export const HERO_SUMMARY_ITEMS = [
  { label: 'Role', value: 'Front End Developer' },
  { label: 'Program', value: 'BCA · 2nd Year' },
  { label: 'Institution', value: 'DDGD Vaishnav College' },
  { label: 'Location', value: 'Chennai, India' },
] as const;

export interface SkillGroup {
  index: string;
  title: string;
  icon: 'web' | 'languages' | 'database' | 'cs' | 'analytics' | 'tools';
  skills: string[];
  accent?: boolean;
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    index: '01',
    title: 'Web Development',
    icon: 'web',
    skills: ['HTML5', 'CSS3', 'JavaScript'],
    accent: true,
  },
  {
    index: '02',
    title: 'Programming Languages',
    icon: 'languages',
    skills: ['Python', 'C++', 'Java'],
  },
  {
    index: '03',
    title: 'Database Management',
    icon: 'database',
    skills: ['MySQL', 'SQL'],
  },
  {
    index: '04',
    title: 'Computer Science Fundamentals',
    icon: 'cs',
    skills: ['Data Structures', 'Programming Fundamentals'],
  },
  {
    index: '05',
    title: 'Data Analytics & Visualization',
    icon: 'analytics',
    skills: ['Data Analysis', 'Microsoft Excel', 'Tableau'],
  },
  {
    index: '06',
    title: 'Development Tools',
    icon: 'tools',
    skills: ['Visual Studio Code', 'Git', 'GitHub'],
  },
];

export interface SemesterResult {
  semester: string;
  shortTerm: string;
  longTerm: string;
  gpa: number;
  status: string;
}

export const SEMESTER_RESULTS: SemesterResult[] = [
  {
    semester: 'Semester 1',
    shortTerm: 'NOV 2025',
    longTerm: 'November 2025',
    gpa: 6.15,
    status: 'Completed',
  },
  {
    semester: 'Semester 2',
    shortTerm: 'APR 2026',
    longTerm: 'April 2026',
    gpa: 6.19,
    status: 'Completed',
  },
  {
    semester: 'Semester 3',
    shortTerm: 'NOV 2026',
    longTerm: 'November 2026',
    gpa: 6.08,
    status: 'Completed',
  },
];

export const ACADEMIC_SUMMARY = {
  cgpa: '6.14',
  cgpaLabel: 'Estimated cumulative CGPA / 10',
  semestersCompleted: '3',
  semestersLabel: 'Semesters completed',
  degree: 'Bachelor of Computer Applications (BCA)',
  institution: 'D.G. Vaishnav College, Chennai',
  duration: '2025 – 2028',
} as const;

export const MARQUEE_ITEMS = [
  'Front End Development',
  'HTML5 & CSS3',
  'JavaScript',
  'Python',
  'C++',
  'Java',
  'MySQL',
  'Git & GitHub',
];

export interface CertificateItem {
  index: string;
  title: string;
  issuer: string;
  completedDate: string;
  imageSrc: string;
  imageAlt: string;
  viewUrl: string;
}

export const CERTIFICATES: CertificateItem[] = [
  {
    index: '01',
    title: 'Front End Web Development Essentials',
    issuer: 'Great Learning',
    completedDate: 'March 21, 2026',
    imageSrc: '/assets/aistudio/32123451-e63b-4457-8f97-f78fd20a2c84_0311f3a4.jpeg',
    imageAlt:
      'Great Learning Certificate of Completion presented to Jeyachandran K for Front End Web Development Essentials, completed March 21, 2026',
    viewUrl:
      'https://drive.google.com/file/d/1PbPKCaDd2CG9pR9juygOpU2VW_S3jnqW/view?usp=drivesdk',
  },
];
