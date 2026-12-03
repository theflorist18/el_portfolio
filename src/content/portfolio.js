// Site copy lives in this file. Images are in public/work/.

export const profile = {
  name: 'Netsakh Walewangko',
  title: 'Cyber security analyst intern at PT Realta Chakradarma, Jakarta',
  email: 'netsakhwalewangko@gmail.com',
  phone: '+62 822 9074 7795',
  whatsapp: 'https://wa.me/6282290747795',
  linkedin: 'https://www.linkedin.com/in/netsakhwalewangko/',
  github: 'https://github.com/theflorist18',
}

export const intro = [
  "I'm a Computer Science student at BINUS University, majoring in Cyber Security, and I graduate in 2027. For my thesis I'm benchmarking blockchain designs that record the chain of custody of digital evidence.",
  'Besides security work, I design app and website interfaces in Figma and build web apps.',
]

export const facts = [
  { label: 'Current role', value: 'Cyber Security Analyst (Intern)', detail: 'PT Realta Chakradarma, since Feb 2026' },
  { label: 'Education', value: 'BINUS University', detail: 'Computer Science (Cyber Security), 2023 – 2027' },
  { label: 'Location', value: 'Jakarta, Indonesia' },
  { label: 'Languages', value: 'Indonesian (native), English (fluent)' },
]

export const experience = [
  {
    title: 'Cyber Security Analyst (Intern)',
    org: 'PT Realta Chakradarma',
    where: 'Jakarta, on-site',
    start: 'Feb 2026',
    end: 'Present',
    // Add 2–3 lines about what you do day to day; they show as bullet points.
    points: [],
    tags: ['Network architecture', 'Linux'],
  },
]

export const education = [
  {
    title: 'Bachelor of Computer Science, Cyber Security',
    org: 'BINUS University',
    start: 'Sep 2023',
    end: 'Jun 2027 (expected)',
    points: ['Thesis: GLEIPNIR, a benchmark of blockchain chain-of-custody designs on Hyperledger Fabric.'],
  },
  {
    title: 'High school, Science',
    org: 'Manado Independent School',
    start: 'Jul 2020',
    end: 'Jul 2023',
    points: ['GPA 3.82. English Club officer and multimedia officer; competed in a robotics competition.'],
  },
]

