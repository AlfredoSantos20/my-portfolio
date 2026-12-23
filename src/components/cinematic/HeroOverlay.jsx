import { FaChevronDown } from 'react-icons/fa6';

export default function HeroOverlay({ still }) {
  return (
    <div className="intro-copy">
      <div className="intro-greeting">
        <h1 id="intro-title">Hello, I&apos;m Alfredo.</h1>
        <p className="mt-2 text-sm font-medium tracking-wide text-sky-100 sm:text-base">Full Stack Developer</p>
      </div>
      {!still && (
        <>
          <p className="intro-identity opacity-0">I Build Digital Experiences.</p>
          <p className="intro-invite opacity-0">
            Explore My Work.
            <FaChevronDown aria-hidden="true" className="mx-auto mt-4 text-sm text-cyan-100" />
          </p>
        </>
      )}
    </div>
  );
}
