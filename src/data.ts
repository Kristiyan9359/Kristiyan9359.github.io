export const profile = {
  name: 'Kristiyan Kamboshev',
  role: 'Junior C# / .NET Developer',
  headline: 'I build backend-focused web applications with .NET.',
  intro:
    'I work with C#, ASP.NET Core MVC, Entity Framework Core and SQL Server. I care about clear business logic, secure authorization, reliable data access and tests that protect important behaviour. I have also completed DevOps, Containers and Cloud training, gaining knowledge of containerization, Linux, infrastructure as code and monitoring.',
  location: 'Bulgaria',
  links: {
    github: 'https://github.com/Kristiyan9359',
    linkedin: 'https://www.linkedin.com/in/kamboshev/',
  },
}

export type Preview = { type: 'image'; src: string; alt: string; fit?: 'cover' | 'contain' }

export type Project = {
  name: string
  tagline: string
  description: string
  highlights?: string[]
  tags: string[]
  repo: string
  demo?: string
  featured?: boolean
  preview: Preview
}

export const projects: Project[] = [
  {
    name: 'KiddoCare',
    tagline: 'Kindergarten management platform',
    description:
      'A role-based kindergarten management web application built with ASP.NET Core MVC and .NET 10. It models real workflows for administrators, teachers and parents instead of stopping at basic CRUD.',
    highlights: [
      'ASP.NET Core Identity with role-based access and business-level authorization',
      'Child profiles, attendance, daily care reports and protected document handling',
      'Real-time messaging with SignalR, events, announcements and consent workflows',
      'Layered service architecture, search, filtering, pagination and unit/integration tests',
    ],
    tags: ['C#', '.NET 10', 'ASP.NET Core MVC', 'EF Core', 'SQL Server', 'Identity', 'SignalR', 'Testing'],
    repo: 'https://github.com/Kristiyan9359/KiddoCare',
    featured: true,
    preview: { type: 'image', src: '/projects/kiddocare.jpg', alt: 'Screenshot of KiddoCare privacy and data protection page' },
  },
  {
    name: 'BookLibrary',
    tagline: '.NET learning project',
    description:
      'A personal project from my C#/.NET practice. The repository showcases another step in my development journey alongside my larger ASP.NET Core application.',
    tags: ['C#', '.NET', 'Git', 'GitHub'],
    repo: 'https://github.com/Kristiyan9359/BookLibrary',
    preview: { type: 'image', src: '/projects/booklibrary.jpg', alt: 'Screenshot of the BookLibrary books catalogue with search and filters' },
  },
  {
    name: 'SoftUni Learning Journey',
    tagline: 'Exercises and course projects',
    description:
      'A collection of programming exercises and practical work from my SoftUni training, covering C#, object-oriented programming, databases, Entity Framework Core and web development.',
    tags: ['C#', 'OOP', 'SQL', 'EF Core', 'ASP.NET Core'],
    repo: 'https://github.com/Kristiyan9359/SoftUni',
    preview: { type: 'image', src: '/projects/softuni.svg', alt: 'SoftUni learning repository preview illustration' },
  },
]

export const coreStack = [
  { name: 'C#', icon: 'csharp' },
  { name: '.NET', icon: 'dotnetcore' },
  { name: 'SQL Server', icon: 'microsoftsqlserver' },
  { name: 'Git', icon: 'git' },
  { name: 'GitHub Actions', icon: 'githubactions' },
  { name: 'Docker', icon: 'docker' },
]

export const skills: { group: string; items: string[] }[] = [
  { group: 'Backend', items: ['C#', 'ASP.NET Core MVC', 'Entity Framework Core', 'REST APIs', 'Business logic'] },
  { group: 'Data & quality', items: ['SQL Server', 'Data modelling', 'Authentication', 'Authorization', 'Unit testing', 'Integration testing'] },
  { group: 'DevOps, containers & cloud', items: ['Docker', 'Linux / Ubuntu', 'Terraform', 'Jenkins', 'Prometheus', 'Grafana', 'Git', 'GitHub Actions', 'CI/CD fundamentals'] },
]

export const focusAreas = [
  {
    title: 'Backend development',
    description: 'Building ASP.NET Core applications with clear responsibilities, service layers and maintainable business rules.',
    tags: ['C#', 'ASP.NET Core', 'MVC'],
  },
  {
    title: 'Data access',
    description: 'Working with relational data, Entity Framework Core, SQL Server, queries and data relationships.',
    tags: ['EF Core', 'SQL Server'],
  },
  {
    title: 'Security & testing',
    description: 'Enforcing authorization at the business level and protecting important behaviour with automated tests.',
    tags: ['Identity', 'Authorization', 'xUnit'],
  },
  {
    title: 'DevOps, containers & cloud',
    description: 'Completed DevOps, Containers and Cloud training covering Docker containerization, Linux system fundamentals, infrastructure as code with Terraform, and monitoring with Prometheus and Grafana.',
    tags: ['Docker', 'Linux / Ubuntu', 'Terraform', 'Prometheus', 'Grafana'],
  },
]

export const education = [
  {
    school: 'Software University (SoftUni)',
    degree: 'C# and .NET development pathway — graduated with distinction and received diploma',
    period: 'Completed',
    achievement: 'Graduated with distinction',
  },
  {
    school: 'DevOps, Containers and Cloud',
    degree: 'Completed training in Docker, Linux, Terraform, Prometheus and Grafana',
    period: 'Completed',
  },
]

export const certificates: {
  title: string
  issued: string
  url: string
}[] = [
  {
    title: 'Programming Basics with C#',
    issued: 'Oct 2024',
    url: 'https://softuni.bg/certificates/details/227237/76513692',
  },
  {
    title: 'Programming Fundamentals with C#',
    issued: 'Mar 2025',
    url: 'https://softuni.bg/certificates/details/239897/e551f9f7',
  },
  {
    title: 'C# Advanced',
    issued: 'Jun 2025',
    url: 'https://softuni.bg/certificates/details/245108/f6e3f0f0',
  },
  {
    title: 'C# OOP',
    issued: 'Aug 2025',
    url: 'https://softuni.bg/certificates/details/248362/cb76c10c',
  },
  {
    title: 'MS SQL',
    issued: 'Oct 2025',
    url: 'https://softuni.bg/certificates/details/250882/25e66b1b',
  },
  {
    title: 'Entity Framework Core',
    issued: 'Dec 2025',
    url: 'https://softuni.bg/certificates/details/253692/a1159644',
  },
  {
    title: 'ASP.NET Fundamentals',
    issued: 'Mar 2026',
    url: 'https://softuni.bg/certificates/details/257918/8b418d73',
  },
  {
    title: 'ASP.NET Advanced',
    issued: 'Apr 2026',
    url: 'https://softuni.bg/certificates/details/260008/4bbbc281',
  },
  {
    title: 'HTML & CSS',
    issued: 'Jul 2026',
    url: 'https://softuni.bg/certificates/details/262739/f65e9620',
  },
  {
    title: 'JS FrontEnd',
    issued: 'Aug 2026',
    url: 'https://softuni.bg/certificates/details/264656/681f6530',
  },
  {
    title: 'Software Engineering and DevOps',
    issued: 'Oct 2026',
    url: 'https://softuni.bg/certificates/details/266646/6f5b0650',
  },
  {
    title: 'Containers and Cloud',
    issued: 'Dec 2026',
    url: 'https://softuni.bg/certificates/details/268623/d04ad80f',
  },
]
