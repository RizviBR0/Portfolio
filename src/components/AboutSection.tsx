import { ArrowUpRight } from "lucide-react";
import { certificates, experience, profileLinks } from "../data/siteData";
import { Accordion, AccordionItem } from "../vendor/boardui/accordion";
import { Reveal } from "./Reveal";
import cng from "../assets/arohon/cng.webp";

export function AboutSection() {
  return (
    <section id="about" className="about-section" aria-labelledby="about-title">
      <div className="bio">
        <Reveal><h2 id="about-title">A little <em>about me</em></h2></Reveal>
        <p>I’m Sabbir Hossain Rizvi, a full-stack developer and product engineer. I started in UI/UX design in 2018. I wanted to build the interactions I was drawing in Figma, so I learned to code.</p>
        <p>These days I split my time between two products I co-founded. At Arohon, I work on rides and deliveries in Bangladesh. At Flexpoint, I build storefronts for creators.</p>
        <p>I take on freelance projects in web and mobile development, UI/UX, logo and brand design, and AI integration. <a href="/services" style={{textDecoration: "underline"}}>Explore my services</a></p>
        <a className="text-link" href={profileLinks.linkedin} target="_blank" rel="noreferrer">
          Find me on LinkedIn <ArrowUpRight size={18} aria-hidden />
        </a>
      </div>
      <div className="career">
        <h3>Experience</h3>
        <Accordion indicator="plus" allowsMultipleExpanded>
          {experience.map(({ company, role, dates, detail }) => (
            <AccordionItem headingLevel={4} id={company} key={company}
              title={<span className="row-title">{company}<small>{dates}</small></span>} description={role}>
              <p>{detail}</p>
              {company === "Arohon" && (
                <a className="ride-link" href="/projects/arohon">
                  <img src={cng} alt="" width="42" loading="lazy" />
                  Inside Arohon <ArrowUpRight size={16} aria-hidden />
                </a>
              )}
            </AccordionItem>
          ))}
        </Accordion>
        <h3 id="education">Education</h3>
        <Accordion indicator="plus">
          <AccordionItem headingLevel={4} id="degree" title="Stamford University Bangladesh"
            description="B.Sc. in Computer Science & Engineering">
            <p>January 2023 – February 2027 (expected)</p>
            <p>My university projects include Acadentra, an exam planner, and Ulala AI, a chatbot that answers questions using university sources.</p>
          </AccordionItem>
          <AccordionItem headingLevel={4} id="certificates" title="Professional certificates" description="Google and Meta">
            {certificates.map(([name, provider, code]) => (
              <a className="certificate" key={code} target="_blank" rel="noreferrer" href={`https://coursera.org/share/${code}`}>
                <span>{name}<small>{provider}</small></span><ArrowUpRight size={17} aria-hidden />
              </a>
            ))}
          </AccordionItem>
        </Accordion>
      </div>
    </section>
  );
}
