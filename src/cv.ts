// All CV content lives here. Edit this file to update the site.

export interface Job {
  title: string;
  company: string;
  location?: string;
  period: string;
  summary: string;
  highlights: string[];
  tech?: string[];
}

export interface Study {
  degree: string;
  school: string;
  period: string;
  note: string;
}

export interface Cv {
  name: string;
  role: string;
  profile: string[];
  email: string;
  portfolio: { label: string; url: string };
  location: string[];
  skills: { group: string; items: string[] }[];
  experience: Job[];
  education: Study[];
}

export const cv: Cv = {
  name: "Rasa Salakij",
  role: "Software Engineer / UX\u2011UI Designer", // \u2011 is a non-breaking hyphen
  profile: [
    "Experienced Software Engineer and UX/UI Designer.",
    "Close to five years of experience in software engineering and another seven years from the creative industry. Familiar with the design process, from problem definition and concept development to product testing and delivery (CI/CD).",
  ],
  email: "yaorasa@gmail.com",
  portfolio: {
    label: "behance.net/rasasalakij",
    url: "https://www.behance.net/rasasalakij",
  },
  location: [
    "Based in Dunedin, New Zealand",
    "Experienced in working remotely",
    "New Zealand citizen",
  ],
  skills: [
    { group: "Development", items: ["TypeScript", "React", "Vue 3", "HTML/CSS", "Java", "C++"] },
    { group: "Workflow", items: ["Git", "Agile"] },
    { group: "Design", items: ["Figma", "Adobe Illustrator", "Adobe Photoshop"] },
  ],
  experience: [
    {
      title: "Software Engineer / Design Engineer",
      company: "Ripple Ltd.",
      location: "Dunedin, NZ",
      period: "October 2024 – December 2026",
      summary: "UI/UX-focused front-end engineer bridging design and web application development.",
      highlights: [
        "Led front-end development and UI implementation across core SaaS features using Vue 3, TypeScript, HTML, SCSS and Firebase.",
        "Designed and built reusable UI components and scalable design systems to ensure consistency, usability and maintainability.",
        "Led UI/UX design and front-end development for Ripple and its sub-brand, Radley, across marketing websites and web applications.",
        "Applied AI workflows and automation to streamline development and improve efficiency.",
        "Collaborated with product stakeholders to define requirements, refine user experiences and deliver features within tight release cycles.",
        "Established front-end standards and development workflows to improve code quality and design consistency.",
      ],
    },
    {
      title: "Software Engineer",
      company: "ADInstruments",
      location: "Dunedin, NZ",
      period: "November 2021 – July 2024",
      summary: "Developed and improved scientific software for data acquisition and data analysis.",
      highlights: [
        "Created high-quality software and automated tests as part of an Agile team.",
        "Created software prototypes and UI designs, and explored potential solutions to customer problems and technical challenges.",
        "Worked on LabChart Lightning, mostly written in TypeScript and React with a C++ backend.",
        "Led development in several projects, including redesigning and implementing a new UI to configure settings within space constraints for a better user experience.",
      ],
      tech: ["TypeScript", "React", "HTML/CSS", "C++", "Git", "Figma"],
    },
    {
      title: "Visual Designer",
      company: "TenX Pte. Ltd.",
      location: "Singapore",
      period: "July 2017 – July 2020",
      summary: "Designed branding and marketing materials for a FinTech startup.",
      highlights: [
        "Created infographics to communicate with users on social media, forums, the company website and the in-app interface.",
        "Developed and maintained high-quality branding to ensure consistency across marketing, product, R&D, HR and design teams.",
        "Worked in a team with fellow designers, developers and marketers.",
      ],
    },
    {
      title: "Digital Graphic Designer",
      company: "Freelance",
      period: "July 2015 – July 2017",
      summary:
        "Developed promotional assets for various projects, including digital marketing artwork, educational game design and branding design.",
      highlights: [
        "Coordinated among clients, programmers and other designers.",
        "Provided consulting for design-related projects.",
      ],
    },
  ],
  education: [
    {
      degree: "Diploma for Graduates in ICT",
      school: "University of Otago, New Zealand",
      period: "July 2020 – December 2021",
      note: "Specialised in website and system development.",
    },
    {
      degree: "Master of Philosophy, Design Research",
      school: "Chiba University, Japan",
      period: "April 2010 – March 2012",
      note: "Design research focusing on Asian lifestyle and interactive design.",
    },
    {
      degree: "Bachelor of Industrial Design, Graphic Design",
      school: "Chulalongkorn University, Thailand",
      period: "June 2003 – March 2009",
      note: "Main interests: illustration and motion graphics.",
    },
  ],
};
