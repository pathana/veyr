import type { Accent } from "@/lib/accents";

export type Founder = {
  name: string;
  role: string;
  accent: Accent;
  bio: string[];
  traits: string[];
};

export const founders: Founder[] = [
  {
    name: "Sam",
    role: "Art Director",
    accent: "magenta",
    bio: [
      "Sam Harrington is the visual force behind VEYR. With a BA in Graphic Design and over a decade in the field, she shapes how brands look, feel, and show up across identity, campaigns, web, print, and large-format work.",
      "She and Pathana met in college. Her background spans creative project management at Millennium Agency, design for brands like Harley-Davidson and Planet Fitness, and ongoing digital/SEO work — plus photography when the story needs a lens. Off the clock she’s on two wheels, knows cars inside out, and wears a lot of black (not goth — just cool).",
    ],
    traits: ["Brand identity", "Campaigns & web design", "Photography"],
  },
  {
    name: "Pathana",
    role: "Full Stack Engineer",
    accent: "teal",
    bio: [
      "Pathana Chonmany is the engineering half of VEYR. She’s been building for the web since age 10, holds a BS in Web Design & Interactive Media and a master’s from Harvard, and bridges design and technology — shipping polished, accessible experiences from front end to back end.",
      "She and Sam met in college. Her work spans federal and nonprofit platforms, award-winning CMS builds, and modern stacks like React, TypeScript, and Node. Off the clock she’s gaming, outdoors, at the gym, or chasing the next adrenaline hit — same tomboy energy as Sam, allergic to fluff.",
    ],
    traits: ["Full-stack builds", "Design + code", "Performance-minded"],
  },
];
