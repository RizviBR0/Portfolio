export const email = "sabbirh9990@gmail.com";

export const profileLinks = {
  email: `mailto:${email}`,
  phone: "tel:+8801815507808",
  whatsapp: "https://wa.me/8801815507808",
  github: "https://github.com/RizviBR0",
  linkedin: "https://www.linkedin.com/in/sabbirrizvi/",
  facebook: "https://facebook.com/rizvibr0",
  resume: "https://drive.google.com/file/d/1d2j3ROXkfSnsD4AiGyU_-bmoM_ZSf6He/view?usp=sharing",
  arohon: "https://arohon.co/about",
} as const;

export const experience = [
  {
    company: "Arohon",
    role: "Co-Founder & Head of Engineering",
    dates: "Feb 2026 – Present",
    detail: "I lead engineering for the rider and driver apps. I work on booking, routing and live trip updates in React Native and Expo, and build the Next.js tools our support team uses to review rides.",
  },
  {
    company: "Flexpoint",
    role: "Co-Founder",
    dates: "Apr 2025 – Present",
    detail: "I design and build the storefront and checkout for creators selling digital products, events and services. I use the same React components in the setup flow and the dashboard creators use every day.",
  },
  {
    company: "Flexlab Studio",
    role: "Frontend Developer, UI/UX Designer & QA Tester",
    dates: "Jan 2022 – Sep 2025",
    detail: "I mapped out user flows, built responsive interfaces with React and Next.js and tested them across screen sizes before release.",
  },
  {
    company: "ARUX Studio",
    role: "UI/UX Designer",
    dates: "Jan 2018 – Jan 2022",
    detail: "I worked with clients in Bangladesh and abroad. I turned wireframes into prototypes in Figma and Adobe XD, tested them with users and worked with developers on the final screens.",
  },
];

export const certificates = [
  ["Introduction to Front-End Development", "Meta", "92a88f22e2159668743f1cce25fe0723"],
  ["Foundations of User Experience Design", "Google", "d87530fcd9154e9cab343c2874d963c6"],
  ["Foundations of Cybersecurity", "Google", "03512055f777d011c40c895cde9dc765"],
  ["Start the UX Design Process", "Google", "4d1717f08b590287d7ba6ed94a0a5b7a"],
] as const;
