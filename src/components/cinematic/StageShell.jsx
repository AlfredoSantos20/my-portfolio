export default function StageShell({ id, children }) {
  return (
    <section id={id} data-stage={id} aria-labelledby={id + '-title'} tabIndex={-1}>
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">{children}</div>
    </section>
  );
}

export function Eyebrow({ index, children }) {
  return (
    <p data-reveal className="mb-4 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.32em] text-cyan-300/90 sm:text-xs">
      {index && <span className="text-violet-300/80">{index}</span>}
      <span aria-hidden="true" className="h-px w-8 bg-gradient-to-r from-cyan-300/80 to-violet-400/0" />
      {children}
    </p>
  );
}

const CTA_STYLES = {
  primary:
    'bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500 text-white shadow-[0_10px_40px_-10px_rgba(99,102,241,0.8)] hover:shadow-[0_14px_50px_-10px_rgba(139,92,246,0.95)] hover:-translate-y-0.5',
  ghost:
    'border border-white/15 bg-white/[0.04] text-slate-100 hover:border-cyan-300/50 hover:bg-white/[0.08] hover:-translate-y-0.5',
  text: 'px-1 text-slate-300 underline-offset-8 hover:text-cyan-200 hover:underline',
};

export function CtaLink({ href, variant = 'primary', children, className = '', ...rest }) {
  const base =
    variant === 'text'
      ? 'inline-flex items-center gap-2 py-3 text-sm font-medium transition-colors'
      : 'group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 sm:text-[15px]';
  return (
    <a href={href} className={`${base} ${CTA_STYLES[variant]} ${className}`} {...rest}>
      {children}
    </a>
  );
}
