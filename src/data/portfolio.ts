/**
 * CENTRALIZED PORTFOLIO CONTENT CONFIGURATION
 * -----------------------------------------
 * Edit this single file to update your identity, experiences, hackathons,
 * projects, skills, curiosity wishlist, selected designs, Instagram, and contact info.
 *
 * Content Accuracy Rules:
 * - Never invent awards, hackathon results, responsibilities, or contact details.
 * - Keep `published: false` on draft items (such as PAH) until real details are ready.
 * - Leave optional URLs or detail strings empty (`""`) until confirmed.
 */

export interface NavLink {
  id: string;
  label: string;
  index: string;
}

export interface ExperienceItem {
  id: string;
  published: boolean;
  organization: string;
  context: string;
  timeframe: string;
  role: string;
  summary: string;
  /** Add verified responsibilities/contributions here. Leave empty while pending. */
  responsibilities: string[];
  location?: string;
}

export interface HackathonItem {
  id: string;
  published: boolean;
  name: string;
  year: string;
  role: string;
  projectName: string;
  description: string;
  /** Optional event photo path inside /public (e.g. "/hackathons/event-01.jpg") */
  photoSrc?: string;
  photoAlt?: string;
  /** Optional certificate image or URL */
  certificateSrc?: string;
  certificateUrl?: string;
}

export interface ProjectItem {
  id: string;
  published: boolean;
  title: string;
  category: string;
  summary: string;
  /** Add your verified role/contribution here. Leave empty while pending. */
  contribution?: string;
  /** Populate with confirmed technologies used (e.g., ["Python", "Django"]) */
  technologies: string[];
  /** e.g., "In progress" — never claim incomplete features are finished */
  status: string;
  /** Set true for CLI/console applications that do not have a web live demo */
  isConsoleApp?: boolean;
  /** Paths to screenshots inside /public */
  screenshots: {
    src: string;
    alt: string;
  }[];
  githubUrl: string;
  liveUrl: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface CuriosityTopic {
  id: string;
  topic: string;
  note?: string;
}

export type DesignCategory =
  | 'All'
  | 'Event Posters'
  | 'Promotional Designs'
  | 'Social Media Graphics'
  | 'Certificates'
  | 'Creative Experiments';

export interface DesignWorkItem {
  id: string;
  published: boolean;
  title: string;
  category: Exclude<DesignCategory, 'All'>;
  year: string;
  /** Supply image path inside /public (e.g., "/designs/poster-01.png") when ready */
  imageSrc: string;
  imageAlt: string;
  context: string;
  toolsUsed?: string[];
}

export interface PortfolioConfig {
  seo: {
    title: string;
    description: string;
    domainPlaceholder: string;
  };
  identity: {
    name: string;
    monogram: string;
    tagline: string;
    roleLine: string;
    identities: string[];
    shortIntro: string;
  };
  navigation: NavLink[];
  about: {
    eyebrow: string;
    headline: string;
    /** Kept strictly concise (2–3 short sentences) */
    sentences: string[];
    editableDetails: {
      label: string;
      value: string;
      published: boolean;
    }[];
  };
  experiences: ExperienceItem[];
  hackathons: HackathonItem[];
  projects: ProjectItem[];
  skills: {
    eyebrow: string;
    heading: string;
    intro: string;
    categories: SkillCategory[];
  };
  curiosity: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    disclaimer: string;
    topics: CuriosityTopic[];
  };
  creativeWork: {
    eyebrow: string;
    heading: string;
    intro: string;
    categories: DesignCategory[];
    items: DesignWorkItem[];
  };
  instagram: {
    eyebrow: string;
    heading: string;
    supportingText: string;
    /** Enter your actual Instagram handle (e.g., "@nirjala.suwal") when ready */
    username: string;
    /** Enter your actual Instagram profile URL when ready */
    profileUrl: string;
    ctaLabel: string;
  };
  contact: {
    eyebrow: string;
    heading: string;
    intro: string;
    /** Enter your real email address here to activate live mailto & copy actions */
    email: string;
    /** Enter your real LinkedIn profile URL here */
    linkedinUrl: string;
    /** Enter your real GitHub profile URL here */
    githubUrl: string;
  };
}

