export interface Project {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  year: string;
  description: string;
  story: string[];
  role: string;
  stack: string[];
  bg: string;
  bgImage?: string;
  bgGif?: string;
  gifPortrait?: boolean;
  accentColor: string;
  textAccent: string;
  externalUrl?: string;
}

export const PROJECTS: Project[] = [
  {
    slug: "lanlord",
    number: "01 / 03",
    title: "LANLORD",
    subtitle: "Network bandwidth management & monitoring",
    year: "2024",
    role: "Security · Network Engineering",
    description:
      "Windows network management tool for monitoring and controlling bandwidth across connected devices. Features ARP spoofing-based throttling, real-time visualization, device discovery, and comprehensive security monitoring.",
    story: [
      "Network control is a skill that requires understanding packet interception, ARP spoofing mechanics, and real-time bandwidth monitoring. LanLord demonstrates proficiency in low-level network operations and Windows system programming—critical knowledge for anyone serious about cybersecurity.",
      "Built in C# leveraging Npcap for packet capture, the tool identifies connected devices, profiles their behavior, and allows administrators to throttle speeds or block access entirely. The architecture handles device discovery, vendor identification via IEEE OUI lookups, and maintains persistent device profiles.",
      "This project bridges offensive and defensive security: understanding how to intercept and throttle network traffic teaches you how to recognize and defend against the same techniques. It's practical knowledge that translates directly to network security hardening.",
    ],
    stack: ["C#", "Npcap", "ARP Spoofing", "Windows API", "Network Analysis"],
    bg: "linear-gradient(160deg, #0A0A14 0%, #140A1E 40%, #060606 100%)",
    bgImage: "/lanlord.png",
    accentColor: "#FF6B35",
    textAccent: "#FF8C5A",
    externalUrl: "https://github.com/brandodt/LanLord",
  },
  {
    slug: "gofit",
    number: "02 / 03",
    title: "GOFIT",
    subtitle: "AI-powered fitness tracking mobile app",
    year: "2024",
    role: "Full-stack Mobile · AI Integration",
    description:
      "Cross-platform fitness tracking and diet planning app built with React Native. Combines personalized workout programming, AI food recognition, activity logging, and gamification to keep users motivated.",
    story: [
      "Fitness technology requires understanding both mobile development and API integration for AI services. GoFit demonstrates full-stack mobile capabilities: responsive UI design, data persistence, real-time tracking, and seamless integration with external AI services for food recognition.",
      "Built with React Native and Expo for true cross-platform reach, the app uses TypeScript for type safety and NativeWind (Tailwind for React Native) for consistent styling. The architecture separates concerns cleanly while remaining flexible enough for rapid feature iteration.",
      "The gamification system with badges and streak tracking teaches an important lesson: user engagement isn't just about features—it's about psychology and motivation. Understanding what keeps users coming back is as valuable as the technical implementation.",
    ],
    stack: ["React Native", "Expo", "TypeScript", "NativeWind", "React Navigation"],
    bg: "linear-gradient(160deg, #0A1408 0%, #12201E 40%, #060606 100%)",
    bgImage: "/memento.png",
    accentColor: "#00D084",
    textAccent: "#00D084",
    externalUrl: "https://github.com/brandodt/gofit-app",
  },
  {
    slug: "snappack",
    number: "03 / 03",
    title: "SNAPPACK",
    subtitle: "Print-ready photo layout generator",
    year: "2024",
    role: "Full-stack · Design Engineering",
    description:
      "Browser-based photo package generator producing professional 300 DPI layouts on 4×6 inch canvas. Supports 8 template packages with real-time preview, drag-and-drop uploads, and direct printing.",
    story: [
      "Print design in the browser is a technical challenge that requires understanding DPI scaling, Canvas API manipulation, and user experience under constraints. SnapPack solves the problem of generating professional photo outputs without requiring expensive design software.",
      "Built with Vite + React 19 for performance with Tailwind CSS v4 for styling and the HTML5 Canvas API for the heavy lifting. The architecture handles real-time DPI calculations, template selection, image trimming, and print-ready output generation—all client-side for instant feedback.",
      "This project demonstrates that good design often comes from solving real problems elegantly. Eight carefully-designed templates cover common use cases (passport photos, photo strips, grids), and the UI respects user intent without getting in the way. Shipping means seeing what users actually need.",
    ],
    stack: ["React 19", "Vite", "Tailwind CSS", "Canvas API", "TypeScript"],
    bg: "linear-gradient(160deg, #140A14 0%, #1E0A2D 40%, #060606 100%)",
    bgImage: "/snappack.png",
    accentColor: "#9D4EDD",
    textAccent: "#C77DFF",
    externalUrl: "https://github.com/brandodt/snap-pack",
  },
];

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  prev: Project | null;
  next: Project | null;
} {
  const idx = PROJECTS.findIndex((p) => p.slug === slug);
  return {
    prev: idx > 0 ? PROJECTS[idx - 1] : null,
    next: idx < PROJECTS.length - 1 ? PROJECTS[idx + 1] : null,
  };
}
