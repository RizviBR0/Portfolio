import { ArrowUpRight, ArrowRight } from "lucide-react";
import { Accordion, AccordionItem } from "../vendor/boardui/accordion";
import { projects, campusProjects } from "../data/projectsData";
import { Reveal } from "./Reveal";
import type { ProjectItem } from "../types/project";

function ProjectTile({ project }: { project: ProjectItem }) {
  return (
    <a className={`project-tile ${project.slug}`} href={`/projects/${project.slug}`}>
      <div className="tile-art" aria-hidden="true">
        {project.slug === "arohon" ? (
          <div className="screens">
            {project.gallery.slice(0, 2).map(({ src }) => (
              <div className="phone" key={src}><img src={src} alt="" loading="lazy" /></div>
            ))}
          </div>
        ) : (
          <img src={project.gallery[0].src} alt="" loading="lazy" />
        )}
      </div>
      <div className="tile-caption">
        <div>
          <h3>{project.name}</h3>
          <p>{project.label}</p>
        </div>
        <span className="round-arrow"><ArrowUpRight size={20} aria-hidden /></span>
      </div>
    </a>
  );
}

export function ProjectsSection() {
  const more = projects.slice(3);
  return (
    <section className="work-section" id="projects" aria-labelledby="work-title">
      <Reveal><h2 id="work-title">Selected <em>work</em></h2></Reveal>
      <div className="work-grid">
        {projects.slice(0, 3).map((project, i) => (
          <Reveal key={project.slug} delay={i * 70}>
            <ProjectTile project={project} />
          </Reveal>
        ))}
      </div>
      <div className="more-work">
        {more.map((project) => (
          <a key={project.slug} className="project-link" href={`/projects/${project.slug}`}>
            <span className="row-title">{project.name}<small>{project.label}</small></span>
            <ArrowUpRight size={21} aria-hidden />
          </a>
        ))}
        <Accordion indicator="plus">
          {campusProjects.map(({ name, label, text, stack, action, href }) => (
            <AccordionItem id={name} key={name} title={<span className="row-title">{name}<small>{label}</small></span>}>
              <div className="row-detail">
                <p>{text}</p>
                <p>{stack}</p>
                <a className="text-link" href={href} target="_blank" rel="noreferrer">
                  {action}<ArrowUpRight size={17} aria-hidden />
                </a>
              </div>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
      <a className="archive-link" href="#designs">Browse the design archive <ArrowRight aria-hidden size={16} /></a>
    </section>
  );
}
