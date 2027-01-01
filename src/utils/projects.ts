import { getAssetPath } from "./paths";

export interface Project {
  id: string;
  title: string;
  screenshotSrc: string;
  /** Which part of the screenshot stays visible when the card crops it. */
  screenshotFocus?: "center" | "left-top";
  demoUrl?: string;
  repoUrl?: string;
  tags?: string[];
}

export const projects: Project[] = [
  {
    id: "1",
    title: "NWTG Wrapped - I made my coding agents watch all of S1 and S2 of my favourite quiz show",
    screenshotSrc: getAssetPath("/assets/nwtg-wrapped.webp"),
    demoUrl: "https://claude.ai/artifact/1R9Xb5irm8BvD2wMPMXejE",
    tags: ["Data Storytelling", "Interactive Quiz"],
  },
  {
    id: "2",
    title: "TBPN Ultradome - run the studio in a pixel art browser game",
    screenshotSrc: getAssetPath("/assets/tbpn-ultradome.webp"),
    demoUrl: "https://tbpn-ultradome.vercel.app/",
    tags: ["Pixel Art", "Browser Game"],
  },
  {
    id: "3",
    title: "Anystring - strum anything like a guitar",
    screenshotSrc: getAssetPath("/assets/anystring.webp"),
    demoUrl: "https://prayush21.github.io/anystring-web/",
    repoUrl: "https://github.com/prayush21/anystring",
    tags: ["Computer Vision", "MediaPipe", "Python", "TypeScript"],
  },
  {
    id: "4",
    title: "Cursor Scroll - a LinkedIn to X Chrome Extension",
    screenshotSrc: getAssetPath("/assets/cursor-scroll.png"),
    screenshotFocus: "left-top",
    repoUrl: "https://github.com/prayush21/cursor-x",
    tags: ["Chrome Extension", "JavaScript", "CSS"],
  },
  {
    id: "5",
    title: "Linked-inator - LinkedIn profiles for famous people who never had one",
    screenshotSrc: getAssetPath("/assets/linked-inator.webp"),
    screenshotFocus: "left-top",
    demoUrl: "https://corposlops.vercel.app",
    tags: ["Parody", "JavaScript", "CSS"],
  },
  {
    id: "6",
    title: "Connect Signull - a multiplayer word game",
    screenshotSrc: getAssetPath("/assets/connect-signull-3.png"),
    demoUrl: "https://connect-signull.vercel.app/",
    repoUrl: "https://github.com/prayush21/connect-a-fun-social-game",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    id: "7",
    title: "Connect - a collaborative word game (Prototype)",
    screenshotSrc: getAssetPath("/assets/connect-screenshot.png"),
    demoUrl: "https://connect-38fe1.web.app/",
    repoUrl: "https://github.com/prayush21/connect-a-fun-social-game",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    id: "8",
    title: "Netflix-like Video Player Chrome Extension",
    screenshotSrc: getAssetPath("/assets/n-player-logo.png"),
    demoUrl:
      "https://chromewebstore.google.com/detail/hglkjjlgpdiaohggjagghfnmihmdljoi?utm_source=item-share-cb",
    repoUrl: "https://github.com/prayush21/video-player-chrome-extension",
  },
  {
    id: "9",
    title: "Feedback Pulse - Product Feedback Agent",
    screenshotSrc: getAssetPath("/assets/feedback-pulse-screenshot.png"),
    demoUrl: "https://feedback-pulse.prayushdave.workers.dev/",
    repoUrl: "https://github.com/prayush21/product-feedback-agent",
  },

  {
    id: "10",
    title: "Cricket D3 (Dismissal Distribution Dashboard)",
    screenshotSrc: getAssetPath("/assets/cricket-tera-dashboard.png"),
    repoUrl: "https://github.com/prayush21/cricket-tera",
    tags: ["Python", "Data Analysis & Visualization", "PostgresDB"],
  },
  {
    id: "11",
    title: "Wordle for Mom",
    screenshotSrc: getAssetPath("/assets/wordle-clone-image.png"),
    demoUrl: "https://wordleforreal.netlify.app/",
    repoUrl: "https://github.com/prayush21/wordle-react",
    tags: ["Creative Coding", "Typescript", "React"],
  },
  {
    id: "12",
    title: "Weather Dashboard",
    screenshotSrc: getAssetPath("/assets/weather-app-ss.png"),
    demoUrl: "https://weather-app-zeta-silk-68.vercel.app/",
    repoUrl: "https://github.com/prayush21/weather-app",
    tags: ["React", "Redux", "OpenWeather API"],
  },
];
