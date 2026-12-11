/**
 * Public project detail content.
 * Only projects with published: true are generated as public static routes.
 * UNO Global and Freebuff are intentionally kept as unpublished drafts until
 * Edi supplies and approves the final edits and project descriptions.
 */
export type ProjectVisual = {
  src: string;
  alt: string;
  caption: string;
};

export type ProjectSection = {
  eyebrow: string;
  title: string;
  body: string;
  points?: string[];
};

export type ProjectDetail = {
  slug: string;
  published: boolean;
  brand: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  summary: string;
  projectType: string;
  role: string;
  poster: string;
  video?: string;
  videoLabel?: string;
  disclosure: string;
  facts: { label: string; value: string }[];
  sections: ProjectSection[];
  visuals?: ProjectVisual[];
  externalLinks?: { label: string; url: string }[];
  nextActionLabel?: string;
};

export const projects: ProjectDetail[] = [
  {
    slug: 'kami-so',
    published: true,
    brand: 'KAMI.so',
    eyebrow: 'INDEPENDENT PRODUCT DEMO SAMPLE',
    title: '3 things you should stop losing.',
    subtitle: 'Turning scattered saves into a product story.',
    summary:
      'A creator-led product demo concept built around a familiar digital habit: saving screenshots, links, and useful information to revisit later, then struggling to find them again.',
    projectType: 'Independent concept / spec work',
    role: 'Independently created video sample',
    poster: '/images/kami-so-poster.jpg',
    video: '/videos/kami-so-sample.mp4',
    videoLabel: 'Watch the KAMI.so independent product demo sample',
    disclosure:
      'This is an independently created concept video for portfolio demonstration. It was not commissioned by, produced in partnership with, or endorsed by KAMI.so. The product is shown as the subject of a creative sample, not as a paid testimonial.',
    facts: [
      { label: 'FORMAT', value: 'Vertical short-form video' },
      { label: 'DURATION', value: '37 seconds' },
      { label: 'RESOLUTION', value: '1080 × 1920' },
      { label: 'FRAME RATE', value: '30 FPS' },
    ],
    sections: [
      {
        eyebrow: '01 / THE STARTING POINT',
        title: 'Begin with a frustration people already recognize.',
        body:
          'Useful information often gets scattered across a phone: screenshots to revisit, saved links, and small thoughts that seem important at the time. The concept starts with that everyday behavior instead of opening with a list of product features.',
      },
      {
        eyebrow: '02 / THE CREATIVE IDEA',
        title: 'A direct hook makes the problem instantly relatable.',
        body:
          'The opening line, “3 things you should STOP LOSING,” creates a simple reason to keep watching. It frames the product around a familiar user problem: keeping track of things worth coming back to.',
      },
      {
        eyebrow: '03 / THE STORY FLOW',
        title: 'Move from scattered information to a product demonstration.',
        body:
          'The video builds a short narrative before showing the interface. This lets the audience understand why the product is relevant before seeing how it is presented.',
        points: [
          'Hook: introduce the three things people often lose track of.',
          'Problem: show useful information scattered across the phone.',
          'Product: demonstrate the “text Kami anything” capture idea shown in the video.',
          'Close: connect the workflow to finding saved information later.',
        ],
      },
      {
        eyebrow: '04 / PRODUCTION APPROACH',
        title: 'Creator-led delivery supported by product-interface footage.',
        body:
          'The sample combines an on-camera presenter with screen-led product visuals and in-video messaging. The contrast keeps the video personal while giving the product demonstration a clear visual role.',
      },
    ],
    visuals: [
      {
        src: '/images/work/kami-frame-hook.jpg',
        alt: 'Opening frame of the KAMI.so sample showing the line 3 things you should stop losing.',
        caption: '01 — OPEN WITH A RECOGNIZABLE HOOK',
      },
      {
        src: '/images/work/kami-frame-scattered.jpg',
        alt: 'KAMI.so sample illustrating screenshots, saved links, and notes scattered across a phone.',
        caption: '02 — MAKE THE PROBLEM VISIBLE',
      },
      {
        src: '/images/work/kami-frame-capture.jpg',
        alt: 'KAMI.so sample demonstrating the text Kami anything concept.',
        caption: '03 — SHOW THE PRODUCT IDEA',
      },
      {
        src: '/images/work/kami-frame-retrieve.jpg',
        alt: 'Closing frame of the KAMI.so sample showing the find it later message.',
        caption: '04 — CLOSE ON THE USER BENEFIT',
      },
    ],
    nextActionLabel: 'Discuss a product video project',
  },
  {
    slug: 'native-academy',
    published: true,
    brand: 'Native Academy',
    eyebrow: 'IN-HOUSE CONTENT CASE STUDY',
    title: 'Short videos. Longer conversations.',
    subtitle: 'A caption-led short-form content approach.',
    summary:
      'An in-house content format pairing short, silent videos with text-in-frame messaging and longer captions that carry the explanation. Edi handled the end-to-end content development and writing.',
    projectType: 'In-house content work',
    role: 'End-to-end content development and copywriting',
    poster: '/images/native-academy-vibe-coding.jpg',
    disclosure:
      'These examples were created as in-house content for Native Academy. They are not presented as external client work or as an independent UGC commission.',
    facts: [
      { label: 'VIDEO LENGTH', value: 'Typically 8–11 seconds' },
      { label: 'VIDEO STYLE', value: 'Silent / no spoken dialogue' },
      { label: 'IN-FRAME COPY', value: 'Hook and key message' },
      { label: 'CAPTION', value: 'Long-form explanation' },
    ],
    sections: [
      {
        eyebrow: '01 / THE FORMAT',
        title: 'Use the video to earn attention, then let the caption do the teaching.',
        body:
          'The selected format uses a short 8–11 second clip without spoken dialogue. Text placed inside the video introduces the idea, while the caption expands it with context, explanation, and practical takeaways.',
      },
      {
        eyebrow: '02 / END-TO-END OWNERSHIP',
        title: 'One connected process, from the first idea to the final caption.',
        body:
          'Edi wrote the content end to end. The work covered the initial idea, creative angle, hook, in-frame text, and the complete long-form caption. The video and caption were treated as two parts of one message rather than separate deliverables.',
        points: [
          'Content ideation and topic selection.',
          'Creative angle and hook development.',
          'Text-in-frame writing for the short video.',
          'Long-form caption writing and message development.',
        ],
      },
      {
        eyebrow: '03 / CONTENT THEMES',
        title: 'Make practical topics easy to stop for and worth reading.',
        body:
          'The examples include beginner-facing technology education, such as choosing a starting stack for vibe coding, and career education, such as communicating clearly in an interview. The short video introduces the topic; the caption supplies the fuller lesson.',
      },
      {
        eyebrow: '04 / WHAT THIS WORK DEMONSTRATES',
        title: 'Short-form execution backed by complete copywriting.',
        body:
          'This body of work demonstrates the ability to build a content idea across formats: a fast visual hook, concise in-frame messaging, and a longer written explanation. The selected posts also generated audience comments and interaction; exact performance figures are not included in this case study.',
      },
    ],
    visuals: [
      {
        src: '/images/native-academy-vibe-coding.jpg',
        alt: 'Native Academy short-form content about choosing a beginner vibe-coding tool stack.',
        caption: 'TECH & AI EDUCATION',
      },
      {
        src: '/images/native-academy-interview.jpg',
        alt: 'Native Academy short-form content about answering a recruiter interview question.',
        caption: 'CAREER EDUCATION',
      },
    ],
    externalLinks: [
      { label: 'View selected Reel 01', url: 'https://www.instagram.com/reel/DY9nsucj15w/' },
      { label: 'View selected Reel 02', url: 'https://www.instagram.com/reel/DXtnv1KiaBU/' },
    ],
    nextActionLabel: 'Discuss content strategy or copywriting',
  },
  // Add the final edited projects here and set published: true when Edi approves:
  // {
  //   slug: 'uno-global', published: false, ...
  // },
  // {
  //   slug: 'freebuff', published: false, ...
  // },
];