export const portfolioData: PortfolioConfig = {
  seo: {
    title: 'Nirjala Suwal | Personal Portfolio',
    description:
      'Nirjala Suwal — Computer Engineering student, event organizer, hackathon participant, and graphic designer. Exploring technology, bringing ideas to life, and finding my way through everything in between.',
    domainPlaceholder: 'https://nirjalasuwal.com',
  },

  identity: {
    name: 'NIRJALA SUWAL',
    monogram: 'NS',
    tagline: 'HAVE THE AUDACITY TO DO ANYTHING.',
    roleLine: 'Computer Engineering Student · Event Organizer · Graphic Designer',
    identities: [
      'Computer Engineering Student',
      'Event Organizer',
      'Graphic Designer',
      'Hackathon Participant',
      'Technology Enthusiast',
    ],
    shortIntro:
      'Exploring technology, bringing ideas to life, and finding my way through everything in between.',
  },

  navigation: [
    { id: 'home', label: 'Home', index: '00' },
    { id: 'about', label: 'About', index: '01' },
    { id: 'experience', label: 'Experience', index: '02' },
    { id: 'projects', label: 'Projects', index: '03' },
    { id: 'creative-work', label: 'Creative Work', index: '04' },
    { id: 'contact', label: 'Contact', index: '05' },
  ],

  about: {
    eyebrow: '01 // ABOUT',
    headline: 'Engineering curiosity paired with creative execution.',
    sentences: [
      "I'm a Computer Engineering student interested in technology, design, and organizing events.",
      'From writing code and participating in hackathons to coordinating campus initiatives, I enjoy turning ideas into real experiences and learning across disciplines.',
    ],
    editableDetails: [
      {
        label: 'Study',
        value: 'Computer Engineering',
        published: true,
      },
      {
        label: 'Interests',
        value: 'Software · Events · Hackathons · Visual Design',
        published: true,
      },
      {
        label: 'Location',
        value: '',
        published: false,
      },
    ],
  },

  experiences: [
    {
      id: 'nasa-space-apps-2026',
      published: true,
      organization: 'NASA Space Apps Challenge',
      context: 'Bhaktapur 2026',
      timeframe: '2026',
      role: 'Organizing Committee Member',
      summary:
        'Part of the organizing committee for the NASA Space Apps Challenge — Bhaktapur 2026.',
      // Placeholder: add verified responsibilities and contributions here.
      responsibilities: [],
      location: 'Bhaktapur',
    },
    {
      id: 'hult-prize-khwopa',
      published: true,
      organization: 'Hult Prize',
      context: 'Khwopa Engineering College',
      timeframe: 'Organizing Term',
      role: 'Event Management / Organizing Committee',
      summary:
        'Involved in organizing and managing Hult Prize activities at Khwopa Engineering College.',
      // Editable: add confirmed responsibilities only.
      responsibilities: [],
      location: 'Khwopa Engineering College',
    },
    {
      // EDITABLE TEMPLATE: Set `published: true` to add another experience.
      id: 'additional-experience-template',
      published: false,
      organization: 'Organization or Event Name',
      context: 'Program / Chapter',
      timeframe: 'Year',
      role: 'Role',
      summary: 'Concise factual summary.',
      responsibilities: [],
      location: 'Location',
    },
  ],

  hackathons: [
    {
      id: 'hackathon-entry-placeholder',
      published: true,
      name: 'Hackathon Participation — Entry 01',
      year: 'Updating',
      role: 'Participant (Details pending)',
      projectName: 'Project details pending',
      description:
        'Space reserved for hackathon name, role, project built, and optional event photo or certificate.',
      photoSrc: '',
      photoAlt: '',
      certificateSrc: '',
      certificateUrl: '',
    },
    {
      // EDITABLE TEMPLATE: Duplicate and set `published: true` for additional hackathons.
      id: 'hackathon-entry-template',
      published: false,
      name: 'Hackathon Name',
      year: '2026',
      role: 'Participant / Builder',
      projectName: 'Project Name',
      description: 'Short factual description of what you built or worked on.',
      photoSrc: '',
      photoAlt: '',
      certificateSrc: '',
      certificateUrl: '',
    },
  ],

  projects: [
    {
      id: 'student-marketplace',
      published: true,
      title: 'Student Marketplace',
      category: 'Web Application · Learning Project',
      summary:
        'A student-focused marketplace web application built as a Computer Engineering learning project.',
      contribution: '',
      technologies: [],
      status: '',
      screenshots: [],
      githubUrl: '',
      liveUrl: '',
    },
    {
      id: 'student-voice',
      published: true,
      title: 'Student Voice',
      category: 'Web Application · Django / PostgreSQL',
      summary:
        'A Django-based student feedback and complaint management platform designed to help students raise concerns and connect them with relevant departments.',
      // Editable field for your actual contribution/role (left blank until confirmed).
      contribution: '',
      technologies: ['Python', 'Django', 'PostgreSQL', 'HTML', 'CSS', 'Bootstrap 5'],
      status: 'Web Application',
      screenshots: [],
      githubUrl: 'https://github.com/nirjalasuwal/student_voice',
      liveUrl: '',
    },
    {
      id: 'pah',
      published: true,
      title: 'Persona Analyser for Hiring (PAH)',
      category: 'Console Application · C++ / OOP',
      summary:
        'A console application that evaluates personality using the Big Five (OCEAN) model, built using C++, object-oriented programming, and file handling.',
      // Editable field for your actual contribution (left blank until confirmed).
      contribution: '',
      technologies: ['C++', 'OOP', 'File Handling', 'Big Five (OCEAN) Model'],
      status: 'Console Application',
      isConsoleApp: true,
      screenshots: [],
      githubUrl: 'https://github.com/Endurance3000/Persona-Analyser-for-Hiring',
      liveUrl: '',
    },
  ],

  skills: {
    eyebrow: '05 // SKILLS',
    heading: 'Current Toolkit',
    intro: 'Tools and disciplines I currently work with.',
    categories: [
      {
        id: 'technical',
        title: 'Technical',
        subtitle: 'Programming & web fundamentals',
        items: ['HTML', 'CSS', 'JavaScript', 'Python', 'C', 'C++', 'Django', 'Git'],
      },
      {
        id: 'creative',
        title: 'Creative',
        subtitle: 'Secondary design craft',
        items: ['Graphic Design', 'Visual Communication'],
      },
      {
        id: 'organizational',
        title: 'Organizational',
        subtitle: 'Events & collaboration',
        items: ['Event Planning', 'Communication', 'Teamwork', 'Organization', 'Notion'],
      },
    ],
  },

  curiosity: {
    eyebrow: '06 // LEARNING WISHLIST',
    heading: "Things I'm Curious About.",
    subtitle: 'Currently on My Learning Wishlist',
    disclaimer:
      'Topics I want to explore next—distinct from the skills I already practice.',
    topics: [
      { id: 'cybersecurity', topic: 'Cybersecurity' },
      { id: 'apis', topic: 'APIs and API Integration' },
      { id: 'cloud', topic: 'Cloud Computing' },
      { id: 'ai', topic: 'Artificial Intelligence' },
      { id: 'networking', topic: 'Networking' },
      { id: 'backend', topic: 'Backend Development' },
      { id: 'devops', topic: 'DevOps' },
    ],
  },

  creativeWork: {
    eyebrow: '07 // CREATIVE SIDE',
    heading: 'Selected Graphic Work',
    intro:
      'A compact space for occasional posters, promotional visuals, social graphics, certificates, and experiments.',
    categories: [
      'All',
      'Event Posters',
      'Promotional Designs',
      'Social Media Graphics',
      'Certificates',
      'Creative Experiments',
    ],
    items: [
      {
        id: 'design-posters',
        published: true,
        title: 'Event Posters',
        category: 'Event Posters',
        year: 'Slot 01',
        imageSrc: '',
        imageAlt: 'Event poster placeholder frame',
        context: 'Optional showcase slot for campus and event posters.',
      },
      {
        id: 'design-promo',
        published: true,
        title: 'Promotional Designs',
        category: 'Promotional Designs',
        year: 'Slot 02',
        imageSrc: '',
        imageAlt: 'Promotional design placeholder frame',
        context: 'Optional showcase slot for announcements and outreach visuals.',
      },
      {
        id: 'design-social',
        published: true,
        title: 'Social Media Graphics',
        category: 'Social Media Graphics',
        year: 'Slot 03',
        imageSrc: '',
        imageAlt: 'Social media graphic placeholder frame',
        context: 'Optional showcase slot for digital campaign graphics.',
      },
      {
        id: 'design-certificates',
        published: true,
        title: 'Certificates & Experiments',
        category: 'Certificates',
        year: 'Slot 04',
        imageSrc: '',
        imageAlt: 'Certificates and creative experiments placeholder frame',
        context: 'Optional showcase slot for certificates and layout studies.',
      },
    ],
  },

  instagram: {
    eyebrow: 'OFF THE RECORD',
    heading: "I'm literally cooking on Instagram.",
    supportingText: 'A little more of my world, beyond this website.',
    username: '@who_caress5',
    profileUrl: 'https://www.instagram.com/who_caress5/',
    ctaLabel: 'Find me on Instagram',
  },

  contact: {
    eyebrow: '08 // CONTACT & SOCIALS',
    heading: "Let's connect.",
    intro: 'Open to engineering conversations, collaborations, and events.',
    email: 'nirjalasuwal7@gmail.com',
    linkedinUrl: 'https://www.linkedin.com/in/nirjala-suwal-65b4493b0/',
    githubUrl: 'https://github.com/nirjalasuwal',
  },
};
