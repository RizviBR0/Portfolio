import type { ProjectItem } from "../types/project";
import flexpoint from "../assets/sites/flexpoint.jpg";
import flexpointMobile from "../assets/sites/flexpoint-mobile.jpg";
import flexpointOffers from "../assets/sites/flexpoint-offers.jpg";
import linquo from "../assets/sites/linquo.jpg";
import linquoMobile from "../assets/sites/linquo-mobile.jpg";
import linquoInbox from "../assets/sites/linquo-inbox.jpg";
import selliumDashboard from "../assets/sites/sellium-dashboard.jpg";
import selliumVariants from "../assets/sites/sellium-variants.jpg";
import selliumOrders from "../assets/sites/sellium-orders.jpg";
import selliumMobile from "../assets/sites/sellium-mobile.jpg";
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
    label: "Rider, driver and support apps",
    link: "https://arohon.co/",
    stores: {
      android: "https://play.google.com/store/apps/details?id=com.arohon.customer",
      ios: "https://apps.apple.com/us/app/arohon/id6779647566",
    },
    role: "Co-Founder & Head of Engineering",
    since: "February 2026",
    summary: "I co-founded Arohon and lead engineering. A single booking has to make sense on two phones and at the support desk. I built the rider and driver apps and the dashboard our team uses to check a trip.",
    stack: ["React Native", "Expo", "TypeScript", "Kotlin", "Next.js", "Supabase", "PostgreSQL"],
    story: [
      {
        title: "When the rider loses signal",
        text: "A driver accepts a trip just as the rider loses signal. The driver is already on the way, but the rider’s screen still says they’re looking for a ride. I built the reconnect logic so the rider sees the accepted trip when the phone comes back online. Otherwise, they might book again while the first driver is on the way.",
        example: {
          caption: "One acceptance, three views",
          columns: ["View", "What matters after acceptance"],
          rows: [
            ["Rider", "Show that a driver is on the way and where to meet them. A stale search screen could prompt a second request."],
            ["Driver", "Keep the accepted pickup in view while the rider reconnects."],
            ["Support", "Check which trip the rider is calling about and whether a driver accepted it."],
          ],
        },
      },
      {
        title: "Before the ride",
        text: "In the rider app, I work on the map, route, fare estimates and bidding. After the rider picks a vehicle, the app needs to find a driver and keep the pickup location current. I use React Native and Expo across both apps, with Kotlin for native Android features.",
        detail: "The pickup pin does two jobs. It gives the rider a starting point for comparing fares, then becomes the place a driver actually travels to. A pin on the wrong side of a busy road can look close enough on a map and still make the pickup difficult.",
      },
      {
        title: "The view from support",
        text: "When a rider calls about a trip, our team needs to see what happened. I build the Next.js dashboard they use to check a ride, review payments and resolve support requests. The same tools help the team verify drivers and manage deliveries.",
        detail: "Consider a rider who calls about a charge after a pickup falls through. The team needs to check the trip and the payment separately. Knowing that a driver accepted the request only answers the first half of the question.",
      },
    ],
    gallery: [
      { src: booking, alt: "Arohon’s route map with vehicle choices, pickup times and fares" },
      { src: home, alt: "Arohon home screen with rides, intercity trips, rentals and delivery options" },
      { src: parcel, alt: "Arohon’s instant and regular parcel delivery choices" },
    ],
  },
  {
    slug: "woff-space",
    name: "Woff Space",
    label: "File sharing and live notes",
    link: "https://woff-three.vercel.app/",
    githubLink: "https://github.com/RizviBR0/Woff",
    role: "Design & full-stack development",
    since: "November 2025",
    summary: "I built Woff Space to send files and notes together. A client can open the room and download the work without signing up.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL", "TipTap"],
    story: [
      {
        title: "Why did I have to refresh to see an edit?",
        text: "I opened a room in two sessions. Both showed up as online. When I saved an edit in one, the other kept showing the old note until I reloaded it. The change was already in Postgres.",
        detail: "Supabase takes the token it has when subscribe() runs. Sometimes the listener started while the token was still on the way. I moved the first subscription behind the session check. My test holds that check open and closes the room in one run. When the token arrives, the open room should subscribe once and the closed one should never subscribe.",
      },
      {
        title: "Sharing the files",
        text: "Sending a file often means sending a second message to explain it. I put files, rich-text notes, links and code in a temporary room. To move from laptop to phone, scan a QR code or enter the four-digit room code.",
        detail: "For a design handoff, I can put a ZIP of the assets beside a note explaining which logo belongs on a dark background. When the client opens the room on another device, the explanation travels with the files.",
      },
      {
        title: "Skipping the sign-up screen",
        text: "I used anonymous sessions in Supabase so someone can create a space in one click. PostgreSQL policies keep track of who can change its contents, and a recovery key lets an owner get back in after clearing their browser.",
      },
      {
        title: "If the connection drops",
        text: "For large files I added resumable uploads with progress, cancel and retry controls. For smaller pieces of work, like a half-written note, the editor keeps a local draft while the device is offline.",
        example: {
          caption: "What survives an interruption?",
          columns: ["Interruption", "Recovery path"],
          rows: [
            ["Upload stalls", "Use the progress indicator to see where the transfer stopped and retry the upload from the point it reached."],
            ["Editor goes offline", "Keep the unfinished note on that device as a local draft. Other people in the room can’t rely on seeing those edits yet."],
            ["Browser data is cleared", "Use the recovery key to regain ownership. It can restore access to the room, but it can’t bring back a draft stored only in the browser."],
          ],
        },
      },
    ],
    gallery: [
      { src: woff, alt: "The Woff Space home page with controls to start or join a room" },
      { src: room, alt: "Woff’s mobile file sharing and room entry screens" },
      { src: rooms, alt: "Light and dark versions of the Woff Space interface" },
    ],
  },
  {
    slug: "flexpoint",
    name: "Flexpoint",
    label: "Storefronts and checkout",
    link: "https://www.flexpoint.store/",
    role: "Co-Founder, product design & development",
    focus: "Storefronts, creator tools and checkout",
    stack: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Figma"],
    summary: "A creator can sell a PDF and a coaching call on the same page. Only one needs a calendar. I co-founded Flexpoint and took the storefront and checkout from Figma into React.",
    story: [
      {
        title: "One link, different kinds of work",
        text: "A teacher might sell a workbook and offer an hour of coaching on the same page. I design the storefront so a visitor coming from a social profile can tell what they’ll get and what to do next, even on a small screen.",
        detail: "On a phone, the difference between “Study guide” and “Exam prep” can be hard to read at a glance. A format and a unit make the choice concrete. One offer is a PDF the student can use today. The other takes 30 minutes of their time.",
      },
      {
        title: "From setup to a live store",
        text: "I work from the first wireframes in Figma through to the React components. I reuse those components in the setup flow and the creator dashboard so editing an offer feels familiar the second time around.",
        detail: "The first time through setup, the creator is deciding how to describe an offer. Later they might only want to correct the duration of a call. Keeping the same fields and controls in both places gives them a familiar route back to that detail.",
      },
      {
        title: "A checkout that fits the offer",
        text: "With a digital guide, the next thing a buyer needs is the file. With a coaching session, they need a time that works. I build the steps around that difference, from choosing a slot or a download to seeing what happens after payment.",
        example: {
          caption: "Two paths through checkout",
          columns: ["Offer", "What the buyer needs"],
          rows: [
            ["PDF guide", "Confirm which guide they’re buying, pay, then find the download. A calendar would add a step with no purpose."],
            ["Coaching call", "See the session length and choose an available time before paying. The confirmation needs to make the appointment easy to check."],
          ],
        },
      },
    ],
    gallery: [
      { src: flexpoint, alt: "Flexpoint’s storefront introduction for creators selling courses, downloads and bookings" },
      { src: flexpointOffers, alt: "Booking a paid call and delivering a digital product on Flexpoint" },
      { src: flexpointMobile, alt: "Flexpoint’s mobile landing page with the creator signup action" },
    ],
  },
  {
    slug: "linquo",
    name: "Linquo",
    label: "Chat widget integration",
    link: "https://www.linquo.app/",
    role: "Frontend integration",
    focus: "Live chat, accessibility and loading performance",
    stack: ["React", "TypeScript", "Linquo widget"],
    summary: "Linquo brings AI answers and human support into one inbox. I integrated its live chat into this portfolio so you can ask about a project while you’re looking at it.",
    story: [
      {
        title: "A conversation in context",
        text: "If you have a question about a project, the Live chat button at the bottom of the page opens Linquo right here. On the team side, the inbox shows the conversation, the visitor’s details and which chats need a person to take over.",
        detail: "The boundary of my work was the portfolio page. Linquo handles the conversation. I control when the browser starts loading chat, how a visitor opens it and what they can do if the third-party script never responds.",
      },
      {
        title: "Loading chat on demand",
        text: "I kept the chat script out of the initial page load. The first click loads the widget, and I wait for its launcher to appear before opening the conversation. Later clicks reopen the same widget.",
        example: {
          caption: "From the first click to an open chat",
          columns: ["State", "Portfolio behavior"],
          rows: [
            ["First visit", "Leave the chat script unloaded while the visitor browses projects."],
            ["Opening", "Load the script and wait for both the launcher element and the widget’s open method. The first click should be enough."],
            ["Ready", "Call the existing widget directly when the visitor comes back."],
            ["Unavailable", "Offer email if the script fails or the widget takes longer than 12 seconds to become ready."],
          ],
        },
      },
      {
        title: "A way in from the keyboard",
        text: "I added a label to the chat launcher, gave the embedded window a title and made the launcher respond to Enter and Space. If the widget can’t start, I replace the loading message with a direct email link.",
        detail: "The launcher appears after the page has rendered, so adding a label to the original footer button only covers part of the interaction. I also watch for the controls Linquo inserts and apply the keyboard behavior when they appear.",
      },
    ],
    gallery: [
      { src: linquoInbox, alt: "Linquo’s shared inbox with a customer conversation, AI reply and team handoff controls" },
      { src: linquo, alt: "Linquo’s Chat widget integration overview on desktop" },
      { src: linquoMobile, alt: "Linquo on mobile with the chat launcher in the lower corner" },
    ],
  },
  {
    slug: "sellium",
    name: "Sellium",
    label: "Seller dashboard UX",
    link: "https://www.sellium.store/",
    role: "Seller dashboard UX",
    focus: "Product setup, inventory and order tracking",
    summary: "Sellium gives each vendor a storefront and a dashboard to run it. I focused on the work behind the counter, from listing a shirt in five sizes to finding a paid order that still needs to ship.",
    story: [
      {
        title: "What’s happening in my store?",
        text: "I wanted sellers to see what customers see. The dashboard pairs a storefront preview with the store’s live status and domain. Below it, recent orders and top products give the sales totals some context. A seller can spot a popular item, then open the catalog to check its stock.",
        detail: "A store owner checking a slow sales day has two different questions. Can customers reach the store? If so, what are they buying? That’s why the preview and domain sit above the sales breakdown. They give the seller a place to start before interpreting the numbers.",
      },
      {
        title: "One size list for a whole collection",
        text: "A seller listing ten shirts could end up typing the same five sizes ten times. I wanted them to do that work once. Sellers can save a size range as a template and select it for each shirt. They can also look up an existing SKU to fill in product details before setting the price and stock.",
        detail: "The reusable part is the list of options. Two shirts can both run from XS to XL and have completely different quantities left in medium. The seller still needs to check the stock for the item they’re listing.",
      },
      {
        title: "Paid and still waiting to ship",
        text: "An order can be paid while the parcel is still on the packing table. That distinction shaped how I approached the orders screen. Separate payment and order filters let a seller find paid orders still in processing. When a buyer asks about a charge, the seller can search by transaction ID.",
        example: {
          caption: "Three questions at the orders desk",
          columns: ["Seller’s question", "Where to look"],
          rows: [
            ["What can I pack?", "Filter for paid orders still in processing to build a packing list."],
            ["Has this parcel left?", "Check the order status. A successful charge alone can’t tell the buyer whether the parcel shipped."],
            ["Which order was charged?", "Search by the transaction ID on the buyer’s receipt, especially when the same person has placed several orders."],
          ],
        },
      },
    ],
    gallery: [
      { src: selliumDashboard, alt: "Sellium dashboard mockup with a sample storefront, recent orders and top products" },
      { src: selliumVariants, alt: "Variant template mockup with reusable sizes, colors and materials for a sample catalog" },
      { src: selliumOrders, alt: "Orders mockup showing separate shipping and payment states for sample purchases" },
      { src: selliumMobile, alt: "Sellium’s mobile login form and guidance for sellers working with a team" },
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
        example: {
          caption: "Finding a pink mobile interface",
          columns: ["Control", "How it changes the results"],
          rows: [
            ["Color", "Start with pink to recover a visual detail even when the project title says nothing about color."],
            ["Category and tool", "Narrow the set to mobile work made in Figma if those details sound familiar."],
            ["Sort order", "Bring the most viewed matches to the top without losing the filters you just chose."],
          ],
        },
      },
      {
        title: "Beyond the thumbnail",
        text: "A single image rarely shows an entire interaction. I designed the project page around a gallery, with room for a description, a palette and a conversation. Creators can add or revise work in a separate Studio dashboard.",
        detail: "Take a checkout redesign. The cover might show the finished order, while the interesting decision sits two screens earlier, where the buyer chooses a delivery option. The gallery gives the designer space to show that sequence and explain the choice alongside it.",
      },
      {
        title: "Who can change what",
        text: "I built the interface in Next.js and wrote the REST API in Express. The server checks the signed-in user’s permissions before changing a project. Moderators have their own tools to review reports and manage content.",
        detail: "Studio and the public gallery are two ways into the same project. Hiding an edit control on the public page helps readers focus, but anyone can send a request directly to the API. That’s why the permission check lives in Express.",
      },
    ],
    gallery: [
      { src: loome, alt: "Loome home page with a pink illustrated hero and browsing controls" },
      { src: showcase, alt: "A published design on Loome, shown on mobile and desktop" },
      { src: studio, alt: "Loome’s gallery, landing page and project views" },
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
        detail: "The delay is a tradeoff. A long pause makes the feed feel unresponsive, while an immediate request spends time searching for fragments the reader is still typing. Keeping the category control beside the query also gives readers a way to narrow a broad term.",
      },
      {
        title: "Picking up a conversation",
        text: "An interesting discussion can disappear down a busy feed. I added a personal dashboard where founders can revisit comments they’ve left, edit submissions and find the ideas they’ve shared.",
        example: {
          caption: "Returning to an idea a week later",
          columns: ["What I remember", "Where I’d start"],
          rows: [
            ["The subject", "Use a keyword and category in the public feed when I can remember the topic but forget the title."],
            ["The feedback I gave", "Find my comment in the dashboard and use it to pick up the discussion, even if the idea has slipped down the feed."],
            ["The pitch I wrote", "Open my submissions to revise the original idea after reading the feedback."],
          ],
        },
      },
      {
        title: "Editing your own work",
        text: "I designed the submission flow in React and built the API with Node.js and Express. The API verifies the user’s session and checks ownership before it lets anyone update an idea or comment in MongoDB.",
        detail: "One discussion can have several owners at the content level. If I leave a comment on another founder’s pitch, I should be able to fix a typo in my reply without gaining permission to rewrite their pitch. The API has to check the specific record being edited.",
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
