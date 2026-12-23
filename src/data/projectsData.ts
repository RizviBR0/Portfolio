import type { ProjectItem } from "../types/project";
import booking from "../assets/arohon/5.jpg";
import home from "../assets/arohon/3.jpg";
import parcel from "../assets/arohon/4.jpg";
import loome from "../assets/p3/p3-1.webp";
import showcase from "../assets/p3/p3-2.webp";
import studio from "../assets/p3/p3-3.webp";
import woff from "../assets/p2/p2-1.webp";
import room from "../assets/p2/p2-2.webp";
import rooms from "../assets/p2/p2-3.webp";
import ideas from "../assets/p1/p1-1.webp";
import themes from "../assets/p1/p1-2.webp";
import dark from "../assets/p1/p1-3.webp";

export const projects: ProjectItem[] = [
  {
    slug: "arohon",
    name: "Arohon",
    label: "Rides and deliveries in Bangladesh",
    link: "https://arohon.co/",
    stores: {
      android: "https://play.google.com/store/apps/details?id=com.arohon.customer",
      ios: "https://apps.apple.com/us/app/arohon/id6779647566",
    },
    role: "Co-Founder & Head of Engineering",
    since: "February 2026",
    summary: "I lead engineering at Arohon. I write code for the rider and driver apps and build the tools our team uses to manage trips.",
    stack: ["React Native", "Expo", "TypeScript", "Kotlin", "Next.js", "Supabase", "PostgreSQL"],
    story: [
      {
        title: "Two phones, one trip",
        text: "A driver accepts a trip just as the rider loses signal. The driver is already on the way, but the rider’s screen still says they’re looking for a ride. Part of my job is making sure both phones show the same trip when the connection comes back.",
      },
      {
        title: "Before the ride",
        text: "In the rider app, I work on the map, route, fare estimates and bidding. After the rider picks a vehicle, the app needs to find a driver and keep the pickup location current. I use React Native and Expo across both apps, with Kotlin for native Android features.",
      },
      {
        title: "The view from support",
        text: "When a rider calls about a trip, our team needs to see what happened. I build the Next.js dashboard they use to check a ride, review payments and resolve support requests. The same tools help the team verify drivers and manage deliveries.",
      },
    ],
    gallery: [
      { src: booking, alt: "Arohon’s route map with vehicle choices, pickup times and fares" },
      { src: home, alt: "Arohon home screen with rides, intercity trips, rentals and delivery options" },
      { src: parcel, alt: "Arohon’s instant and regular parcel delivery choices" },
    ],
  },
  {
    slug: "loome",
    name: "Loome",
    label: "A place to discover design work",
    link: "https://loome-client.vercel.app/",
    githubLink: "https://github.com/RizviBR0/loome-client",
    role: "Design & full-stack development",
    since: "July 2026",
    summary: "I built Loome so designers can search by color, tool or category, then open a project to see the work behind a single thumbnail.",
    stack: ["Next.js", "TypeScript", "Node.js", "Express", "MongoDB", "Better Auth"],
    story: [
      {
        title: "Looking for a color",
        text: "Sometimes I remember a shade of pink or the tool a designer used, but can’t remember the project’s name. I made those details searchable in Loome. People can narrow a search by color, category, tool and date, then sort by views or likes.",
      },
      {
        title: "Beyond the thumbnail",
        text: "A single image rarely shows an entire interaction. I designed the project page around a gallery, with room for a description, a palette and a conversation. Creators can add or revise work in a separate Studio dashboard.",
      },
      {
        title: "Who can change what",
        text: "I built the interface in Next.js and wrote the REST API in Express. The server checks the signed-in user’s permissions before changing a project. Moderators have their own tools to review reports and manage content.",
      },
    ],
    gallery: [
      { src: loome, alt: "Loome home page with a pink illustrated hero and browsing controls" },
      { src: showcase, alt: "A published design on Loome, shown on mobile and desktop" },
      { src: studio, alt: "Loome’s gallery, landing page and project views" },
    ],
  },
  {
    slug: "woff-space",
    name: "Woff Space",
    label: "Share files without signing up",
    link: "https://woff-three.vercel.app/",
    githubLink: "https://github.com/RizviBR0/Woff",
    role: "Design & full-stack development",
    since: "November 2025",
    summary: "I built Woff Space so a client can open a link, pick up a file and read the instructions in the same browser tab.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL", "TipTap"],
    story: [
      {
        title: "One room for the handoff",
        text: "Sending a file often means sending a second message to explain it. I put files, rich-text notes, links and code in a temporary room. To move from laptop to phone, scan a QR code or enter the four-digit room code.",
      },
      {
        title: "Skipping the sign-up screen",
        text: "I used anonymous sessions in Supabase so someone can create a space in one click. PostgreSQL policies keep track of who can change its contents, and a recovery key lets an owner get back in after clearing their browser.",
      },
      {
        title: "If the connection drops",
        text: "For large files I added resumable uploads with progress, cancel and retry controls. For smaller pieces of work, like a half-written note, the editor keeps a local draft while the device is offline.",
      },
    ],
    gallery: [
      { src: woff, alt: "The Woff Space home page with controls to start or join a room" },
      { src: room, alt: "Woff’s mobile file sharing and room entry screens" },
      { src: rooms, alt: "Light and dark versions of the Woff Space interface" },
    ],
  },
  {
    slug: "ideavault",
    name: "IdeaVault",
    label: "A feedback space for founders",
    link: "https://ideavault-client-kmh1.vercel.app/",
    githubLink: "https://github.com/RizviBR0/ideavault-client",
    role: "Design & full-stack development",
    since: "May 2026",
    summary: "I built IdeaVault for founders to publish early ideas, get feedback and come back to the discussions they’ve joined.",
    stack: ["Next.js", "React", "Express", "Node.js", "MongoDB", "Better Auth"],
    story: [
      {
        title: "Finding an idea",
        text: "I kept search and category filters next to the public feed. The interface waits for a short pause in typing before asking the server for matches, so a search doesn’t send a request for every keystroke.",
      },
      {
        title: "Picking up a conversation",
        text: "An interesting discussion can disappear down a busy feed. I added a personal dashboard where founders can revisit comments they’ve left, edit submissions and find the ideas they’ve shared.",
      },
      {
        title: "Editing your own work",
        text: "I designed the submission flow in React and built the API with Node.js and Express. The API verifies the user’s session and checks ownership before it lets anyone update an idea or comment in MongoDB.",
      },
    ],
    gallery: [
      { src: ideas, alt: "IdeaVault’s startup discovery page illustrated with a team discussing an idea" },
      { src: themes, alt: "IdeaVault’s submission and discovery pages in light and dark themes" },
      { src: dark, alt: "The dark theme of IdeaVault’s desktop home page" },
    ],
  },
];

export const campusProjects = [
  {
    name: "Acadentra",
    label: "Exam scheduling and seating plans",
    href: "https://www.linkedin.com/feed/update/urn:li:activity:7535080300775682048/",
    text: "Al-Amin Hossain Soyaib and I built this for our final project at Stamford University Bangladesh. I worked on the scheduling worksheet, bulk seat assignments and printable lists. Faculty used our plans outside three exam rooms during midterms.",
    stack: "Next.js, TypeScript and PostgreSQL",
    action: "Read the project post",
  },
  {
    name: "Ulala AI",
    label: "A university Q&A assistant",
    href: "https://ulalaai.vercel.app/",
    text: "A teammate and I built a chatbot for questions about courses, admissions and university policies. It looks up relevant passages in the university’s own material before answering. We also built an importer so the team can update the sources without changing any code.",
    stack: "Next.js, FastAPI, LangChain, ChromaDB and Groq",
    action: "Open Ulala AI",
  },
];
