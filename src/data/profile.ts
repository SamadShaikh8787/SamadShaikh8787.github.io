export const profile = {
  name: 'Samad Shaikh',
  initials: 'SS',
  logo: 'Samad.sec',
  headline: 'Cybersecurity Fresher | Ethical Hacking · VAPT · SOC',
  location: 'Maharashtra, India',
  email: 'freelancbysamad@gmail.com',
  links: {
    github: 'https://github.com/SamadShaikh8787',
    linkedin: 'https://www.linkedin.com/in/samad-shaikh-13596b38a',
    tryhackme: 'https://tryhackme.com/p/TheWhiteHunter',
  },
  about:
    'I am a cybersecurity fresher from Maharashtra, India. I completed the Certified Cyber Security Expert course in April 2026 and practise on TryHackMe, CTF platforms and PortSwigger labs. I also have a web designing diploma, so I understand how websites are built. I am looking for an entry-level security role.',
  roles: ['Cybersecurity Fresher', 'VAPT Learner', 'SOC Aspirant'],
  tagline: 'I learn how systems break, so I can help protect them.',
  heroStats: [
    { value: '4', label: 'Lab Machines' },
    { value: 'NSE 1-2', label: 'Fortinet' },
    { value: 'CCSE', label: 'Completed' },
    { value: 'Open', label: 'To Work' },
  ],
  projectsNote: 'All testing was done only in legal, isolated lab environments.',
} as const

export interface SkillCategory {
  title: string
  items: string[]
}

export const skills: SkillCategory[] = [
  { title: 'OS and Networking', items: ['Kali Linux', 'TCP/IP', 'Ports'] },
  {
    title: 'Reconnaissance',
    items: ['Nmap', 'Subfinder', 'Amass', 'Gobuster', 'Dirb'],
  },
  { title: 'Web Security', items: ['Burp Suite', 'OWASP Top 10', 'SQLi', 'XSS'] },
  {
    title: 'Testing and Scanning',
    items: ['Metasploit', 'Nessus', 'Hydra', 'John the Ripper'],
  },
  { title: 'Monitoring and IDS', items: ['Wireshark', 'Snort', 'Suricata'] },
  {
    title: 'Scripting and Web',
    items: ['Python', 'Bash', 'HTML', 'CSS', 'JavaScript'],
  },
]

/** Capabilities tile titles — exact list, order preserved. */
export const capabilities: string[] = [
  'VAPT',
  'Web Security',
  'Recon',
  'Network Security',
  'SOC Monitoring',
  'Red Team Basics',
  'Python and Bash',
  'Kali Linux',
]

/** Tools strip — sirf skills me diye gaye naam, koi extra tool nahi. */
export const tools: string[] = [
  'Kali Linux',
  'Nmap',
  'Burp Suite',
  'Metasploit',
  'Wireshark',
  'Nessus',
  'Snort',
  'Suricata',
  'Hydra',
  'John the Ripper',
  'Gobuster',
  'Python',
]

export interface LabProject {
  title: string
  description: string
  defenceLabel: string
  defence: string
}

export const projects: LabProject[] = [
  {
    title: 'EternalBlue (MS17-010)',
    description:
      'Exploitation practice against the Windows SMBv1 vulnerability.',
    defenceLabel: 'Fix',
    defence:
      'Apply the MS17-010 patch, disable SMBv1, restrict port 445.',
  },
  {
    title: 'DC-1',
    description: 'Boot-to-root practice machine built around Drupal.',
    defenceLabel: 'Defence',
    defence: 'Keep the CMS updated, use least privilege.',
  },
  {
    title: 'DC-2',
    description: 'Boot-to-root practice machine built around WordPress.',
    defenceLabel: 'Defence',
    defence: 'Strong unique passwords, login rate limiting.',
  },
  {
    title: 'Mr. Robot CTF',
    description: 'Web enumeration and privilege escalation.',
    defenceLabel: 'Defence',
    defence: 'Remove exposed files, audit SUID binaries.',
  },
]

export interface CertificateItem {
  title: string
  org?: string
  date?: string
  detail?: string
  badge?: string
}

export const certificates: CertificateItem[] = [
  {
    title: 'Cyber Job Simulation',
    org: 'Deloitte via Forage',
    date: 'December 2026',
    badge: 'Simulation — not work experience',
  },
  {
    title: 'Certified Cyber Security Expert',
    org: 'Nixsecura Services',
    date: 'April 2026',
  },
  {
    title: 'Fortinet NSE 1 and NSE 2',
  },
  {
    title: 'Advance Diploma in Web Designing',
    org: 'MCCE, Smartpacey Institute',
    date: '2022',
    detail: '93%, Grade A++',
  },
  {
    title: 'Class 12',
    org: 'H.D. Urdu High School and College',
    date: '2021-22',
  },
]

export interface JourneyItem {
  period: string
  title: string
  detail: string
  badge?: string
}

export const journey: JourneyItem[] = [
  {
    period: '2021-22',
    title: 'Class 12',
    detail: 'H.D. Urdu High School and College',
  },
  {
    period: '2022',
    title: 'Advance Diploma in Web Designing',
    detail: 'MCCE, Smartpacey Institute · 93%, Grade A++',
  },
  {
    period: 'April 2026',
    title: 'Certified Cyber Security Expert',
    detail: 'Nixsecura Services',
  },
  {
    period: 'December 2026 onwards',
    title: 'Deloitte Cyber Job Simulation',
    detail: 'Deloitte via Forage · labs and CTF practice',
    badge: 'Simulation — not work experience',
  },
]

export const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Work', href: '#work' },
  { label: 'Contact', href: '#contact' },
]

/**
 * Interactive terminal ("secure_comms") ke responses.
 * Ye output sirf upar diye gaye content se banta hai — input kabhi execute nahi hota.
 */
export const terminalCommands: string[] = [
  'help',
  'about',
  'skills',
  'projects',
  'certs',
  'contact',
  'clear',
]

export const terminalResponses: Record<string, string[]> = {
  help: ['Available commands:', '  help  about  skills  projects  certs  contact  clear'],
  about: [profile.about],
  skills: skills.map(
    (category) => `${category.title}: ${category.items.join(', ')}`,
  ),
  projects: [
    ...projects.map((project) => `• ${project.title} — ${project.description}`),
    profile.projectsNote,
  ],
  certs: certificates.map((cert) =>
    [cert.title, cert.org, cert.date, cert.detail].filter(Boolean).join(' · '),
  ),
  contact: [
    `Email: ${profile.email}`,
    `GitHub: ${profile.links.github}`,
    `LinkedIn: ${profile.links.linkedin}`,
    `TryHackMe: ${profile.links.tryhackme}`,
  ],
}
