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
        <p>I started designing interfaces at ARUX Studio in 2018. I wanted to build the interactions I was drawing in Figma, so I learned to code. In 2022 I joined Flexlab Studio, where I designed screens, built them in React and tested them across devices.</p>
        <p>At Arohon I work on what happens when a driver accepts a trip just as the rider loses signal. At Flexpoint the question is often simpler. If you’re buying a PDF, why should you see a calendar?</p>
        <p>I’m open to product engineering roles and take on selected design and development contracts. <a href="/services" style={{ textDecoration: "underline" }}>Hire me for a project</a> or <a href={profileLinks.email} style={{ textDecoration: "underline" }}>email me about a role</a>.</p>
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
            <p>A teammate and I built Acadentra. The university used our seating plans outside three exam rooms during midterms.</p>
            <a href="https://www.linkedin.com/feed/update/urn:li:activity:7535080300775682048/" className="text-link" target="_blank" rel="noreferrer">See the seating plans <ArrowUpRight size={16} aria-hidden /></a>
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
