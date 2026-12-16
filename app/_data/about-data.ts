import {
  Mail,
  Phone,
  FileBox,
  GraduationCap,
  Folder,
  type LucideIcon,
} from "lucide-react";

type SidebarItem = {
  title: string;
  path: string;
  icon: LucideIcon;
  color?: string;
  items?: SidebarItem[];
};

export const sidebarSections: {
  title: string;
  value: string;
  isContact?: boolean;
  items: (SidebarItem & { label?: string; href?: string })[];
}[] = [
  {
    title: "about hichem",
    value: "personal-info",
    items: [
      {
        title: "about me",
        path: "/about/bio",
        icon: FileBox,
        color: "text-gray-400",
      },
      {
        title: "experience",
        path: "/about/experience",
        icon: Folder,
        color: "text-red-400",
        items: [
          { title: "GETS", path: "/about/experience/gets", icon: FileBox },
          { title: "CEED Tunisia", path: "/about/experience/ceed", icon: FileBox },
          { title: "Biomediqa", path: "/about/experience/biomediqa", icon: FileBox },
          { title: "Tac-Tic", path: "/about/experience/tac-tic", icon: FileBox },
          { title: "ARSII", path: "/about/experience/arsii", icon: FileBox },
          { title: "Zitouna Bank", path: "/about/experience/zitouna", icon: FileBox },
        ],
      },
      {
        title: "education",
        path: "/about/education",
        icon: Folder,
        color: "text-blue-400",
        items: [
          {
            title: "unige (STRATEGOS)",
            path: "/about/education/unige",
            icon: GraduationCap,
          },
          {
            title: "ihec-carthage",
            path: "/about/education/ihec",
            icon: GraduationCap,
          },
        ],
      },
      {
        title: "interests",
        path: "/about/interests",
        icon: FileBox,
        color: "text-gray-400",
      },
    ],
  },
  {
    title: "contacts",
    value: "contacts",
    isContact: true,
    items: [
      {
        title: "email",
        label: "bahri.hichem50@gmail.com",
        path: "",
        href: "mailto:bahri.hichem50@gmail.com",
        icon: Mail,
      },
      {
        title: "phone",
        label: "+39 351 480 1710",
        path: "",
        href: "tel:+393514801710",
        icon: Phone,
      },
    ],
  },
];

type Content = {
  language: string;
  content: string;
};

