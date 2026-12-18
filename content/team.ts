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
      "Samantha Harrington is the visual force behind VEYR. With a BFA in Graphic Design and over a decade across brand identity, campaigns, web design, print, and large-format work, she shapes how a brand looks, feels, and shows up everywhere it needs to.",
      "Her background spans creative project management at Millennium Agency, design for brands like Harley-Davidson and Planet Fitness, and ongoing digital/SEO work — plus photography when the story needs a lens. Off the clock she’s on two wheels, knows cars inside out, and wears a lot of black (not goth — just cool).",
    ],
    traits: ["Brand identity", "Campaigns & web design", "Photography"],
  },
  {
    name: "Pathana",
    role: "Full Stack Engineer",
    accent: "teal",
    bio: [
      "Pathana Chonmany is the engineering half of VEYR. A full stack engineer and digital designer who’s been building for the web since age 10, she bridges design and technology — shipping polished, accessible experiences from front end to back end.",
      "Her work spans federal and nonprofit platforms, award-winning CMS builds, and modern stacks like React, TypeScript, and Node. Off the clock she’s gaming, outdoors, at the gym, or chasing the next adrenaline hit — same tomboy energy as Sam, allergic to fluff.",
    ],
    traits: ["Full-stack builds", "Design + code", "Performance-minded"],
  },
];
