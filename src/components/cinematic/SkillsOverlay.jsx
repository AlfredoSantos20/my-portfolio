import StageShell, { Eyebrow } from './StageShell.jsx';
import { techGroups } from '../../data/techStack.js';



function TechChip({ item }) {
  const Icon = item.icon;
  return (
    <li
      className={`group/chip flex items-center gap-2 rounded-xl border px-2.5 py-1.5 text-xs transition-all duration-300 hover:-translate-y-0.5 sm:px-3 sm:py-2 sm:text-[13px] ${
        item.core
          ? 'border-indigo-300/40 bg-indigo-400/10 text-white shadow-[0_0_24px_-8px_rgba(129,140,248,0.9)]'
          : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white'
      }`}
    >
      {Icon ? (
        <Icon
          aria-hidden="true"
          className="h-3.5 w-3.5 shrink-0 opacity-80 transition-[opacity,filter] duration-300 group-hover/chip:opacity-100 sm:h-4 sm:w-4"
          style={{ color: item.color }}
        />
      ) : (
        <img src={item.image} alt="" aria-hidden="true" loading="lazy" className="h-3.5 w-3.5 shrink-0 object-contain sm:h-4 sm:w-4" />
      )}
      <span>{item.name}</span>
      {item.core && <span className="sr-only">(core specialization)</span>}
    </li>
  );
}

export default function SkillsOverlay() {
  return (
    <StageShell id="skills">
      <div className="mb-6 flex flex-col gap-3 md:mb-10 md:flex-row md:items-end md:justify-between">
        <div>
          <Eyebrow index="02">Tech stack</Eyebrow>
          <h2 id="skills-title" data-reveal className="text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            The tools I build with.
          </h2>
        </div>
        <p data-reveal className="hidden max-w-sm text-sm leading-relaxed text-slate-400 sm:block">
          Highlighted: my core specialization —{' '}
          <span className="text-indigo-200">React.js, Tailwind CSS, NestJS and PostgreSQL</span>.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 md:gap-4 lg:grid-cols-4">
        {techGroups.map((group, index) => (
          <article
            key={group.title}
            data-card
            data-depth={index % 2 ? '1.2' : '0.8'}
            className="cine-glass group rounded-2xl p-3.5 transition-colors duration-300 hover:border-indigo-300/30 sm:p-5"
          >
            <h3 className="text-sm font-semibold text-white sm:text-base">{group.title}</h3>
            <p className="mt-1 hidden text-xs text-slate-400 md:block">{group.blurb}</p>
            <ul className="mt-3 flex flex-wrap gap-1.5 sm:mt-4 sm:gap-2" aria-label={`${group.title} technologies`}>
              {group.items.map((item) => (
                <TechChip key={item.name} item={item} />
              ))}
            </ul>
          </article>
        ))}
      </div>
    </StageShell>
  );
}
