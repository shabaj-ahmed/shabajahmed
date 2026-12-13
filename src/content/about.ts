// ---------------------------------------------------------------------------
// HOMEPAGE INTRODUCTION
//
// The prose section at the top of the homepage. Edit the paragraphs here
// rather than in src/app/page.tsx.
//
// Current work is not here: it lives in src/content/current.ts and renders
// as tiles below this section.
// ---------------------------------------------------------------------------

export type AboutSection = {
  heading: string;
  paragraphs: string[];
};

export const aboutSections: AboutSection[] = [
  {
    heading: 'About Me',
    paragraphs: [
      "I'm an Embedded Software Engineer at EnseraDesign with a background in Human-Robot Interaction. My experience spans embedded systems, software and app development, mechanical design, electronics, and robotics, along with systems engineering and research. I enjoy building technology that supports people in practical and meaningful ways, particularly in health, wellbeing, and assistive technology contexts.",
      "I approach engineering from a human-centred perspective. I like working on systems where hardware, sensing, and software come together, and I'm comfortable collaborating across disciplines to take ideas from concept to working prototypes.",
    ],
  },
];
