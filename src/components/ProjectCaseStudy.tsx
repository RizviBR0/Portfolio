import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { RiAppleFill, RiGithubFill, RiGooglePlayFill } from "@remixicon/react";
import { projects } from "../data/projectsData";
import type { ProjectItem } from "../types/project";
import { Gallery } from "./Gallery";
import { Reveal } from "./Reveal";
import { Navbar } from "./Navbar";

const woffFix = "https://github.com/RizviBR0/Woff/commit/0620faeeee42572b69ccfecdd926fb8b7a81cdf7";
const woffTest = woffFix + "#diff-bea4987476a749ce9286c41ff0c57288700ce29542c9d8fed6cd84b58cfbc1ca";

export function ProjectCaseStudy({ project }: { project: ProjectItem }) {
  const position = projects.indexOf(project);
  const previous = projects[(position + projects.length - 1) % projects.length];
  const next = projects[(position + 1) % projects.length];
  return (
    <>
      <Navbar />
      <article className={`case ${project.slug}`}>
        <a href="/#projects" className="text-link"><ArrowLeft size={17} aria-hidden />All work</a>
        <header>
          <h1>{project.name}</h1>
          <p>{project.summary}</p>
          <div className="case-actions">
            <a href={project.link} className="ink-button" target="_blank" rel="noreferrer">
              {project.slug === "woff-space" ? "Try Woff Space" : "Visit " + project.name}<ArrowUpRight size={16} aria-hidden />
            </a>
            {project.slug === "woff-space" && (
              <>
                <a href={woffFix} className="text-link" target="_blank" rel="noreferrer">View the fix <ArrowUpRight size={16} aria-hidden /></a>
                <a href={woffTest} className="text-link" target="_blank" rel="noreferrer">Regression test <ArrowUpRight size={16} aria-hidden /></a>
              </>
            )}
            {project.stores && (
              <div className="store-links" style={{ flexWrap: "wrap" }}>
                <a href={project.stores.android} className="text-link" target="_blank" rel="noreferrer">
                  <RiGooglePlayFill size={19} aria-hidden />{project.slug === "arohon" ? "Rider" : "Google Play"}
                </a>
                {project.slug === "arohon" && <a href="https://play.google.com/store/apps/details?id=com.arohon.driver" className="text-link" target="_blank" rel="noreferrer">
                  <RiGooglePlayFill size={19} aria-hidden />Driver
                </a>}
                <a href={project.stores.ios} className="text-link" target="_blank" rel="noreferrer">
                  <RiAppleFill size={21} aria-hidden />App Store
                </a>
              </div>
            )}
            {project.githubLink && <a href={project.githubLink} className="text-link" target="_blank" rel="noreferrer">
              <RiGithubFill size={19} aria-hidden />Source code
            </a>}
          </div>
        </header>
        <Gallery items={project.gallery} title={project.name + " gallery"} mobile={project.slug === "arohon"} />
        <div className="case-notes">
          <dl>
            <dt>My role</dt><dd>{project.role}</dd>
            {project.slug === "arohon" && <>
              <dt>Android downloads</dt>
              <dd>10K+ for each app on Google Play, December 2026</dd>
              <dt>Company</dt>
              <dd><a className="text-link" href="https://arohon.co/about" target="_blank" rel="noreferrer">Meet the team <ArrowUpRight size={16} aria-hidden /></a></dd>
            </>}
            {project.focus && <><dt>My focus</dt><dd>{project.focus}</dd></>}
            {project.since && <><dt>Started</dt><dd>{project.since}</dd></>}
            {project.stack && <><dt>Built with</dt><dd>{project.stack.join(", ")}</dd></>}
          </dl>
          <div>
            {project.story.map(({ title, text, detail, example }) => (
              <section key={title}>
                <Reveal><h2>{title}</h2></Reveal>
                <p>{text}</p>
                {detail && <p>{detail}</p>}
                {example && (
                  <table className="case-example">
                    <caption>{example.caption}</caption>
                    <thead>
                      <tr>{example.columns.map(column => <th scope="col" key={column}>{column}</th>)}</tr>
                    </thead>
                    <tbody>
                      {example.rows.map(([label, description]) => (
                        <tr key={label}>
                          <th scope="row">{label}</th>
                          <td>{description}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </section>
            ))}
          </div>
        </div>
        <nav className="pagination" aria-label="Other case studies">
          <a href={`/projects/${previous.slug}`}><ArrowLeft aria-hidden />{previous.name}</a>
          <a href={`/projects/${next.slug}`}>{next.name}<ArrowRight aria-hidden /></a>
        </nav>
      </article>
    </>
  );
}
