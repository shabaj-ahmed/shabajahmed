// ---------------------------------------------------------------------------
// EXPERIENCE AND EDUCATION
//
// Drives the /experience timeline. To add a role, append to `roles`.
// Keep `highlights` to three or four lines. A reader scans this page, they
// do not read it. Detail belongs in a project write-up under /work.
// ---------------------------------------------------------------------------

export type Role = {
  title: string;
  organisation: string;
  /** e.g. "Oct 2017" */
  start: string;
  /** "Present" for a current role. */
  end: string;
  /** One sentence framing the organisation or the remit. */
  summary: string;
  /** Scannable achievements. Lead with the outcome where you can. */
  highlights: string[];
  /** Technologies and methods, shown as small labels. */
  tech?: string[];
};

export const roles: Role[] = [
  {
    title: 'Embedded Software Engineer',
    organisation: 'EnseraDesign',
    start: 'TODO', // TODO: your start date, e.g. 'Nov 2025'
    end: 'Present',
    summary:
      'Embedded software for medical devices, developed under IEC 62304, now broadening into health and consumer products.',
    highlights: [
      'Built an HDLC communications protocol over UART for interfacing with Qt and RTOS-based devices, with a portable core and application logic specific to each device.',
      'Write production firmware in C++ for STM32 targets, including peripheral drivers built on the HAL and LL libraries.',
      'Design software architecture in UML using Enterprise Architect, then implement against it.',
      'Specify and implement software requirements, and verify the implementation against them.',
      'Work to IEC 62304 for medical device software, covering safety classification, architecture and verification.',
    ],
    tech: [
      'C++',
      'STM32',
      'RTOS',
      'HDLC',
      'UART',
      'Qt',
      'IAR Embedded Workbench',
      'Enterprise Architect',
      'IEC 62304',
    ],
  },
  {
    title: 'Doctoral Researcher',
    organisation: 'University of Bristol',
    start: 'Sep 2021', // TODO: confirm. Inferred from your 2025 award date.
    end: 'Sep 2025',   // TODO: confirm
    summary:
      'Designed, built and evaluated a socially assistive robot that supports people in forming lasting health habits.',
    highlights: [
      'Built a robot coaching system on a microservice architecture with MQTT messaging, running autonomously in participants’ homes over a three-week deployment.',
      'Designed and ran a long-term controlled study comparing robot-assisted and screen-only coaching, including questionnaire design and statistical analysis of the results in Python and R.',
      'Published the work and released the full system as open source.',
    ],
    tech: ['Python', 'R', 'MQTT', 'Raspberry Pi', 'Statistical analysis'],
  },
  {
    title: 'Co-Founder',
    organisation: '3D Farms',
    start: 'Feb 2019',
    end: 'Feb 2020',
    summary:
      'Early-stage vertical farming startup on the Fit4Start accelerator programme, tackling food scarcity with indoor growing.',
    highlights: [
      'Led project delivery across hardware and software, from concept to a working aeroponics prototype.',
      'Built an autonomous embedded nutrient control system in C/C++ to optimise plant growth.',
      'Designed the system to cut complexity and upfront capital cost relative to competing products.',
    ],
    tech: ['C/C++', 'Embedded control', 'Sensor integration'],
  },
  {
    title: 'ADAS System Architect',
    organisation: 'Jaguar Land Rover',
    start: 'Oct 2017',
    end: 'Feb 2019',
    summary:
      'System architecture for Advanced Driver Assistance Systems using Model-Based Systems Engineering.',
    highlights: [
      'Owned the signal architecture for over 10,000 automotive signals across multi-network ECU topologies, rationalising definitions to cut redundancy and close traceability gaps.',
      'Automated documentation workflows with VBA against Rhapsody and DOORS, shortening review cycles and improving alignment with external suppliers.',
      'Defined the ADAS division’s formal MBSE process and wrote the training material that embedded it across engineering teams.',
    ],
    tech: ['MBSE', 'SysML', 'IBM Rhapsody', 'DOORS', 'VBA'],
  },
  {
    title: 'Software Engineer Intern',
    organisation: 'Wiresmith Technology',
    start: 'Jul 2017',
    end: 'Sep 2017',
    summary:
      'A specialist firm building National Instruments measurement and control systems for embedded clients.',
    highlights: [
      'Built reusable LabVIEW libraries that improved delivery speed and maintainability across client projects.',
      'Worked in an agile team using Git, object-oriented design and developer testing.',
    ],
    tech: ['LabVIEW', 'LabVIEW FPGA', 'Git'],
  },
];

