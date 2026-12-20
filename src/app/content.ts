export interface Profile {
  name: string;
  headline: string;
  location: string;
  intro: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface Project {
  name: string;
  description: string;
  /** The hardest or most telling part of the build. */
  highlight?: string;
  stack: string[];
  /** Omitted when there is no public repo. */
  url?: string;
}

export interface ProjectGroup {
  title: string;
  projects: Project[];
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  /** A string, or a bullet with sub-bullets. */
  highlights: (string | { text: string; items: string[] })[];
}

export interface Education {
  school: string;
  degree: string;
  period: string;
}

export interface Certification {
  title: string;
  issuer: string;
  period: string;
  note: string;
}

export interface Links {
  github: string;
  linkedin: string;
  email: string;
}

export const profile: Profile = {
  name: 'Saleh Abuhussein',
  headline: 'Full-stack developer, Angular and .NET',
  location: 'Amman, Jordan',
  intro:
    'I have spent 3+ years at Motory, a high-traffic Saudi automotive marketplace, building customer-facing web apps. I was one of four developers who rebuilt its jQuery platform in Angular, and I own features from refinement through release and production verification.',
};

export const copy = {
  netClaim: 'Angular in production at Motory since 2023, plus ASP.NET Core APIs on SQL Server databases I design by hand.',
  aboutLead: 'I build Angular apps for Motory, a high-traffic Saudi automotive marketplace, and I like owning the whole path from database table to rendered page.',
  aboutBody: 'At Motory I work in Angular, TypeScript, RxJS and Signals, and I have built REST endpoints in PHP with Yii2. On my own projects I build back ends in C#, ASP.NET Core and SQL Server.',
  languages: 'I speak Arabic natively and work in English.',
  contactTitle: "Hiring for Angular or full-stack .NET? Let's talk.",
};

export const education: Education = {
  school: 'Al-Balqa Applied University, Jordan',
  degree: 'Bachelor of Computer Engineering',
  period: '2018 to 2023',
};

export const certifications: Certification[] = [
  {
    title: 'Software Engineering Track',
    issuer: 'Programming Advices',
    period: '2023 to 2026',
    note: 'OOP, data structures, algorithms and problem solving (levels 2 to 6), databases and T-SQL, REST APIs, and API security with JWT, roles and policies.',
  },
  {
    title: 'ACPC Collegiate Programming Championship',
    issuer: 'Africa & Arab Collegiate Programming Championship',
    period: '2019 and 2020',
    note: 'Competed twice, solving timed algorithmic problems in C++.',
  },
  {
    title: 'Angular SSR In Depth',
    issuer: 'Udemy',
    period: 'Sep 2025',
    note: 'Server-side rendering for SEO and performance in Angular apps.',
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: 'Frontend',
    items: [
      'Angular 19-22', 'TypeScript', 'JavaScript (ES6+)', 'RxJS', 'Angular Signals', 'Angular Material', 'SSR',
      'HTTP interceptors & route guards', 'HTML5', 'CSS3', 'SCSS / Sass', 'Bootstrap', 'Responsive design',
      'Multilingual & RTL', 'Core Web Vitals', 'Figma to implementation',
    ],
  },
  {
    title: 'Back end',
    items: [
      'C#', '.NET', 'ASP.NET Core Web API', '.NET Framework', 'PHP', 'Yii2', 'REST API design', 'JWT authentication',
      'Role & policy-based authorization', 'OOP', 'Clean code',
    ],
  },
  {
    title: 'Databases',
    items: ['SQL Server', 'T-SQL', 'MySQL', 'Relational database design', 'Firebase Realtime Database'],
  },
  {
    title: 'Testing, tools and practices',
    items: [
      'Jasmine', 'Karma', 'Vitest', 'Debugging', 'Git', 'GitHub', 'Bitbucket', 'Jenkins', 'CI/CD', 'Visual Studio',
      'VS Code', 'Jira', 'Confluence', 'Agile / Scrum', 'Code review',
    ],
  },
];

const gh = (repo: string) => `https://github.com/SalehAbuhussein/${repo}`;

export const projectGroups: ProjectGroup[] = [
  {
    title: 'Full-stack',
    projects: [
      {
        name: 'Clinic-Management-System',
        url: gh('Clinic-Management-System'),
        description:
          'In progress, built solo. Appointments, patient files and visit records for a small clinic, with separate views for reception, doctors and admins.',
        highlight:
          'Hand-written SQL with no ORM, JWT auth with rotating refresh tokens, and unique indexes so a double check-in returns a 409 instead of a duplicate row.',
        stack: ['Angular', 'Signals', 'Material 3', 'ASP.NET Core 8', 'ADO.NET', 'SQL Server', 'JWT'],
      },
    ],
  },
  {
    title: 'Desktop business apps',
    projects: [
      {
        name: 'Car-Rental-System',
        url: gh('Car-Rental-System'),
        description: 'Vehicles, customers, rentals and payments for a car rental office.',
        highlight: 'Rental workflow with deposits, extensions, returns and refunds, with vehicle availability updated automatically.',
        stack: ['C#', '.NET Framework', 'WinForms', 'SQL Server'],
      },
      {
        name: 'Cafe-POS',
        url: gh('Cafe-POS'),
        description: 'Point of sale for a cafe: orders, inventory and a daily sales dashboard.',
        highlight: 'Full and partial refunds and owner and cashier roles, on a database schema I designed.',
        stack: ['C#', '.NET Framework', 'WinForms', 'SQL Server'],
      },
      {
        name: 'DVLD',
        description:
          'Driving license management: applicant records, license issuance and renewal workflows.',
        stack: ['C#', '.NET Framework', 'SQL Server'],
      },
    ],
  },
  {
    title: 'Frontend',
    projects: [
      {
        name: 'Frontend Mentor challenges',
        description: 'Responsive, pixel-accurate UIs built from professional design specs. Ongoing.',
        stack: ['HTML5', 'CSS / SCSS', 'JavaScript', 'Angular'],
      },
    ],
  },
];

export const experience: Experience[] = [
  {
    role: 'Frontend Developer',
    company: 'Motory (Abdul Latif Jameel Technology, KSA), Amman, Jordan',
    period: 'Jul 2023 to present',
    highlights: [
      {
        text: 'Motory',
        items: [
          'Rebuilt the legacy jQuery platform in Angular as part of a team of four.',
          'Built core customer-facing products with responsive SCSS layouts.',
          'Connected them to the back-end REST APIs with JWT authentication, role-based access, route guards and HTTP interceptors.',
          'Built the multi-criteria filtering system that several features now share, and the New Cars listing and search pages that run on it. A new feature plugs into it instead of writing its own filters.',
        ],
      },
      {
        text: 'Mazad, car auction platform',
        items: [
          'Built nearly all of it, including the auction listing with filters and the auction details page.',
          'Learned Firebase Realtime Database to make auction data update live.',
          'On my own initiative, cut image payload on the landing page by 80% with priority hints, lazy loading and technical SEO, which improved LCP.',
        ],
      },
      'Built REST API endpoints in PHP with Yii2, working directly with the mobile team and business stakeholders on requirements and integration.',
      'Own features from refinement through Jenkins CI/CD release and production verification. Debug cross-module defects, write unit tests with Jasmine, Karma and Vitest, and review code with designers, QA and back-end developers.',
      'Onboard and mentor new developers and interns, and introduced Angular Signals to the frontend team through internal knowledge-sharing sessions.',
    ],
  },
];

export const links: Links = {
  github: 'https://github.com/SalehAbuhussein',
  linkedin: 'https://www.linkedin.com/in/saleh-abuhussein/',
  email: 'salehabuhussein2@gmail.com',
};
