// Every string and figure for this portfolio lives here.
// Start editing from the top: SITE, then the page sections below it.

const EMAIL = 'jackhvink@gmail.com'

/**
 * Gmail's web compose URL. A `mailto:` link does nothing on a computer with no
 * mail app registered, which is most Windows PCs, so every email link uses this
 * and opens in a new tab instead.
 */
export const emailLink = (subject?: string) =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}${subject ? `&su=${encodeURIComponent(subject)}` : ''}`

export const SITE = {
  name: 'Jack H. Vink',
  tagline: 'Customer service, technical support, operations and administrative support',
  email: EMAIL,
  phone: '+1 (217) 953-4486',
  address: ['Springfield, IL 62702'],
  hours: 'Open to full-time, part-time, contract and remote roles',
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jackvink/' },
    { label: 'Email', href: emailLink() },
  ],
}

/** Main navigation. The first four sit in the header; the menu shows all of them. */
export const NAV = [
  { label: 'About', to: '/about' },
  { label: 'Skills', to: '/skills' },
  { label: 'Experience', to: '/experience' },
  { label: 'Contact', to: '/contact' },
]
export const MENU = [
  { label: 'Home', to: '/' },
  { label: 'Experience', to: '/experience' },
  { label: 'Skills', to: '/skills' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

/** A public asset URL that follows the deployed base path (GitHub Pages serves from /<repo>/). */
const asset = (src: string) => `${import.meta.env.BASE_URL}${src.replace(/^\//, '')}`

/*
  Photography and renders. Every image on the site goes through this one
  constant: swap `src` for your own file in public/images/ (or any URL) and
  update `alt`. The `holo*` entries are the iridescent chrome objects
  (transparent webp); set one's `src` to '' to fall back to its SVG drawing
  in components/Holo.tsx.
*/
export const IMAGES = {
  aurora: { src: asset('/images/aurora.webp'), alt: 'Soft translucent 3D forms in mint, peach and lilac on a pale background' },
  fold: { src: asset('/images/fold.webp'), alt: 'Geometric shapes pressed into cream cotton paper beside a stack of colour-blocked book covers' },
  halcyon: { src: asset('/images/halcyon.webp'), alt: 'Calm hotel lobby with a curved travertine reception desk and warm indirect light' },
  jack: { src: asset('/images/jack.webp'), alt: 'Jack H. Vink' },
  kite: { src: asset('/images/kite.webp'), alt: 'Orange technical jacket hung against a green wall in hard sunlight' },
  meridian: { src: asset('/images/meridian.webp'), alt: 'Two phones showing a banking app on a cobalt blue background' },
  nocturne: { src: asset('/images/nocturne.webp'), alt: 'Swirling violet, magenta and teal liquid on black' },
  portrait: { src: asset('/images/portrait.webp'), alt: 'A worktable with printed layouts, swatches and notes in morning light' },
  ostra: { src: asset('/images/ostra.webp'), alt: 'Ceramic jug and cups on linen in warm morning light' },
  glass: { src: asset('/images/glass.webp'), alt: 'Clear glass carafe and tumbler casting light on a pale grey surface' },
  lookbook: { src: asset('/images/lookbook.webp'), alt: 'Wooden bench with a folded throw beside a paper floor lamp in a bright room' },
  holoKnot: { src: asset('/images/holo/knot.webp'), alt: '' },
  holoSphere: { src: asset('/images/holo/sphere.webp'), alt: '' },
  holoCloud: { src: asset('/images/holo/cloud.webp'), alt: '' },
  holoScissors: { src: asset('/images/holo/scissors.webp'), alt: '' },
  holoStar: { src: asset('/images/holo/star.webp'), alt: '' },
  holoPrism: { src: asset('/images/holo/prism.webp'), alt: '' },
} as const satisfies Record<string, { src: string; alt: string }>
export type ImageKey = keyof typeof IMAGES

export type HoloKind = 'knot' | 'sphere' | 'cloud' | 'scissors' | 'star' | 'prism'

export const HOME = {
  stats: [
    { value: 15, label: ['Years in', 'service roles'] },
    { value: 11, label: ['Roles across', 'retail and tech'] },
    { value: 4, label: ['Platforms', 'supported'] },
  ],
  captionTop: 'Fifteen years in customer service, support and operations.',
  captionBottom: 'From the front counter to the help desk to the warehouse floor.',
  headline: ['Service', 'support', 'operations'],
  reachOut: 'Get in touch',
  skillsTitle: ['What I', 'bring'],
  manifestoTitle: ['Calm when', 'it breaks'],
  manifesto:
    'Fifteen years across retail counters, repair benches, an insurance service desk, a virtual call centre and technical help desks. I diagnose the actual problem, explain it in plain language, keep the paperwork straight and write down the fix so the next person does not start from scratch.',
  approachTitle: ['How I', 'work'],
  experienceTitle: ['Where I', 'have worked'],
  experienceIntro: 'Currently pursuing personal and professional development to enrich the lives of others through technology.',
  toolsLabel: 'What the work is done with',
  cta: {
    title: ['Hiring, or', 'need cover?'],
    body: 'I am open to full-time and contract work in customer service, technical support, service coordination, administrative support and retail operations, in Springfield or remote.',
    action: 'Get in touch',
  },
}

export const APPROACH = [
  {
    title: 'Diagnose first',
    body: 'Reproduce the problem, read the schematic, then fix the cause rather than the symptom.',
    art: 'knot' as HoloKind,
    tone: 'violet' as const,
  },
  {
    title: 'Write it down',
    body: 'Every case gets a note: what failed, what fixed it, and what to check next time.',
    art: 'cloud' as HoloKind,
    tone: 'white' as const,
  },
  {
    title: 'Translate the technical',
    body: 'Plain language for customers, full detail for engineers. Both get the same care.',
    art: 'star' as HoloKind,
    tone: 'white' as const,
  },
  {
    title: 'Follow through',
    body: 'Estimates, approvals, parts, payments and callbacks tracked until the job is closed, not just started.',
    art: 'sphere' as HoloKind,
    tone: 'night' as const,
  },
]

export type Capability = {
  slug: string
  title: string
  short: string
  art: HoloKind
  intro: string
  deliverables: string[]
}

export const CAPABILITIES: Capability[] = [
  {
    slug: 'customer-service',
    title: 'Customer service & support',
    short: 'Front-line help that keeps people informed',
    art: 'star',
    intro:
      'Phone, email, chat and in-person support for customers who need a straight answer: work out what they need, explain the options and stay with the case until it closes. Fifteen years of it, including a 95% satisfaction rating on a high-volume Apple support line.',
    deliverables: [
      'Phone, email, chat and counter support',
      'Service estimates and approvals',
      'Complaints, retention and follow-up',
      'Warranty claims and billing questions',
      'Customer satisfaction (CSAT) tracking',
    ],
  },
  {
    slug: 'technical-support',
    title: 'Technical support',
    short: 'Printers, POS systems and devices, diagnosed properly',
    art: 'prism',
    intro:
      'Tier 2 troubleshooting for printers, point-of-sale systems and consumer hardware across Windows, macOS, iOS and Android, by phone, email and video, from the first ticket to a documented fix.',
    deliverables: [
      'Tier 2 technical troubleshooting',
      'Printer and POS diagnostics',
      'Hardware, OS and application support',
      'Wiring schematics and service manuals',
      'Salesforce case documentation',
      'Self-service guides and knowledge base',
    ],
  },
  {
    slug: 'service-coordination',
    title: 'Service coordination',
    short: 'Estimates, schedules and parts that arrive on time',
    art: 'cloud',
    intro:
      'The middle of the job: what the customer was told, what the technician needs, what the supplier has to send and when the invoice goes out. Booking, estimating, parts chasing and the callback that closes the loop.',
    deliverables: [
      'Estimates, approvals and invoicing',
      'Technician and workload scheduling',
      'Parts procurement and vendor follow-up',
      'Warranty claims and returns',
      'Progress updates and customer callbacks',
    ],
  },
  {
    slug: 'operations',
    title: 'Inventory & operations',
    short: 'Stock, staging and shifts that stay ready',
    art: 'sphere',
    intro:
      'Warehouse and retail operations where the next shift depends on today: inventory control, order fulfilment, staging, merchandising, delivery routing and the records that prove the standard was met.',
    deliverables: [
      'Inventory and warehouse management',
      'Order fulfilment and distribution',
      'Staging, bin preparation and merchandising',
      'Delivery routing and fleet maintenance',
      'Quality assurance and brand compliance',
    ],
  },
  {
    slug: 'administrative-support',
    title: 'Administrative support',
    short: 'Records, scheduling and reporting that stay accurate',
    art: 'knot',
    intro:
      'The paperwork that keeps a service team moving: customer records, case notes, schedules, invoices and spreadsheets kept accurate, reviewed for compliance and easy for the next person to pick up.',
    deliverables: [
      'Data entry and record keeping',
      'Scheduling and calendar coordination',
      'Case notes and document control',
      'Quality review and compliance checks',
      'Fillable forms, templates and reports',
    ],
  },
]

export type CaseStudy = {
  id: string
  title: string
  company: string
  problem: string
  action: string
  result: string
}

/**
 * Three short accounts from the roles below. Every claim here comes from
 * RESUME.md; nothing is inferred beyond what that file states.
 */
export const CASES: CaseStudy[] = [
  {
    id: 'star-micronics',
    title: 'A printer fault that was not the printer',
    company: 'Star Micronics America',
    problem:
      'Business customers reported printer faults that turned out to sit in the operating system or the point-of-sale app underneath.',
    action:
      'Worked through them by phone, email and live chat across Windows, macOS, iOS and Android, and pulled in third-party integration teams when the fault was in their software.',
    result: 'Wrote instructional guides so the same question could be answered without a call, reducing repeat inquiries and building self-service.',
  },
  {
    id: 'elevate-ccic',
    title: 'Forms nobody could fill in',
    company: 'Elevate CCIC (volunteer)',
    problem:
      'A community organisation was handing out print-only PDFs, and its site had accumulated assets faster than anyone could keep track of them.',
    action:
      'Converted every existing form into an interactive, fillable PDF and led the site migration that reworked performance, scalability and asset organisation.',
    result: 'Document management became one consistent set of forms instead of a folder of versions.',
  },
  {
    id: 'horace-mann',
    title: 'Repeat checking at an insurance desk',
    company: 'Horace Mann Insurance',
    problem:
      'Policyholder and agent enquiries arrived by phone and email while the documentation and correspondence behind them were checked by hand for accuracy, compliance and service quality.',
    action: 'Identified the operational inefficiencies causing the repeat work and put workflow improvements in place.',
    result: 'Process enhancements intended to improve service delivery and the customer experience.',
  },
]

export type Role = {
  company: string
  title: string
  location: string
  dates: string
  summary: string
  highlights: string[]
  tags: string[]
  current?: boolean
}

export const EXPERIENCE: Role[] = [
  {
    company: 'Shiftsmart',
    title: 'Retail Support (Independent Contractor)',
    location: 'Springfield, IL',
    dates: 'September 2025 – Present',
    summary:
      'On-demand retail assignments for scheduled store visits: stock, staging and order preparation, completed against mobile app instructions and documented as they happen.',
    highlights: [
      'Performed on-demand retail assignments covering inventory management, merchandise stocking, order preparation and operational support.',
      'Digitally documented task completion and quality standards to ensure brand compliance.',
    ],
    tags: ['Retail operations', 'Inventory', 'Merchandising'],
    current: true,
  },
  {
    company: 'Bunn-O-Matic Corporation',
    title: 'Technical Services Representative',
    location: 'Springfield, IL',
    dates: 'January 2025 – May 2025',
    summary:
      'Tier 2 phone, email and video support for field technicians working on commercial beverage equipment, from electrical faults to the paperwork that followed.',
    highlights: [
      'Provided Tier 2 technical support to field technicians servicing commercial beverage equipment.',
      'Interpreted wiring schematics and technical manuals to diagnose electrical and operational issues.',
      'Facilitated troubleshooting and service resolution through phone, email and video support.',
      'Documented reported issues, diagnostic procedures and resolutions in Salesforce CRM.',
    ],
    tags: ['Tier 2 support', 'Electrical troubleshooting', 'Salesforce'],
  },
  {
    company: '1 Stop Auto Shop, Inc',
    title: 'Automotive Service Advisor',
    location: 'Springfield, IL',
    dates: 'February 2024 – December 2024',
    summary:
      'The front desk of a busy shop: concerns documented, estimates approved, parts and technicians coordinated and every customer called back.',
    highlights: [
      'Documented customer concerns, prepared estimates, communicated recommendations and obtained approvals.',
      'Coordinated with technicians, parts suppliers and customers to streamline workflows and ensure timely service.',
      'Processed invoices, payments and warranty claims while maintaining accurate service and transaction records.',
      'Communicated service progress, costs and timelines while addressing customers’ individual needs.',
      'Supported front office administration and assisted management with scheduling and daily business operations.',
    ],
    tags: ['Estimates & approvals', 'Warranty claims', 'Customer communication'],
  },
  {
    company: 'Star Micronics America, Inc.',
    title: 'Remote Support Specialist',
    location: 'Remote',
    dates: 'February 2023 – December 2023',
    summary:
      'Multi-channel support for small businesses running Star Micronics printers, across four operating systems and the point-of-sale applications on top of them.',
    highlights: [
      'Provided technical support to business customers via phone, email and live chat.',
      'Diagnosed printer, operating system and POS issues across Windows, macOS, iOS and Android.',
      'Collaborated with third-party integration teams to troubleshoot software compatibility issues.',
      'Maintained accurate case documentation and service records in Salesforce CRM.',
      'Developed instructional guides to simplify troubleshooting and promote customer self-service.',
    ],
    tags: ['POS systems', 'Printers', 'Windows · macOS · iOS · Android'],
  },
  {
    company: '2020 Companies',
    title: 'HP Brand Ambassador & Product Demonstrator',
    location: 'Springfield, IL',
    dates: 'June 2022 – October 2022',
    summary:
      'In-store HP demonstrations for customers and retail staff: what the hardware does, which model suits the job, and how to sell it without overselling it.',
    highlights: [
      'Conducted product demonstrations and educated customers on HP computers, printers and accessories.',
      'Trained retail associates on product features, technical specifications and sales strategies.',
      'Tracked sales trends and store traffic in Salesforce CRM while maintaining merchandising standards.',
    ],
    tags: ['Product demonstrations', 'Sales training', 'Merchandising'],
  },
  {
    company: 'Elevate CCIC, Inc.',
    title: 'Multimedia Specialist (Volunteer)',
    location: 'Mattoon, IL',
    dates: 'March 2020 – June 2021',
    summary:
      'A volunteer rebuild of a community organisation’s website and document library, plus the print and social content around it.',
    highlights: [
      'Led a website redesign to improve navigation, consistency and user experience.',
      'Managed a site migration to improve performance, scalability and asset organisation.',
      'Created digital marketing content using Adobe Creative Suite for web, social and print.',
      'Streamlined document management processes by converting all forms to fillable PDFs.',
    ],
    tags: ['Web redesign', 'Adobe Creative Suite', 'Documentation'],
  },
  {
    company: 'Conduent Incorporated & Kelly Services',
    title: 'Technical Support Representative',
    location: 'Remote',
    dates: 'December 2017 – December 2019',
    summary:
      'High-volume phone support for Apple products in a virtual call centre, resolving hardware, software and account problems with detailed case notes and a 95% satisfaction rating.',
    highlights: [
      'Delivered high-volume telephone support for Apple products in a virtual call centre environment.',
      'Diagnosed hardware, software and application issues across macOS and iOS devices.',
      'Resolved Apple ID authentication, account access, billing and subscription concerns.',
      'Guided customers through system configurations, software installations and data recovery.',
      'Administered warranty verification, repair arrangements and equipment replacements.',
      'Maintained a 95% customer satisfaction (CSAT) rating across technical support roles.',
    ],
    tags: ['Apple support', 'Case documentation', '95% CSAT'],
  },
  {
    company: 'Rapid Repair',
    title: 'Repair Manager / Electronics Repair Technician',
    location: 'Springfield, IL',
    dates: 'June 2015 – December 2017',
    summary:
      'A repair bench and the team around it: diagnostics, repairs, device testing, stock and the staff who took over when I was not there.',
    highlights: [
      'Advanced from Electronics Repair Technician to Repair Manager.',
      'Directed daily operations, repair workflows and quality standards.',
      'Maintained inventory levels and vendor relationships to ensure consistent service.',
      'Trained staff in repair techniques, quality standards and customer relations.',
      'Performed hardware and software diagnostics and repairs on iOS and Android devices.',
      'Explained diagnostic findings, repair options, pricing and turnaround times to customers.',
    ],
    tags: ['Device repair', 'Team leadership', 'Inventory'],
  },
  {
    company: 'Horace Mann Insurance',
    title: 'Customer Service & Quality Assurance Specialist',
    location: 'Springfield, IL',
    dates: 'January 2013 – October 2014',
    summary:
      'Service desk for property and casualty clients and agents, plus the quality checks on the paperwork that left the building.',
    highlights: [
      'Delivered technical and administrative support to property and casualty clients and agents.',
      'Addressed policyholder and agent inquiries via phone and email.',
      'Reviewed documentation and correspondence for accuracy, compliance and service quality.',
      'Identified operational inefficiencies and implemented workflow improvements.',
      'Developed process enhancements to improve service delivery and the customer experience.',
    ],
    tags: ['Insurance service', 'Quality assurance', 'Process improvement'],
  },
  {
    company: '1 Stop Auto Shop, Inc',
    title: 'Automotive Service Advisor (Operations & Staff Supervision)',
    location: 'Chatham, IL',
    dates: 'February 2011 – August 2017',
    summary:
      'More than the front desk: workloads, staffing and the numbers behind a shop that had to stay profitable and on schedule.',
    highlights: [
      'Assumed increasing leadership responsibilities beyond the traditional service advisor role.',
      'Organised technician workloads and service schedules to maximise operational efficiency.',
      'Recruited, trained and supervised technical staff while conducting performance evaluations.',
      'Monitored key performance indicators including profitability, labour hours and technician efficiency.',
      'Assisted with budgeting, payroll administration and financial audits.',
      'Oversaw inventory accuracy and replenishment, parts procurement and vendor relationships.',
      'Maintained workplace safety standards and ensured operational compliance.',
    ],
    tags: ['Staff supervision', 'KPIs', 'Budgeting & payroll'],
  },
  {
    company: 'AutoZone, Inc.',
    title: 'Hub Coordinator (Retail & Warehouse Operations)',
    location: 'Springfield, IL',
    dates: 'October 2007 – February 2011',
    summary:
      'Warehouse and retail operations for a high-volume hub store: distribution, delivery routes, staffing and the counter trade on top.',
    highlights: [
      'Managed warehouse and retail operations, including staffing, scheduling and resource allocation.',
      'Directed order fulfilment, inventory control and distribution to maintain accuracy and efficiency.',
      'Planned delivery routes and coordinated fleet maintenance to support distribution operations.',
      'Supervised personnel, delegated assignments and monitored daily productivity.',
      'Delivered personalised sales support while identifying customer needs and promoting retention.',
      'Evaluated processes to identify opportunities for cost reduction and improved efficiency.',
    ],
    tags: ['Warehouse', 'Distribution', 'Staff supervision'],
  },
]

/** The one-page CV, generated from this data by `npm run resume:pdf`. */
export const RESUME_PDF = asset('/resume.pdf')

/**
 * What the work is actually done with: the channels, the software, and the
 * systems that generate the tickets. Grouped so each line is specific, rather
 * than a flat list of everything ever touched.
 */
export const TOOL_GROUPS = [
  { label: 'Support channels', items: ['Phone', 'Email', 'Live chat', 'Video support', 'In person'] },
  { label: 'Software', items: ['Salesforce CRM', 'Microsoft 365', 'Adobe Creative Suite'] },
  { label: 'Systems I support', items: ['Windows', 'macOS', 'iOS', 'Android', 'POS terminals', 'Receipt & label printers'] },
]

export const ABOUT = {
  title: ['Hands-on', 'problem solver'],
  eyebrow: 'About Jack',
  intro:
    'Over fifteen years across customer service, technical support, service coordination and operations, mostly in Springfield, Illinois. I am the person who reads the manual, works out what actually failed, keeps the paperwork straight and explains it to the person waiting on the other side of the counter.',
  stats: [
    { value: 15, label: 'Years in service roles' },
    { value: 11, label: 'Roles across retail and tech' },
    { value: 4, label: 'Platforms supported' },
    { value: 2, label: 'Accreditations held' },
  ],
  values: [
    {
      title: 'Fix the cause',
      body: 'A reset that hides the fault just delays the next ticket. I would rather find the loose connection or the driver that broke.',
    },
    {
      title: 'Write it down',
      body: 'Clear case notes and short how-to guides. Repeat enquiries drop when the answer is already written.',
    },
    {
      title: 'Stay with it',
      body: 'Estimates, approvals, parts, payments and callbacks are part of the job, not an afterthought once the repair is done.',
    },
  ],
  education: [
    {
      school: 'Lawrence Education Center',
      programme: 'General Studies (High School)',
      location: 'Springfield, IL',
      dates: 'January 2004 – December 2006',
    },
    {
      school: 'Capital Area Career Center',
      programme: 'Communication & Media (Trade School)',
      location: 'Springfield, IL',
      dates: 'June 2005 – June 2006',
    },
  ],
  certifications: [
    { name: 'Windows Accreditation', dates: '2022 to present' },
    { name: 'Microsoft 365 Accreditation', dates: '2022 to present' },
  ],
  study: {
    label: 'Studying now',
    title: 'Front-End Development',
    body: 'Currently studying front-end development, alongside the service work above.',
  },
}

export const CONTACT = {
  title: ['Get in', 'touch'],
  eyebrow: 'Contact',
  intro:
    'Looking for someone who can take the ticket, calm the customer, coordinate the job and document the fix? Email or call, and I will reply the same day.',
  openToIntro:
    'Customer service, support, coordination and operations roles, on site around Springfield, Illinois, or remote. Full time, part time and contract work all welcome.',
  openTo: [
    'Customer Service Representative',
    'Customer Support Specialist',
    'Technical Support / Help Desk',
    'Service Coordinator',
    'Operations Coordinator',
    'Administrative Assistant',
    'Quality Assurance Specialist',
    'Inventory / Warehouse Coordinator',
  ],
  availability: ['Full time', 'Part time', 'On site', 'Remote', 'Contract'],
}

export const FOOTER = {
  note: 'Customer service, technical support and operations in Springfield, Illinois. Open to full-time, part-time and contract work, on site or remote.',
  legal: `© ${new Date().getFullYear()} ${SITE.name}`,
}
