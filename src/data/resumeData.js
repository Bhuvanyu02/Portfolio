/**
 * resumeData.js
 * Single source of truth extracted from Bhuvanyu Guru's resume.
 * Do NOT add information not present in the resume.
 */

export const personal = {
  name: 'Bhuvanyu Guru',
  title: 'QA Automation Engineer | SDET',
  location: 'Chandigarh, India',
  email: 'guru.bhuvanyu02@gmail.com',
  github: 'https://github.com/bhuvanyu02',
  linkedin: 'https://www.linkedin.com/in/bhuvanyu02',
  phone: '+91 9914001050',
}

export const summary = [
  `QA Automation Engineer (SDET) with hands-on Test Automation and Quality Assurance experience since 2023 (intern through full-time conversion), designing and maintaining Playwright and Cypress automation frameworks for Agile web applications.`,
  `Built Page Object Model and data-driven test suites that lifted regression test coverage by 40% and cut manual data validation effort by 92%, sustaining a 99% regression pass rate across the SDLC. Integrated scripted test suites into GitHub Actions CI/CD pipelines to run on every deployment, and validated REST APIs with Postman and Java to protect data integrity across MySQL and PostgreSQL. Skilled in identifying application weaknesses, writing automation scripts, troubleshooting failures, and producing clear test reports — with strong analytical skills and attention to detail.`,
]

// Headline impact numbers (from the resume)
export const impactStats = [
  { value: '200+', label: 'Automated Test Scenarios' },
  { value: '40%', label: 'Increase in Test Coverage' },
  { value: '92%', label: 'Less Manual Validation Time' },
  { value: '99%', label: 'Regression Pass Rate' },
]

export const skills = [
  {
    category: 'Automation Frameworks',
    items: ['Playwright', 'Cypress', 'Selenium (familiar)', 'Cucumber (BDD/Gherkin)', 'Page Object Model', 'Data-Driven Framework Design', 'Cross-Browser Testing'],
  },
  {
    category: 'Languages',
    items: ['Java', 'JavaScript', 'C++'],
  },
  {
    category: 'API & Performance Testing',
    items: ['Postman', 'REST API Validation', 'JMeter (Load/Performance Testing)'],
  },
  {
    category: 'CI/CD & DevOps',
    items: ['GitHub Actions', 'Git', 'Docker', 'Kubernetes', 'Red Hat OpenShift'],
  },
  {
    category: 'Databases',
    items: ['MySQL', 'PostgreSQL', 'SQL'],
  },
  {
    category: 'Testing Methodologies',
    items: ['Agile/Scrum', 'SDLC/STLC', 'Manual Testing (Black-box/White-box)', 'Test Case Design', 'Defect Tracking', 'Test Documentation'],
  },
  {
    category: 'Core Competencies',
    items: ['Analytical Problem-Solving', 'Root-Cause Analysis', 'Attention to Detail', 'Cross-Functional Collaboration', 'Verbal & Written Communication'],
  },
]

export const experience = [
  {
    company: 'Beehyv Software Solutions',
    location: 'Gurugram, India',
    roles: [
      {
        title: 'Software Development Engineer in Test (SDET)',
        period: 'Aug 2024 – Present',
        bullets: [
          'Designed and maintained a Playwright/JavaScript automation framework using Page Object Model and data-driven design, and wrote Cucumber/Gherkin BDD scenarios for stakeholder-readable coverage — growing regression coverage from manual-only to 200+ scripted scenarios and raising overall test coverage by 40%.',
          'Integrated the automation suite into GitHub Actions so the full regression pack of 200+ test scenarios runs automatically on every post-deployment trigger — daily across active sprints — shortening release sign-off time.',
          'Built REST API test coverage in Postman and Java across multiple backend services, validating data integrity across MySQL and PostgreSQL and catching schema/data mismatches before QA sign-off on every release cycle.',
          'Replaced manual data-validation checks with custom scripting, cutting validation time by 92% and sustaining a 99% regression pass rate across releases.',
          'Ran performance tests in JMeter across core application workflows to surface throughput and response-time bottlenecks under simulated peak load, feeding results back to engineering for tuning ahead of each release.',
          'Used Kubernetes and Red Hat OpenShift logs to perform root-cause analysis on recurring failing test runs each sprint, distinguishing environment/infrastructure issues from genuine application defects.',
          'Authored end-to-end test plans, verification protocols, and quality test reports across sprint cycles, covering manual and scripted test coverage; collaborated directly with the software design team to flag application weaknesses and resolve faults during Agile/Scrum sprint ceremonies.',
        ],
      },
      {
        title: 'SDET Intern',
        period: 'Jul 2023 – Jul 2024',
        bullets: [
          'Learned and applied Playwright/Cypress fundamentals and manual black-box testing on real sprint work under senior SDET guidance, building the foundation later used to scale scripted test coverage by 40%.',
        ],
      },
    ],
  },
]

export const education = [
  {
    degree: 'B.E. — Computer Science & Engineering',
    institution: 'Chitkara University',
    period: 'Aug 2020 – Jul 2024',
    location: 'Punjab, India',
    grade: 'CGPA: 9.8 / 10',
  },
]

export const certifications = [
  {
    name: 'Object-Oriented Programming in Java',
    issuer: 'Coding Ninjas',
    link: 'https://files.codingninjas.in/certificate1406457cf1e853501123a96e820766fa374d6e3.pdf',
  },
]

