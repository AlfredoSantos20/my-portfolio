import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import sequence from '../../data/sequence.json';
import { useCinematicMode } from './useCinematicMode.js';
import ScrollSequenceCanvas from './ScrollSequenceCanvas.jsx';
import HeroOverlay from './HeroOverlay.jsx';

gsap.registerPlugin(ScrollTrigger);

export default function CinematicScrollExperience() {
  const { mode, tier } = useCinematicMode();
  const track = useRef(null);
  const viewport = useRef(null);
  const canvas = useRef(null);
  const still = mode === 'static';

  useLayoutEffect(() => {
    if (still) return;
    const context = gsap.context(() => {
      const camera = { progress: 0 };
      const story = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: track.current,
          start: 'top top',
          end: () => '+=' + (track.current.offsetHeight - viewport.current.offsetHeight),
          scrub: window.matchMedia('(pointer: coarse)').matches ? 0.16 : 0.32,
        },
      });

      // Hold the last frame through the final tenth of the sticky scroll.
      story.to(camera, {
        progress: 1, duration: 0.9,
        onUpdate: () => canvas.current?.setProgress(camera.progress),
      }, 0);
      story.to('.intro-greeting', { opacity: 0, y: -18, duration: 0.09 }, 0.08);
      // Leave stretches of uninterrupted camera travel between captions.
      for (const [selector, start, exit] of [['.intro-identity', 0.32, 0.49], ['.intro-invite', 0.69, 0.84]]) {
        story.fromTo(selector, { opacity: 0, y: 20, scale: 0.985 },
          { opacity: 1, y: 0, scale: 1, ease: 'power1.out', duration: 0.07 }, start);
        story.to(selector, { opacity: 0, y: -14, duration: 0.06 }, exit);
      }
      story.to('.intro-blend', { opacity: 1, ease: 'sine.inOut', duration: 0.1 }, 0.9);
    }, track);
    return () => context.revert();
  }, [still]);

  return (
    <section id="home" ref={track} className="intro-track" data-still={still} aria-labelledby="intro-title">
      <div className="intro-viewport" ref={viewport}>
        {still ? (
          <img src={sequence.poster} alt="" className="absolute inset-0 size-full object-cover" />
        ) : (
          <ScrollSequenceCanvas ref={canvas} tier={sequence.tiers[tier]} tierName={tier} poster={sequence.poster} />
        )}
        <HeroOverlay still={still} />
        {!still && <div aria-hidden="true" className="intro-blend bg-grid-light absolute inset-0 pointer-events-none opacity-0" />}
      </div>
    </section>
  );
}
