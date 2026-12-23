import { FaArrowRight, FaEnvelope } from 'react-icons/fa6';
import StageShell, { CtaLink, Eyebrow } from './StageShell.jsx';

const EMAIL = 'alfredosantos0022@gmail.com';

export default function ContactTransition({ stage, mode, active, onFocusStage }) {
  return (
    <StageShell stage={stage} mode={mode} active={active} onFocusStage={onFocusStage}>
      <div className="mx-auto max-w-3xl text-center">
        <div className="flex justify-center">
          <Eyebrow index="04">What&apos;s next</Eyebrow>
        </div>
        <h2
          id="contact-title"
          data-reveal
          className="text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl"
        >
          Have a project in mind?
          <span className="block bg-gradient-to-r from-sky-300 via-indigo-300 to-violet-300 bg-clip-text text-transparent">
            Let&apos;s build it together.
          </span>
        </h2>
        <p data-reveal className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
          I&apos;d love to hear from you!
        </p>
        <div data-reveal className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <CtaLink href="#details">
            Contact options
            <FaArrowRight aria-hidden="true" className="text-xs transition-transform group-hover:translate-x-1" />
          </CtaLink>
          <CtaLink href={`mailto:${EMAIL}`} variant="ghost">
            <FaEnvelope aria-hidden="true" className="text-xs" />
            {EMAIL}
          </CtaLink>
        </div>
      </div>
    </StageShell>
  );
}