// links: report and writeup links must be shared as "Anyone with the link" to open for visitors.
export const projectGroups = [
  {
    id: 'security',
    title: 'Security',
    projects: [
      {
        title: 'Super Air Jet Android app: security assessment',
        kind: 'Coursework, group project',
        summary:
          'We picked Super Air Jet, a flight-booking app on Google Play, and assessed its Android build. The findings included unobfuscated code, which made the app easy to reverse engineer, and cleartext HTTP traffic left enabled.',
        tags: ['Android', 'Mobile app security', 'Risk assessment'],
        links: [
          {
            label: 'Read the report',
            href: 'https://docs.google.com/document/d/1LB5B5gdNPHH2NkP35tE17efyXc9Q-9LhEY2uJl20jN4/edit?usp=sharing',
          },
        ],
      },
      {
        title: 'Coffee Portal: mobile penetration test',
        kind: 'Coursework, group project',
        summary:
          'My group ran a penetration test on Coffee Portal, an Android app our lecturer provided, and wrote the results up as a report.',
        tags: ['Android', 'Penetration testing', 'Risk assessment'],
        links: [
          {
            label: 'Read the report',
            href: 'https://docs.google.com/document/d/1TpGSWWvF-IxwaaBeYFrAf8BbF59e4EhDCGULTErx0hg/edit?usp=sharing',
          },
        ],
      },
    ],
    writeups: {
      note: 'Writeups of practice machines I solved on VulnHub and Hack The Box. All four run Linux.',
      items: [
        {
          title: 'Empire: LupinOne',
          platform: 'VulnHub',
          level: 'Medium',
          href: 'https://docs.google.com/document/d/1q5VDqv4_uYQekVt3YvO2xtPJZp6yhy9Dj2QLTBesFqA/edit?usp=sharing',
        },
        {
          title: 'Basic Pentesting 2',
          platform: 'VulnHub',
          level: 'Easy',
          href: 'https://docs.google.com/document/d/1ElkD1QRNtQOQWTMS__NXREQHTTUTR5SLrS04ghcLHCI/edit?usp=sharing',
        },
        {
          title: 'Instant',
          platform: 'Hack The Box',
          level: 'Medium',
          href: 'https://docs.google.com/document/d/1Zi69H3xHKEcf2q8r2s7evvG3cY9fDYQHQF3Kzffi3x4/edit?usp=sharing',
        },
        {
          title: 'Cap',
          platform: 'Hack The Box',
          level: 'Easy',
          href: 'https://docs.google.com/document/d/1J7YZPBYHuijpqpwLGU_Z4TITovNd2mEJ-_H_-Qju__I/edit?usp=sharing',
        },
      ],
    },
  },
  {
    id: 'design',
    title: 'UI/UX design',
    projects: [
      {
        title: 'icebank',
        kind: 'E-wallet app concept',
        year: '2025',
        summary:
          'Sign-in uses an email address and a 6-digit PIN. New users register, confirm an email OTP and set their PIN before they reach the home screen, where the balance is masked and a banner asks them to verify their ID. The flow also covers topping up and sending money to a phone number. The Figma file keeps both the first draft and the reworked second version.',
        tags: ['Figma', 'User flows', 'UI design'],
        images: [
          {
            src: 'work/icebank-home.webp',
            alt: 'icebank home screen with a masked balance, an ID verification banner, top-up and transfer buttons, and recent transactions',
            size: [1200, 853],
          },
          {
            src: 'work/icebank-login.webp',
            alt: 'icebank sign-in screen with email and 6-digit PIN fields',
            size: [1200, 853],
          },
        ],
      },
      {
        title: 'CrackTheBox',
        kind: 'Hacking practice platform, HCI course project',
        year: '2025',
        summary:
          'A learning site for beginners in penetration testing. Lessons on SSH, brute force and SQL injection sit next to a terminal in the browser, and a guided prompt walks the learner through their first nmap scan. Menus, buttons and the show-password toggle are Figma components with variants.',
        tags: ['Figma', 'Components', 'Prototype'],
        images: [
          {
            src: 'work/scaryhour-terminal.webp',
            alt: 'CrackTheBox terminal page with a guided prompt to run an nmap scan',
            size: [1200, 853],
          },
          {
            src: 'work/scaryhour-learn.webp',
            alt: 'CrackTheBox learn page with lessons on SSH, brute force and SQL injection',
            size: [1200, 853],
          },
        ],
      },
      {
        title: 'JCI',
        kind: 'Drone company website, HCI lab final project',
        year: '2025',
        summary:
          'A marketing site for a fictional drone maker, made as the final project for my Human-Computer Interaction lab. Its five pages (home, products, forum, store and contact) share one navigation bar and a set of button components with variants, and the product page steps through drone models in a carousel.',
        tags: ['Figma', 'Components', 'Prototype'],
        images: [
          {
            src: 'work/jci-home.webp',
            alt: 'JCI home page with a drone photo and achievement badges',
            size: [1200, 853],
          },
          {
            src: 'work/jci-product.webp',
            alt: 'JCI product page with a carousel of drone models',
            size: [1200, 853],
          },
        ],
      },
    ],
  },
]

export const certifications = [
  {
    name: 'VIGI Certified Security Administrator (VCSA)',
    issuer: 'TP-Link',
    issued: 'Mar 2026',
    expires: 'Mar 2029',
    id: '43EC4D4CCCCC4D5D',
  },
  {
    name: 'Omada Certified Network Administrator (OCNA), Routing & Switching',
    issuer: 'TP-Link',
    issued: 'Mar 2026',
    expires: 'Mar 2029',
    id: '3E18859BD322452E',
  },
  {
    name: 'Omada Certified Network Administrator (OCNA), Wireless',
    issuer: 'TP-Link',
    issued: 'Mar 2026',
    expires: 'Mar 2029',
    id: 'C3D6FE1DD26B4B94',
  },
]

export const skills = [
  {
    group: 'Security',
    items: ['Penetration testing', 'Android app security testing', 'Nmap', 'Burp Suite', 'Wireshark', 'Ghidra', 'Security report writing'],
  },
  {
    group: 'Networking',
    items: ['Routing and switching', 'Wireless networks', 'Network design', 'IP surveillance (TP-Link VIGI)', 'Cisco Packet Tracer'],
  },
  { group: 'Design', items: ['Figma', 'FigJam', 'Wireframing', 'Prototyping', 'Components and variants'] },
  { group: 'Programming', items: ['Python', 'JavaScript', 'TypeScript', 'Go', 'C', 'PHP', 'SQL', 'HTML and CSS'] },
  { group: 'Tools', items: ['Linux and Bash', 'Docker', 'Git', 'Hyperledger Fabric', 'VirtualBox', 'Android emulator'] },
]
