import React, { useEffect, useState } from 'react';
import {
  FaHome,
  FaUser,
  FaProjectDiagram,
  FaEnvelope,
  FaFacebookF,
  FaLinkedinIn,
  FaGithub,
  FaInstagram,
  FaCode,
} from 'react-icons/fa';


/**
 * `href` is where the link goes; `sections` are the page anchors (in document order)
 * that should highlight it.
 */
const NAV_ITEMS = [
  { key: 'home', label: 'Home', href: '#home', sections: ['home'], icon: FaHome },
  { key: 'about', label: 'About', href: '#about', sections: ['about'], icon: FaUser },
  { key: 'skills', label: 'Skills', href: '#skills', sections: ['skills', 'services'], icon: FaCode },
  { key: 'projects', label: 'Projects', href: '#work', sections: ['work', 'projects', 'github'], icon: FaProjectDiagram },
  { key: 'contact', label: 'Contact Me', mobileLabel: 'Contact', href: '#contact', sections: ['next', 'contact'], icon: FaEnvelope },
];

const SECTION_ORDER = NAV_ITEMS.map(item => item.href.slice(1));
const navKeyFor = (sectionId) => NAV_ITEMS.find((item) => item.sections.includes(sectionId))?.key ?? '';

const Navbar = () => {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    let raf = 0;

    // The section whose anchor most recently passed 40% of the viewport is "current".
    const update = () => {
      raf = 0;

      const line = window.innerHeight * 0.4;
      let current = 'home';
      for (const id of SECTION_ORDER) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActiveSection(navKeyFor(current));
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const linkClass = (key) =>
    `relative font-semibold transition font-['Poppins'] after:absolute after:-bottom-1.5 after:left-0 after:h-[2px] after:rounded-full after:bg-gradient-to-r after:from-cyan-400 after:to-violet-500 after:transition-all after:duration-300 ${
      activeSection === key
        ? 'text-cyan-600 dark:text-[#67E8F9] after:w-full'
        : 'text-gray-600 hover:text-cyan-500 dark:text-[#A8B5C7] dark:hover:text-[#22D3EE] after:w-0 hover:after:w-full'
    }`;

  const mobileLinkClass = (key) =>
    `flex flex-col items-center justify-center text-[11px] font-medium gap-1 flex-1 min-w-0 py-2 rounded-xl transition duration-300 font-['Poppins'] ${
      activeSection === key
        ? 'bg-cyan-100 text-cyan-600 shadow-sm dark:bg-[#0A1728] dark:text-[#67E8F9]'
        : 'text-gray-600 hover:text-cyan-400 dark:text-[#A8B5C7] dark:hover:text-[#22D3EE]'
    }`;

  const githubURL = import.meta.env.VITE_GITHUB_URL || 'https://github.com/AlfredoSantos20';
  const facebookURL = import.meta.env.VITE_FACEBOOK_URL;
  const instagramURL = import.meta.env.VITE_INSTAGRAM_URL;
  const linkedinURL = import.meta.env.VITE_LINKEDIN_URL;

  const socials = [
    { href: githubURL, label: 'GitHub', icon: <FaGithub size={18} /> },
    { href: facebookURL, label: 'Facebook', icon: <FaFacebookF size={18} /> },
    { href: instagramURL, label: 'Instagram', icon: <FaInstagram size={20} /> },
    { href: linkedinURL, label: 'LinkedIn', icon: <FaLinkedinIn size={18} /> },
  ].filter((social) => social.href);



  return (
    <>
      {/* Desktop Navbar */}
      <header data-intro={activeSection === 'home'}
        className="hidden md:flex fixed top-3 rounded-full left-1/2 transform -translate-x-1/2 z-50 items-center justify-center px-3 py-2 bg-blue-50/60 backdrop-blur-lg w-[96%] max-w-[920px] border border-gray-200/50 dark:bg-[#060d1f]/75 dark:border-white/10"
      >
        <div className="flex items-center justify-between w-full px-2 gap-2 max-w-[920px] mx-auto">
          <a href="#home" className="flex-shrink-0" aria-label="Alfredo Santos — back to top">
            <img src="/assets/images/mylogs.png" alt="" className="w-11 h-11 rounded-full object-cover" />
          </a>

          <nav aria-label="Primary" className="flex items-center justify-center gap-3 lg:gap-7 text-[15px]">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.key}
                href={item.href}
                className={linkClass(item.key)}
                aria-current={activeSection === item.key ? 'location' : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1 text-gray-600 dark:text-[#A8B5C7]">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${social.label} (opens in a new tab)`}
                className="p-2 rounded-full hover:text-cyan-500 dark:hover:text-[#22D3EE] hover:bg-cyan-50 dark:hover:bg-white/5 transition-colors cursor-pointer"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </header>

      {/* Mobile Navbar */}
      <nav
        data-intro={activeSection === 'home'}
        aria-label="Primary"
        className="fixed bottom-4 left-1/2 -translate-x-1/2 w-[94%] max-w-md bg-blue-50/80 backdrop-blur-md shadow-xl border border-gray-200 rounded-2xl flex justify-around items-center py-2.5 px-1 md:hidden z-50 dark:bg-[#060d1f]/90 dark:border-white/10"
      >
        {NAV_ITEMS.map((item) => (
          <a key={item.key} href={item.href} className={mobileLinkClass(item.key)} aria-current={activeSection === item.key ? 'location' : undefined}>
            <item.icon size={18} aria-hidden="true" />
            {item.mobileLabel ?? item.label}
          </a>
        ))}
      </nav>
    </>
  );
};

export default Navbar;
