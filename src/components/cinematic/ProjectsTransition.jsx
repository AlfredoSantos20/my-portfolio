import { FaArrowDown, FaArrowUpRightFromSquare } from 'react-icons/fa6';
import StageShell, { CtaLink, Eyebrow } from './StageShell.jsx';
import { featuredProjects, projectStats, thumbOf } from '../../data/projects.js';

const firstSentence = (text) => {
  const match = text.match(/^.*?(?<!\b(?:Inc|Corp|Co|Ltd|Jr|Sr))\.(?=\s|$)/);
  return match ? match[0] : text;
};

function FeaturedCard({ project, index }) {
  return (
    <article
      data-card
      data-depth={['0.8', '1.2', '1'][index % 3]}
      className="cine-glass group relative flex w-full min-w-0 flex-col overflow-hidden rounded-3xl transition-colors duration-500 hover:-translate-y-1.5 hover:border-indigo-300/40 hover:shadow-[0_30px_80px_-30px_rgba(99,102,241,0.7)] focus-within:ring-2 focus-within:ring-cyan-300/70 md:w-auto md:max-w-none"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-[#0a1024]">
          <img
            src={thumbOf(project.image)}
            alt={`${project.title} website screenshot`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
          />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070b1d] via-transparent to-transparent" />
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-cyan-300/90">
          {project.type === 'mobile' ? 'Mobile App' : 'Web Development'}
        </p>
        <h3 className="mt-2 text-base font-semibold leading-snug text-white sm:text-lg">
          {/* Stretched link: the whole card is clickable, but there is a single, well-named link */}
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
          >
            {project.title}
            <span className="sr-only"> (opens live site in a new tab)</span>
          </a>
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-300">{firstSentence(project.description)}</p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
            {project.tech.slice(0, 3).map((tech) => (
              <li key={tech} className="rounded-full border border-indigo-300/20 bg-indigo-400/10 px-2 py-0.5 text-[11px] text-slate-300">
                {tech}
              </li>
            ))}
          </ul>
          <FaArrowUpRightFromSquare
            aria-hidden="true"
            className="shrink-0 text-sm text-slate-300 transition-colors group-hover:text-cyan-300"
          />
        </div>
      </div>
    </article>
  );
}

export default function ProjectsTransition() {
  return (
    <StageShell id="work">
      <div className="mb-6 flex flex-col gap-3 md:mb-10 md:flex-row md:items-end md:justify-between">
        <div>
          <Eyebrow index="03">Selected work</Eyebrow>
          <h2 id="work-title" data-reveal className="text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Things I&apos;ve built &amp; shipped.
          </h2>
        </div>
        <div data-reveal className="hidden md:block">
          <CtaLink href="#projects" variant="ghost">
            Explore all {projectStats.total} projects
            <FaArrowDown aria-hidden="true" className="text-xs" />
          </CtaLink>
        </div>
      </div>

      {/* Featured projects */}
      <div className="grid gap-5 md:grid-cols-3">
        {featuredProjects.map((project, index) => (
          <FeaturedCard key={project.title} project={project} index={index} />
        ))}
      </div>

      <div data-reveal className="mt-6 md:hidden">
        <CtaLink href="#projects" variant="ghost" className="w-full">
          Explore all {projectStats.total} projects
          <FaArrowDown aria-hidden="true" className="text-xs" />
        </CtaLink>
      </div>
    </StageShell>
  );
}
