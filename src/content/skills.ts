// ---------------------------------------------------------------------------
// SKILLS
//
// Shown on the homepage.
//
// "Disciplines" comes first and deliberately so: it is the quickest way to
// show the breadth of the work, which the groups below it then qualify. The
// order runs from current focus to earliest background.
//
// The groups after it stay short. They list what the work is actually made
// of, not everything that has ever been used. Standards tied to one domain,
// such as IEC 62304, live on the experience page instead, so that the
// homepage does not read as medical-only.
// ---------------------------------------------------------------------------

export type SkillGroup = {
  label: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    label: 'Disciplines',
    items: [
      'Embedded software',
      'Robotics',
      'Systems engineering',
      'App and UI development',
      'Electronics',
      'Mechanical engineering',
      'Research',
    ],
  },
  {
    label: 'Languages',
    items: ['C++', 'C', 'Python', 'Dart', 'R'],
  },
  {
    label: 'Embedded',
    items: [
      'STM32',
      'RTOS',
      'Driver development (HAL and LL)',
      'Communication protocols',
      'Real-time systems',
    ],
  },
  {
    label: 'Research methods',
    items: [
      'Human-robot interaction',
      'Human-computer interaction',
      'User studies',
      'Survey and questionnaire design',
      'Semi-structured interviews',
      'Quantitative analysis',
      'Qualitative analysis',
    ],
  },
  {
    label: 'Tools and frameworks',
    items: [
      'IAR Embedded Workbench',
      'Enterprise Architect',
      'Flutter',
      'Qt',
      'Git',
      'CI/CD',
    ],
  },
  {
    label: 'Process',
    items: [
      'Requirements engineering',
      'UML software design',
      'Software verification',
    ],
  },
];