// Every entry is plain Markdown: the About page shows it as readable text,
// and the AI assistant reads the same text as its knowledge about me.
const contentMap: Record<string, Content> = {
  bio: {
    language: "markdown",
    content: `# Hi, I'm Hichem

I'm a **data engineer** based in Genova, Italy. I started in business intelligence and ended up building the systems that turn messy company data into decisions.

## At a glance

- **Now:** MSc in Engineering Technology for Strategy and Security at the University of Genova, on a MAECI scholarship
- **Before:** MSc in Big Data & E-commerce at IHEC Carthage
- **Experience:** six internships in data engineering, business analysis and machine learning
- **Languages:** Arabic, French, English and Italian
- **Looking for:** a six-month master's thesis internship from January 2027

## My path so far

- **2022** · First internship: financial data analysis at Zitouna Bank
- **2023** · First machine-learning model, at ARSII
- **2024** · First dashboards used by a whole company, at Tac-Tic
- **2025** · Brought 25+ data sources into one dashboard at CEED, then moved to Genova for a second master's
- **2026** · Built SupplyScope, an AI analytics platform, as my master's thesis

> Short on time? Ask the AI assistant on this page. It has read my CV and my projects.`,
  },

  interests: {
    language: "markdown",
    content: `# Interests

## At work

The question behind most of my projects: how do you get a machine to answer a business question correctly?

- AI assistants that query company databases, and the safeguards around them
- Optimisation: turning a decision such as "which supplier should win this tender?" into a problem a computer can solve
- Dashboards people actually open

## Away from the screen

- **Chess**
- **Debate and international affairs:** I was vice-president of my university's Model United Nations and won a Best Delegate award
- **Swimming**
- **Volunteering:** two years as brand manager at AIESEC`,
  },

  "education/unige": {
    language: "markdown",
    content: `# University of Genova

**MSc in Engineering Technology for Strategy and Security (STRATEGOS)**
2025 to September 2027 (expected) · MAECI scholarship from the Italian Ministry of Foreign Affairs

My second master's, this time on the engineering side.

## Main courses

- Modelling and Design of Complex Systems
- Operations Research for Strategic Decisions
- Advanced Methods of Monitoring and Design of Systems
- Computational Intelligence
- Applied Reinforcement Learning and Strategic Programs
- Strategic Business Management

## What's next

An internship and my master's thesis in the second semester, from January 2027, in data engineering, AI engineering or analytics.`,
  },

  "education/ihec": {
    language: "markdown",
    content: `# IHEC Carthage

Five years in Tunis: a bachelor's in business intelligence, then a master's in big data.

## MSc in Big Data & E-commerce

2024 to 2026 · Thesis: **SupplyScope**, an AI platform that lets supply-chain teams question their data in plain language. You can read the full story on the Projects page.

## Bachelor's degree in Business Intelligence

2021 to 2024 · Final-year project: a monitoring and decision-support platform for a consulting firm, **Tac-Tic Consulting**. Also on the Projects page.`,
  },

  education: {
    language: "markdown",
    content: `# Education

Select a sub-category from the education folder on the left:

- [University of Genova](/about/education/unige): MSc in Engineering Technology for Strategy and Security
- [IHEC Carthage](/about/education/ihec): MSc in Big Data & E-commerce, and a bachelor's in Business Intelligence`,
  },

  experience: {
    language: "markdown",
    content: `# Experience

Select a sub-category from the experience folder on the left:

- [GETS](/about/experience/gets): AI and data engineering intern, 2026
- [CEED Tunisia](/about/experience/ceed): business analysis intern, 2025
- [Biomediqa](/about/experience/biomediqa): business analysis intern, 2024 to 2025
- [Tac-Tic](/about/experience/tac-tic): business intelligence and web development intern, 2024
- [ARSII](/about/experience/arsii): machine learning intern, 2023
- [Zitouna Bank](/about/experience/zitouna): data analysis intern, 2022`,
  },

  "experience/gets": {
    language: "markdown",
    content: `# GETS

**AI and data engineering intern (master's thesis)**
March to September 2026 · Remote from Genova · Global Engineering for Technical Services, Sfax

GETS is an engineering contractor in oil and gas. It buys materials in Tunisia and builds on sites in Libya, so every late delivery is expensive.

## What I built

**SupplyScope**: a platform where buyers ask a question in plain language and get a chart back, instead of waiting for someone who knows the database.

- An AI assistant that turns a question into a safe, read-only database query and corrects its own mistakes
- Dashboards that refresh by themselves when the company's data changes
- Models that predict which deliveries are at risk of being late, and where prices are heading
- Automatic alerts, a supplier recommender, and an optimiser that proposes how to award a tender

## Results

- **95.3%** of questions answered correctly on a 43-question test
- **133** automated tests
- Delivered in **5** sprints, working with the supply-chain and tendering teams

**Tools:** Python, PostgreSQL, LangChain, scikit-learn, PuLP, Flask, Power BI`,
  },

  "experience/ceed": {
    language: "markdown",
    content: `# CEED Tunisia

**Business analysis intern**
May to August 2025 · Tunis

An entrepreneurship programme with its data in more than 25 places and a monthly report built by hand.

## What I did

- Built a pipeline that collects and cleans data from 25+ sources (Excel exports, forms, CRM extracts) into one reporting model
- Designed a Power BI dashboard of the programme's key indicators

## Result

Manual monthly reporting was replaced by a live view that leadership uses for decisions.

**Tools:** Python, pandas, Power BI`,
  },

  "experience/biomediqa": {
    language: "markdown",
    content: `# Biomediqa

**Business analysis intern**
September 2024 to February 2025 · Tunis

The company was replacing its management software (ERP). My job was to find out what the business really needed before anyone wrote code.

## What I did

- Ran gap-analysis workshops with key stakeholders
- Wrote the functional requirements for the new system
- Mapped current and future processes as BPMN diagrams
- Presented the designs to stakeholders and reworked them until they were validated`,
  },

  "experience/tac-tic": {
    language: "markdown",
    content: `# Tac-Tic

**Business intelligence and web development intern**
January to June 2024 · Tunis

The first time my dashboards were used by people other than me.

## What I delivered

- Metabase as the company's open-source reporting tool, with all departmental data in one place
- A web portal where each employee sees live dashboards for their own department

The full story is on the Projects page, under **Tac-Tic Consulting**.

**Tools:** Metabase, PostgreSQL, Python, Flask`,
  },

  "experience/arsii": {
    language: "markdown",
    content: `# ARSII

**Machine learning intern**
July to August 2023 · Sousse · Association for Scientific Research and Innovation in Informatics

A research association, clinical data, and my first real machine-learning model.

## What I did

- Built and tuned a model that predicts liver cancer from clinical data
- Worked with researchers to clean and validate the medical datasets, so the model learned from data it could trust`,
  },

  "experience/zitouna": {
    language: "markdown",
    content: `# Zitouna Bank

**Data analysis intern**
July to September 2022 · Tunis

Where it started: Excel, financial statements and loan files.

## What I did

- Analysed financial data to support loan evaluations
- Reviewed financial statements
- Suggested improvements to customer service based on the data`,
  },
};

export const mainContent = contentMap;
