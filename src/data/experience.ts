import { Experience } from '@/types';

export interface AdditionalExperience {
  title: string;
  organization: string;
  description: string;
  institutions?: string[];
  dates?: string;
}

export const experience: Experience[] = [
  {
    organization: "Boch Systems Company Limited",
    role: "Software Engineer | Enterprise Solutions & Systems Development",
    startDate: "November 2026",
    endDate: "Present",
    description:
      "Contributing to the research, design, development, and technical implementation of enterprise software solutions, financial technology applications, and business automation systems—spanning software engineering, system architecture, requirements analysis, application integration, and deployment planning.",
    responsibilities: [
      "Research, requirements engineering, architecture design, and development of BOCH EOS, an integrated ERP and Enterprise Information System",
      "Technical research, solution architecture, core banking API integration planning, and monitoring dashboard design for FraudTX",
      "Full-stack software engineering using Python/Django backends, React.js frontends, RESTful APIs, and role-based access control (RBAC)",
      "Preparation of Software Requirements Specification (SRS) documents, technical proposals, system blueprints, and phased development roadmaps",
      "Cloud and on-premises deployment strategy planning using Docker containerization and platforms including Huawei Cloud",
      "Researching self-hosted language models and AI capabilities for document generation, internal knowledge retrieval, and workflow automation"
    ],
    responsibilityGroups: [
      {
        title: "Enterprise Resource Planning (ERP) & EIS Development",
        items: [
          "Participate in research, requirements gathering, system analysis, architecture design, and development of an integrated ERP and Enterprise Information System (EIS) for Boch Systems",
          "Analyse existing organizational workflows and business processes to identify opportunities for automation, operational improvement, and centralized information management",
          "Translate business requirements into technical specifications, Software Requirements Specification (SRS) documents, functional requirements, and implementation plans",
          "Contribute to designing enterprise modules across HR, employee performance, tasks, projects, finance, procurement, inventory, administration, and internal communication",
          "Design role-based dashboards and interfaces tailored to employee and management responsibilities and access privileges",
          "Research and conceptualize AI-powered capabilities for intelligent document generation, internal knowledge management, workflow automation, and decision support",
          "Contribute to a centralized enterprise platform integrating departmental operations with real-time organizational insights"
        ]
      },
      {
        title: "Financial Technology & Fraud Detection (FraudTX)",
        items: [
          "Participate in research, technical design, and development planning of FraudTX, an intelligent financial fraud detection and transaction monitoring solution",
          "Contribute to defining system architecture, functional requirements, technical specifications, and implementation strategies",
          "Explore integration with banking platforms and core banking applications through secure APIs and real-time data exchange mechanisms",
          "Research transaction monitoring architectures, fraud detection workflows, behavioural analysis, anomaly detection, and predictive analytics",
          "Contribute to centralized monitoring dashboards for transaction visibility, fraud alerts, risk assessment, and investigation management",
          "Research secure deployment approaches enabling financial institutions to operate the solution within their own cloud or on-premises infrastructure",
          "Explore containerization, infrastructure automation, and dedicated deployment environments while preserving customer data privacy and infrastructure control"
        ]
      },
      {
        title: "Software Architecture, Backend & Frontend Engineering",
        items: [
          "Participate in designing scalable software architectures for enterprise and financial technology applications",
          "Work with Python-based backend technologies, particularly Django, for application development, business logic, API development, and database-driven systems",
          "Work with React.js for developing responsive, interactive, and user-friendly application interfaces",
          "Research and implement approaches for connecting frontend applications with backend services through RESTful APIs",
          "Consider application security, authentication, authorization, role-based access control (RBAC), data integrity, scalability, and maintainability across the lifecycle",
          "Explore containerization and deployment strategies for delivering applications across different infrastructure environments"
        ]
      },
      {
        title: "Technical Research, Requirements Engineering & Product Development",
        items: [
          "Conduct technical research into emerging technologies, software architectures, enterprise platforms, and financial technology solutions",
          "Evaluate technical and business solution approaches before translating findings into implementable plans",
          "Prepare and consolidate SRS documents, technical proposals, system blueprints, and development roadmaps",
          "Break down complex software solutions into manageable development phases, modules, and implementation milestones",
          "Collaborate with stakeholders to align proposed solutions with organizational and customer requirements",
          "Identify technical dependencies, integration requirements, infrastructure considerations, and implementation challenges"
        ]
      },
      {
        title: "Cloud Infrastructure & Application Deployment",
        items: [
          "Research and develop deployment strategies across public cloud, private cloud, and on-premises environments",
          "Explore deployment options involving Huawei Cloud and other enterprise infrastructure platforms",
          "Investigate Docker-based containerization, environment configuration, application packaging, and infrastructure requirements",
          "Develop deployment documentation and technical implementation guidelines supporting installation, configuration, and maintenance",
          "Explore deployment models allowing financial institutions to run applications within controlled infrastructure without exposing sensitive data"
        ]
      },
      {
        title: "AI Integration & Intelligent Business Automation",
        items: [
          "Research proprietary AI capabilities for integration into Boch Systems' enterprise applications",
          "Explore locally hosted and self-managed language models to reduce dependency on external AI service providers",
          "Identify opportunities to incorporate AI into workflow automation, intelligent reporting, document generation, internal knowledge retrieval, and decision support",
          "Evaluate technical requirements for integrating AI services with enterprise databases, internal documents, and organizational workflows"
        ]
      }
    ],
    keyProjects: [
      {
        name: "Boch Enterprise Operating System (BOCH EOS)",
        description:
          "Research, requirements engineering, architectural planning, and development of an integrated enterprise management platform."
      },
      {
        name: "FraudTX",
        description:
          "Technical research, solution architecture, API integration planning, transaction monitoring, and secure deployment strategy for an intelligent financial fraud detection platform."
      }
    ],
    competencies: [
      "Software Engineering & Application Development",
      "Python & Django Backend Development",
      "React.js Frontend Development",
      "RESTful API Design & Integration",
      "Enterprise Systems Architecture",
      "ERP & Enterprise Information Systems",
      "Financial Technology (FinTech)",
      "Fraud Detection & Transaction Monitoring",
      "Software Requirements Engineering",
      "System Analysis & Design",
      "Database-Driven Application Development",
      "AI Integration & Intelligent Automation",
      "Cloud Infrastructure & Deployment",
      "Docker & Application Containerization",
      "Technical Documentation & Solution Design",
      "Business Process Analysis & Automation"
    ],
    technologies: [
      "Python",
      "Django",
      "React.js",
      "RESTful APIs",
      "ERP / EIS",
      "FinTech / FraudTX",
      "System Architecture",
      "SRS",
      "RBAC",
      "Docker",
      "Huawei Cloud",
      "Self-Hosted AI"
    ],
    category: "Enterprise Systems / FinTech"
  },
  {
    organization: "Xpress Access Data Solutions",
    role: "Full-Stack Developer",
    startDate: "May 2024",
    endDate: "Sept 2026",
    location: "Nigeria",
    description:
      "Built and maintained a production Electronic Health Record (EHR) platform supporting fertility and general medical practices across patient records, clinical workflows, and care coordination.",
    responsibilities: [
      "Full-stack development using Django REST Framework and React",
      "API design and PostgreSQL / NoSQL database architecture and optimization",
      "JWT authentication and role-based access control (RBAC) across doctor, nurse, receptionist, and patient roles",
      "In-app wallet system and payment integration with Paystack"
    ],
    technologies: ["Django", "Python", "React", "PostgreSQL", "NoSQL", "Paystack", "JWT"],
    category: "Healthcare / EHR"
  },
  {
    organization: "Independent — Multiple Clients",
    role: "Freelance & Contract Software Engineer",
    startDate: "Jul 2022",
    endDate: "2026",
    location: "Nigeria",
    description:
      "Consolidated contract and freelance engagements delivering production web platforms, technical leadership, cloud/DevOps infrastructure, payment integrations, frontend engineering, and UI/UX design systems across education, travel/fintech, and client software products.",
    clients: [
      {
        organization: "Flourish Prime Technologies",
        role: "Senior Software Engineer — Contract",
        period: "2025 – 2026",
        summary:
          "Led technical delivery for a Learning Management System (LMS), coordinating developers and designers while implementing Django/React modules, Docker containerization, GitHub Actions CI/CD, AWS, and Cloudflare."
      },
      {
        organization: "Grazconcepts Limited",
        role: "Software Engineer — Contract / Freelance",
        period: "2025 – 2026",
        summary:
          "Served as sole developer for an end-to-end travel and fintech platform—managing requirements gathering, Python/React full-stack engineering, Paystack and Flutterwave integrations, and production deployment."
      },
      {
        organization: "Adutem Innovation",
        role: "Frontend Developer — Contract / Freelance",
        period: "Jan 2024 – Jun 2025",
        summary:
          "Built responsive React and TypeScript user interfaces from product designs, implementing state management and REST API integrations across client applications."
      },
      {
        organization: "Semaver, Inc.",
        role: "UI/UX Designer — Contract",
        period: "Jul 2022 – Dec 2022 · Lagos, Nigeria",
        summary:
          "Delivered user interface design, user experience flows, wireframes, interactive prototypes, and design systems for client web and mobile products using Figma, Adobe XD, and Sketch."
      }
    ],
    responsibilities: [
      "Led senior software engineering, technical delivery coordination, and cross-functional collaboration across developers and designers for an LMS platform",
      "Delivered a travel and fintech reservations platform end-to-end as sole developer—from requirements analysis to production deployment",
      "Integrated Paystack and Flutterwave payment gateways alongside JWT authentication and organization-specific RBAC",
      "Implemented Docker containerization, GitHub Actions CI/CD pipelines, and cloud deployments across AWS, Cloudflare, Render, and Vercel",
      "Developed responsive frontend applications with React and TypeScript, managing application state and API integrations",
      "Designed UI/UX flows, wireframes, interactive prototypes, and design systems using Figma, Adobe XD, and Sketch"
    ],
    technologies: [
      "Python",
      "Django",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Docker",
      "GitHub Actions",
      "AWS",
      "Cloudflare",
      "Paystack",
      "Flutterwave",
      "Render",
      "Vercel",
      "Figma"
    ],
    category: "Contract & Freelance"
  },
  {
    organization: "World Wide Web 2geda Technology Limited",
    role: "Full-Stack Developer",
    startDate: "Jul 2023",
    endDate: "Dec 2023",
    location: "Nigeria",
    description: "Full-stack development for web applications.",
    responsibilities: [
      "Full-stack web development",
      "Backend API development",
      "Frontend implementation",
      "Database design"
    ],
    technologies: ["Python", "Django", "React", "PostgreSQL"],
    category: "Software Development"
  },
  {
    organization: "First Technical University ICT Department",
    role: "Software Engineering Intern",
    startDate: "2021",
    endDate: "2022",
    location: "Nigeria",
    description: "Software engineering internship focused on practical development experience.",
    responsibilities: [
      "Software development",
      "Learning industry best practices",
      "Collaborative development",
      "Code review and testing"
    ],
    technologies: ["Python", "Django", "JavaScript"],
    category: "Education"
  }
];

export const additionalExperience: AdditionalExperience[] = [
  {
    title: "Python & Computer Science Tutor / Mentor",
    organization: "Multiple Institutions",
    description: "Teaching Python programming and computer science concepts to students.",
    institutions: [
      "AppClick ICT Academy",
      "Erudite Group of Schools",
      "Great Messiah International School"
    ],
    dates: "2024 - 2026"
  },
  {
    title: "Google Developer Student Club Web Lead",
    organization: "First Technical University",
    description: "Leading web development initiatives and community events.",
    dates: "2022 - 2023"
  },
  {
    title: "NACOS Leadership",
    organization: "First Technical University",
    description: "Leadership role in Nigeria Association of Computing Students.",
    dates: "2022 - 2023"
  }
];