export type Education = {
  qualification: string;
  institution: string;
  /** e.g. "Awarded 2025" */
  period: string;
  /** Optional honours or distinction line. */
  result?: string;
  summary: string;
  highlights?: string[];
};

export const education: Education[] = [
  {
    qualification: 'PhD in Human-Robot Interaction',
    institution: 'University of Bristol',
    period: 'Awarded 2025',
    summary:
      'Researched how socially assistive robots can influence human behaviour, with a focus on sustaining healthy habits beyond the novelty of a new device.',
    highlights: [
      'Designed and ran empirical studies using both qualitative and quantitative methods.',
      'Built interactive robotic systems supporting personalised dialogue and behaviour tracking.',
    ],
  },
  {
    qualification: 'MEng in Mechanical Engineering',
    institution: 'Cardiff University',
    period: 'TODO', // TODO: graduation year, e.g. '2017'
    result: 'First Class Honours',
    summary:
      'Specialised in mechatronics and control systems, which is where my interest in embedded systems and robotics started.',
    highlights: [
      'Built Cardiff Racing’s first clutch-by-wire system, contributing to Cardiff becoming the first UK university to win Formula Student.',
      'Led the final-year team project, an autonomous search-and-rescue drone that scored the highest mark in the module.',
    ],
  },
];

// ---------------------------------------------------------------------------
// AWARDS AND RECOGNITION
//
// Competition wins and notable work that doesn't have a full write-up. These
// show on /experience rather than /projects, which stays focused on
// documented work. If one of these later gets a write-up, move it into
// src/content/projects/ as an .mdx file and delete it here.
// ---------------------------------------------------------------------------

export type Award = {
  title: string;
  /** e.g. "BrisHacks 2024" */
  context: string;
  /** Year, or whatever period label makes sense. */
  period: string;
  description: string;
  link?: string;
};

export const awards: Award[] = [
  {
    title: 'Winner, webcam exercise game',
    context: 'BrisHacks 2024',
    period: '2024',
    description:
      'A pose-controlled endless runner to get children moving indoors, built to run on a Raspberry Pi. The controller published body poses over MQTT so new games could plug in without touching the tracking code.',
    link: 'https://github.com/shabaj-ahmed/bris_hack_2024',
  },
  {
    title: 'Winner, social care robot',
    context: 'Robotics + Care Hackathon 2023',
    period: '2023',
    description:
      'A companion robot for care settings, with tactile sensing that responded to petting, face tracking to hold eye contact during conversation, and an emergency call-out feature.',
  },
  {
    title: 'First UK team to win Formula Student',
    context: 'Cardiff Racing, clutch-by-wire system',
    period: '2017',
    description:
      'Built Cardiff Racing\u2019s first paddle-shift clutch, replacing a foot pedal whose steel cable kept failing under load. It ran faultlessly through the competition.',
  },
];

// --- Placeholder handling ---------------------------------------------------
//
// Entries you have not filled in yet are marked with the string 'TODO'. These
// helpers make sure a placeholder never renders as the word "TODO" on the live
// site. The field is simply omitted until you replace it. The build prints a
// reminder listing anything still outstanding.

export function isPlaceholder(value?: string): boolean {
  return !value || value.trim().toUpperCase().startsWith('TODO');
}

/** "Oct 2017 to Feb 2019", or just the half that is known. */
export function rolePeriod(role: Role): string {
  const start = isPlaceholder(role.start) ? '' : role.start;
  const end = isPlaceholder(role.end) ? '' : role.end;
  if (start && end) return `${start} to ${end}`;
  return start || end;
}

export function educationPeriod(item: Education): string {
  return isPlaceholder(item.period) ? '' : item.period;
}

/** Build-time reminder. Harmless in the browser; only logs on the server. */
if (typeof window === 'undefined') {
  const outstanding: string[] = [];
  for (const r of roles) {
    if (isPlaceholder(r.start)) outstanding.push(`${r.organisation}: start date`);
    if (r.highlights.some((h) => isPlaceholder(h)))
      outstanding.push(`${r.organisation}: highlights`);
  }
  for (const e of education) {
    if (isPlaceholder(e.period)) outstanding.push(`${e.qualification}: period`);
  }
  if (outstanding.length > 0) {
    console.warn(
      `\n  [content] ${outstanding.length} placeholder(s) in src/content/experience.ts:\n` +
        outstanding.map((o) => `    - ${o}`).join('\n') +
        '\n  These are hidden on the live site until filled in.\n',
    );
  }
}