export const achievements = [
  'Grew regression coverage from manual-only to 200+ scripted Playwright scenarios, raising overall test coverage by 40%.',
  'Cut manual data-validation time by 92% with custom scripting while sustaining a 99% regression pass rate across releases.',
  'Automated the full 200+ scenario regression pack in GitHub Actions to run on every post-deployment trigger, shortening release sign-off time.',
  'Performed root-cause analysis with Kubernetes and Red Hat OpenShift logs to separate environment/infrastructure issues from genuine application defects.',
  'Built REST API test coverage in Postman and Java across multiple backend services, catching schema/data mismatches across MySQL and PostgreSQL before QA sign-off on every release.',
  'Earned OOP in Java certification from Coding Ninjas, reinforcing object-oriented design principles applied in automation framework development.',
]

export const githubUsername = 'bhuvanyu02'

// Repos hidden from the Projects grid (profile README repo)
export const hiddenRepos = ['Bhuvanyu02']

// Repos shown first (in this order) — most relevant to an SDET / QA Automation profile.
// The remaining repos appear, newest first, after clicking “View All Repositories”.
export const featuredRepos = [
  'Conduit-Playwright-Framework',
  'Banking-App',
  'DIY-API',
  'API-Authentication',
  'Spring-Boot',
  'Coding-Solutions',
]

// Curated descriptions for GitHub repos (keyed by repo name).
// Used in place of the GitHub description, which is missing on most repos.
export const repoDescriptions = {
  'Conduit-Playwright-Framework': 'UI + API test automation framework for the Conduit (RealWorld) app, built with Playwright and TypeScript — Page Object Model, Docker support and a GitHub Actions CI pipeline.',
  Python: 'Python fundamentals practice — variables, type casting, user input, arithmetic and a small Mad Libs game.',
  'Coding-Solutions': 'Java solutions to DSA problems from various platforms — Kadane’s algorithm, hashing, recursion, array rearrangement and stock buy/sell.',
  'DIY-API': 'Node.js + Express REST API for jokes with full CRUD — random joke, filter by type, add, update and delete — plus a Postman collection to test every endpoint.',
  'Secrets-Project': 'Express.js app that fetches a random secret from a public API using Axios and renders it dynamically with EJS templates.',
  '5.5-REST-APIs': 'Express + Axios client performing GET, POST, PUT, PATCH and DELETE requests against the Secrets REST API with Bearer-token auth, rendered through EJS.',
  'API-Authentication': 'Demonstrates four API authentication methods with Axios — no auth, Basic Auth, API Key and Bearer Token — served through Express routes.',
  'Banking-App': 'RESTful banking application in Spring Boot to create accounts, fetch details, deposit, withdraw and update balances, with a Postman collection for API testing.',
  'Spring-Boot': 'Quiz service built with Spring Boot — create and manage quizzes, filter questions by category and count, and auto-calculate results.',
  'React-Movies-App': 'Responsive React movie browser with real-time search, API-driven content, routing and a component-based architecture, built with Vite.',
  'API-using-Axios': 'Express backend that consumes a third-party API with Axios and renders the response using EJS.',
  EJS: 'Collection of EJS templating exercises — tags, partials, passing data and a Band Name Generator project with Express.',
  AuthCheck: 'Express.js middleware that gates access to a page behind a password check, demonstrating custom request authorization.',
  'Expenses-Handler': 'React expense tracker app (production build) for adding and reviewing expenses.',
  'Java-Notes': 'Java DSA notes and practice — trees (AVL, Red-Black), heaps, graphs, tries, dynamic programming, sorting and classic interview problems.',
  'Matrimonial-Website': 'Matrimonial web application built with Node.js, Express and Handlebars templates for profile listing and matchmaking.',
  'Online-Job-Portal': 'Online job portal built with Node.js, Express and Handlebars templates for browsing and posting job listings.',
  'React-Blog': 'Blog web application built with React (Create React App) featuring post listing and reusable components.',
  ExpressJS: 'Express.js starter projects — a jokes app and a newsletter sign-up page.',
  'Prepbytes-Solutions': 'C++ solutions to PrepBytes problems organised by topic — linked lists, stacks, queues, recursion, searching, sorting and strings.',
  'C-Notes': 'C++ practice notes from daily DSA sessions — basics, conditionals, linked lists (including circular) and problem-solving exercises.',
  'F-D-Notes': 'Front-end development notes — day-by-day HTML, CSS and JavaScript practice files.',
  'Task-to-List': 'To-do list app built with HTML, CSS and vanilla JavaScript to add and manage tasks.',
  Portfolio: 'This portfolio website — built with React, Vite, Tailwind CSS and Framer Motion, with live GitHub data and a light/dark theme, deployed to GitHub Pages via GitHub Actions.',
  'Restaurant-Website': 'Multi-page restaurant website in HTML, CSS and JavaScript with menu pages (pizza, pasta, burgers, dosa and more), videos and a login form.',
  HTML: 'Dice game built with HTML, CSS and JavaScript that rolls random dice for two players and declares the winner.',
  'ANDROID-STUDIO-PROJECT': 'Android apps written in Kotlin — a Calculator and a Dice Roller — with source and APK builds.',
}
