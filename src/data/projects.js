/*
 * ADD A PROJECT: copy one object, edit it, save. It shows in the grid and gets /work/<slug>.
 * Optional fields can be null, '' or [] — empty sections and links are hidden.
 * coverImage / gallery: put files in /public/projects/ and use '/projects/name.png'.
 * art: 'grid' | 'rings' | 'bars' | 'diag' — designed placeholder shown until coverImage is set.
 */
const base = { year: '', goals: [], contributions: [], challenges: [], gallery: [], coverImage: null, githubUrl: '', liveUrl: '', problem: '', solution: '', architecture: '' }

export const projects = [
  { ...base, id: 'ru-medic', slug: 'ru-medic', title: 'RU-Medic',
    shortDescription: 'A rural healthcare web app for finding hospitals and emergency resource information.',
    overview: 'RU-Medic is a healthcare resource and discovery platform intended to improve access to health information in rural areas, bringing hospital locations and resource availability into one place.',
    category: 'Healthcare', role: 'Developer',
    technologies: ['React', 'Node.js', 'Express', 'Appwrite', 'Python', 'Groq API', 'Redux Persist', 'OpenStreetMap / Overpass'],
    features: ['Locate nearby hospitals using OpenStreetMap / Overpass data', 'Information on doctor availability, beds, oxygen and blood donors', 'Python services and Groq API integration', 'Persistent client state with Redux Persist'],
    problem: 'People in rural areas often cannot quickly find which hospitals are nearby or which emergency resources are available.',
    solution: 'One web application that gathers hospital discovery and resource information in a single searchable place.',
    architecture: 'React front end → Node.js / Express API → Appwrite for data, with Python services and the Groq API for assistant features, and Overpass for map data.',
    featured: true, displayOrder: 1, art: 'rings',githubUrl:'https://github.com/Pratikkumartulo/RU-MEDIC-SIH.git',coverImage:'/rumedic.png' },


  { ...base, id: 'phishguard', slug: 'phishguard', title: 'PhishGuard',
    shortDescription: 'Phishing URL detection combining a machine-learning model with a browser extension.',
    overview: 'PhishGuard is a security-focused ML application. A trained model classifies suspicious URLs and VirusTotal adds external threat intelligence. A browser extension is intended to flag potentially malicious links on supported websites.',
    category: 'Machine learning and security', role: 'Developer',
    technologies: ['Python', 'Flask', 'XGBoost', 'MySQL', 'JavaScript', 'HTML', 'CSS', 'Browser extension APIs', 'VirusTotal API'],
    features: ['URL classification with a trained XGBoost model', 'VirusTotal lookup for threat intelligence', 'Flask backend with MySQL storage', 'Browser extension to identify potentially malicious links'],
    problem: 'Phishing links are easy to miss while browsing, and people need a quick signal before clicking.',
    solution: 'Combine a learned URL classifier with external reputation data and show the result in the browser.',
    architecture: 'Browser extension → Flask API → XGBoost model + VirusTotal API, with results stored in MySQL.',
    featured: true, displayOrder: 2, art: 'grid',githubUrl:'https://github.com/Pratikkumartulo/PhishGuard.git',coverImage:'/phishguard.png' },


  { ...base, id: 'crunchcart', slug: 'crunchcart', title: 'CrunchCart',
    shortDescription: 'A Python web application project, with a version hosted on PythonAnywhere.',
    overview: 'CrunchCart is a web application from my Python development work. A version is hosted on PythonAnywhere. Add details here once the feature list is confirmed.',
    category: 'Python web app', role: 'Developer',
    technologies: ['Python', 'PythonAnywhere'],
    featured: true, displayOrder: 3, art: 'diag',githubUrl:'https://github.com/Pratikkumartulo/CrunchCart.git',coverImage:'/crunchcart.png'},


  { ...base, id: 'mentormatch', slug: 'mentormatch', title: 'MentorMatch',
    shortDescription: 'A platform concept for connecting people with mentors.',
    overview: 'MentorMatch is a platform concept for connecting people with mentors, covering mentor applications, mentor discovery, and communication between users and mentors.',
    category: 'Full-stack concept', role: 'Developer',
    technologies: ['React', 'Node.js', 'Express', 'MongoDB'],
    features: ['Mentor applications', 'Mentor discovery', 'Communication between users and mentors'],
    featured: false, displayOrder: 5, art: 'bars',githubUrl:'https://github.com/Pratikkumartulo/MentorMatch.git',coverImage:'/mentormatch.png' },
  
  { ...base, id: 'motion-island-web', slug: 'motion-island-web', title: 'Motion Island Web',
    shortDescription: 'An npm package that brings Dynamic Island style notifications to any website.',
    overview: 'Motion Island Web is an open-source npm package that shows an animated, Dynamic Island style pill on websites. It reports the result of actions such as form submits with loading, success and error states. It works with React, Vue, Svelte or plain HTML and also ships an optional React hook.',
    category: 'Open-source npm package', role: 'Creator and maintainer', year: '2026',
    technologies: ['JavaScript', 'Shadow DOM', 'CSS animations', 'React hook', 'TypeScript types', 'npm'],
    features: [
      'Loading, success and error states with a promise() helper for async actions',
      'Configurable size, position, theme and rest/active height (can stay hidden until needed)',
      'Shadow DOM isolation so site CSS cannot break the island',
      'Message queue, accessibility attributes and a safe server-side rendering guard',
      'Optional useIsland() React hook and bundled TypeScript types',
    ],
    problem: 'Websites usually show form feedback as plain text or generic toasts, which feel flat compared to native app interactions.',
    solution: 'A small, dependency-free package that gives any website an animated island notification with one function call.',
    architecture: 'Framework-agnostic core (createIsland) rendered inside a Shadow DOM, plus a separate React entry point (motion-island-web/react) so non-React projects never need React.',
    featured: true, displayOrder: 4, art: 'rings',
    githubUrl: 'https://github.com/Pratikkumartulo/motion-island-web.git',
    liveUrl: 'https://www.npmjs.com/package/motion-island-web',
    coverImage: "/island.png" },
  
]

export const sortedProjects = [...projects].sort((a, b) => a.displayOrder - b.displayOrder)
export const featuredProjects = sortedProjects.filter((p) => p.featured)
export const getProject = (slug) => sortedProjects.find((p) => p.slug === slug)
