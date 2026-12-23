import React, { useState, useEffect, useRef } from 'react';

import { useKeenSlider } from 'keen-slider/react';
import 'keen-slider/keen-slider.min.css';
import { FaArrowUpRightFromSquare, FaXmark } from 'react-icons/fa6';
import '../../../public/assets/styles/global.css';
import { allProjects, thumbOf } from '../../data/projects.js';

const Project = () => {
  const [filter, setFilter] = useState('all');
  const [selectedCard, setSelectedCard] = useState(null);
  const [expandedDescriptions, setExpandedDescriptions] = useState(new Set());
  const [modalImage, setModalImage] = useState(null);
  const previewRef = useRef(null);
  const [viewAll, setViewAll] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    if (modalImage) previewRef.current.showModal();
  }, [modalImage]);

  // Function to get first sentence from description
  const ABBREVIATIONS = /\b(Inc|Corp|Co|Ltd|LLC|Jr|Sr|Mr|Mrs|Ms|Dr|St|vs|etc|e\.g|i\.e|U\.S|U\.K)\.$/i;
  const getFirstSentence = (description) => {
    // Split into chunks at "period followed by whitespace" boundaries
    const chunks = description.split(/(?<=\.)\s+/).filter(s => s.trim().length > 0);
    let result = '';
    for (const chunk of chunks) {
      result = result ? `${result} ${chunk}` : chunk;
      // Keep accumulating if the sentence so far ends in a known abbreviation
      // (e.g. "Inc.") rather than a genuine sentence boundary.
      if (!ABBREVIATIONS.test(result.trim())) break;
    }
    return result.trim();
  };

  // Function to check if description has more than one sentence
  const hasMoreContent = (description) => {
    const sentences = description.split(/\.\s+/).filter(s => s.trim().length > 0);
    return sentences.length > 1;
  };

  const toggleDescription = (idx, e) => {
    e.stopPropagation(); // Prevent card click when clicking button
    setExpandedDescriptions(prev => {
      const newSet = new Set(prev);
      if (newSet.has(idx)) {
        newSet.delete(idx);
      } else {
        newSet.add(idx);
      }
      return newSet;
    });
  };

  const openModal = (imageSrc, e) => {
    if (e) {
      e.stopPropagation(); // Prevent card click when clicking image
      e.preventDefault(); // Prevent any default behavior
    }
    setModalImage(imageSrc);
  };

  const closeModal = (e) => {
    if (e) {
      e.stopPropagation();
    }
    setModalImage(null);
  };

  const [sliderRef] = useKeenSlider({
    slides: {
      perView: 3,
      spacing: 24,
    },
    breakpoints: {
      '(max-width: 1024px)': {
        slides: {
          perView: 2,
          spacing: 16,
        },
      },
      '(max-width: 640px)': {
        slides: {
          perView: 1,
          spacing: 16,
        },
      },
    },
    mode: 'snap',
    renderMode: 'performance',
    rubberband: false,
  });

  const filteredProjects =
    filter === 'all'
      ? allProjects
      : allProjects.filter((project) => project.type === filter);

  return (
    <section ref={sectionRef} className="py-16 px-6 bg-gradient-to-b from-blue-50 via-white to-blue-50 dark:from-[#030B18] dark:via-[#030B18] dark:to-[#030B18] bg-grid-light relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-200 dark:bg-[#06B6D4] rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-blue-200 dark:bg-[#3B82F6] rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-cyan-300 dark:bg-[#06B6D4] rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="text-center mb-16 relative z-10">
        <div className="inline-block mb-4">
          <h2 className="text-5xl sm:text-6xl font-bold bg-gradient-to-r from-cyan-500 via-blue-500 to-cyan-500 dark:from-[#06B6D4] dark:via-[#3B82F6] dark:to-[#06B6D4] bg-clip-text text-transparent hover:from-cyan-400 hover:via-blue-400 hover:to-cyan-400 dark:hover:from-[#22D3EE] dark:hover:via-[#3B82F6] dark:hover:to-[#22D3EE] transition-all duration-500 animate-gradient font-['Poppins']">
            My Projects
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-cyan-500 to-blue-500 dark:from-[#06B6D4] dark:to-[#3B82F6] mx-auto mt-3 rounded-full"></div>
        </div>
        <p className="text-gray-600 dark:text-[#A8B5C7] mt-4 text-lg font-medium font-['Poppins']">
          A selection of my recent work and personal projects
        </p>
      </div>

      <div className="flex justify-center items-center flex-wrap gap-4 mb-12 text-sm sm:text-base relative z-10">
        {[{ key: 'all', label: 'All Projects' }, { key: 'web', label: 'Web' }, { key: 'mobile', label: 'Mobile' }].map(
          ({ key, label }) => (
            <button
              key={key}
              onClick={() => setFilter(key)}
              className={`relative font-semibold px-6 py-2.5 rounded-full transition-all duration-300 ease-in-out cursor-pointer font-['Poppins'] flex-shrink-0 ${
                filter === key
                  ? 'text-white bg-gradient-to-r from-cyan-500 to-blue-500 dark:from-[#06B6D4] dark:to-[#3B82F6] shadow-lg shadow-cyan-500/50 scale-105'
                  : 'text-gray-600 bg-white hover:bg-gray-50 hover:text-cyan-500 border border-gray-200 hover:border-cyan-300 hover:scale-105 dark:text-[#A8B5C7] dark:bg-[#06101E] dark:hover:bg-[#0A1728] dark:hover:text-[#22D3EE] dark:border-[#183653] dark:hover:border-[#06B6D4]'
              }`}
            >
              {label}
            </button>
          )
        )}
      </div>

      {!viewAll && (
        <div key={filter} ref={sliderRef} className="keen-slider max-w-6xl mx-auto sm:px-4 relative z-10">
          {filteredProjects.map((project, idx) => (
            <div
              key={idx}
              onClick={() => setSelectedCard(prev => (prev === idx ? null : idx))}
              className="keen-slider__slide self-start bg-white dark:bg-[#06101E] rounded-2xl shadow-lg w-[320px] mx-auto sm:mx-0 flex-shrink-0 relative group hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-500 ease-in-out cursor-pointer border border-gray-100 hover:border-cyan-200 dark:border-[#183653] dark:hover:border-[#06B6D4] dark:hover:bg-[#0A1728] overflow-hidden flex flex-col"
            >
              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 via-blue-500/0 to-cyan-500/0 group-hover:from-cyan-500/5 group-hover:via-blue-500/5 group-hover:to-cyan-500/5 transition-all duration-500 z-0"></div>
              
              <div className="relative overflow-hidden h-40 rounded-t-2xl">
                {/* Image overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                
                <img
                  src={thumbOf(project.image)}
                  alt={`${project.title} screenshot`}
                  loading="lazy"
                  decoding="async"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') openModal(project.image, e);
                  }}
                  onClick={(e) => openModal(project.image, e)}
                  className={`h-full w-full object-cover transform transition-all duration-700 cursor-pointer pointer-events-auto relative z-20 ${
                    selectedCard === idx ? 'scale-110 brightness-110' : 'group-hover:scale-110 group-hover:brightness-105'
                  }`}
                />
                
              </div>

              <div className="p-4 relative z-10 bg-white dark:bg-[#06101E] flex flex-1 flex-col">
                <div className="flex items-center gap-2 mb-2">
                  <span className="h-[2px] w-6 bg-gradient-to-r from-cyan-500 to-blue-500 dark:from-[#06B6D4] dark:to-[#3B82F6]"></span>
                  <span className="text-[11px] font-bold tracking-wider uppercase text-cyan-600 dark:text-[#22D3EE] font-['Poppins']">
                    {project.type === 'mobile' ? 'Mobile App' : 'Web Development'}
                  </span>
                </div>
                <h3 className="font-bold text-lg mb-2 text-gray-800 dark:text-[#F8FAFC] group-hover:text-cyan-600 dark:group-hover:text-[#22D3EE] transition-colors duration-300 font-['Poppins'] line-clamp-2 min-h-[3.5rem]">
                  {project.title}
                </h3>
                <div className="font-medium text-sm text-gray-600 dark:text-[#A8B5C7] mb-3 leading-relaxed font-['Poppins'] min-h-[3rem]">
                  {(() => {
                    const isExpanded = expandedDescriptions.has(idx);
                    const displayText = isExpanded
                      ? project.description
                      : getFirstSentence(project.description);

                    return (
                      <p className={`mb-2 ${!isExpanded ? 'line-clamp-2' : ''}`}>
                        {displayText}
                      </p>
                    );
                  })()}
                </div>
                <div className="flex items-center justify-between mt-auto pt-3">
                  {hasMoreContent(project.description) ? (
                    <button
                      onClick={(e) => toggleDescription(idx, e)}
                      className="inline-flex items-center gap-2 rounded-full bg-cyan-50 dark:bg-[#0A1728] pl-4 pr-3 py-2 text-cyan-600 dark:text-[#22D3EE] font-semibold text-sm shadow-[0_0_14px_rgba(6,182,212,0.25)] hover:bg-cyan-100 dark:hover:bg-[#0d1f36] transition-all duration-200 font-['Poppins']"
                    >
                      {expandedDescriptions.has(idx) ? 'View Less' : 'View More'}
                      <span className="h-4 w-px bg-cyan-300 dark:bg-[#183653]"></span>
                      <span className={`text-[10px] transition-transform duration-200 ${expandedDescriptions.has(idx) ? 'rotate-180' : ''}`}>▼</span>
                    </button>
                  ) : <span />}
                  {project.link ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      title="Open project"
                      aria-label={`Open ${project.title} (new tab)`}
                      className="grid place-items-center h-11 w-11 rounded-full bg-white dark:bg-[#06101E] border-2 border-cyan-500/40 dark:border-[#06B6D4]/40 text-cyan-600 dark:text-[#22D3EE] shadow-[0_0_16px_rgba(6,182,212,0.3)] hover:bg-cyan-500 hover:text-white hover:border-cyan-500 transition-all duration-300"
                    >
                      <FaArrowUpRightFromSquare className="h-4 w-4" />
                    </a>
                  ) : (
                    <span
                      title="No live link available"
                      role="img"
                      aria-label="No live link available"
                      className="grid place-items-center h-11 w-11 rounded-full bg-white dark:bg-[#06101E] border-2 border-gray-200 dark:border-[#183653] text-gray-300 dark:text-[#3B4C63] cursor-not-allowed"
                    >
                      <FaArrowUpRightFromSquare className="h-4 w-4" />
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {viewAll && (
        <div className="max-w-6xl mx-auto sm:px-4 relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, idx) => (
            <div
              key={idx}
              onClick={() => setSelectedCard(prev => (prev === idx ? null : idx))}
              className="bg-white dark:bg-[#06101E] rounded-2xl shadow-lg w-full max-w-[320px] mx-auto lg:max-w-none lg:mx-0 self-start relative group hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-500 ease-in-out cursor-pointer border border-gray-100 hover:border-cyan-200 dark:border-[#183653] dark:hover:border-[#06B6D4] dark:hover:bg-[#0A1728] overflow-hidden flex flex-col"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 via-blue-500/0 to-cyan-500/0 group-hover:from-cyan-500/5 group-hover:via-blue-500/5 group-hover:to-cyan-500/5 transition-all duration-500 z-0"></div>
              <div className="relative overflow-hidden h-40 rounded-t-2xl">
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                <img
                  src={thumbOf(project.image)}
                  alt={`${project.title} screenshot`}
                  loading="lazy"
                  decoding="async"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') openModal(project.image, e);
                  }}
                  onClick={(e) => openModal(project.image, e)}
                  className={`h-full w-full object-cover transform transition-all duration-700 cursor-pointer pointer-events-auto relative z-20 ${
                    selectedCard === idx ? 'scale-110 brightness-110' : 'group-hover:scale-110 group-hover:brightness-105'
                  }`}
                />
              </div>
              <div className="p-4 relative z-10 bg-white dark:bg-[#06101E] flex flex-1 flex-col">
                <div className="flex items-center gap-2 mb-2">
                  <span className="h-[2px] w-6 bg-gradient-to-r from-cyan-500 to-blue-500 dark:from-[#06B6D4] dark:to-[#3B82F6]"></span>
                  <span className="text-[11px] font-bold tracking-wider uppercase text-cyan-600 dark:text-[#22D3EE] font-['Poppins']">
                    {project.type === 'mobile' ? 'Mobile App' : 'Web Development'}
                  </span>
                </div>
                <h3 className="font-bold text-lg mb-2 text-gray-800 dark:text-[#F8FAFC] group-hover:text-cyan-600 dark:group-hover:text-[#22D3EE] transition-colors duration-300 font-['Poppins'] line-clamp-2 min-h-[3.5rem]">
                  {project.title}
                </h3>
                <div className="font-medium text-sm text-gray-600 dark:text-[#A8B5C7] mb-3 leading-relaxed font-['Poppins'] min-h-[3rem]">
                  {(() => {
                    const isExpanded = expandedDescriptions.has(idx);
                    const displayText = isExpanded ? project.description : getFirstSentence(project.description);
                    return (
                      <p className={`mb-2 ${!isExpanded ? 'line-clamp-2' : ''}`}>{displayText}</p>
                    );
                  })()}
                </div>
                <div className="flex items-center justify-between mt-auto pt-3">
                  {hasMoreContent(project.description) ? (
                    <button
                      onClick={(e) => toggleDescription(idx, e)}
                      className="inline-flex items-center gap-2 rounded-full bg-cyan-50 dark:bg-[#0A1728] pl-4 pr-3 py-2 text-cyan-600 dark:text-[#22D3EE] font-semibold text-sm shadow-[0_0_14px_rgba(6,182,212,0.25)] hover:bg-cyan-100 dark:hover:bg-[#0d1f36] transition-all duration-200 font-['Poppins']"
                    >
                      {expandedDescriptions.has(idx) ? 'View Less' : 'View More'}
                      <span className="h-4 w-px bg-cyan-300 dark:bg-[#183653]"></span>
                      <span className={`text-[10px] transition-transform duration-200 ${expandedDescriptions.has(idx) ? 'rotate-180' : ''}`}>▼</span>
                    </button>
                  ) : <span />}
                  {project.link ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      title="Open project"
                      aria-label={`Open ${project.title} (new tab)`}
                      className="grid place-items-center h-11 w-11 rounded-full bg-white dark:bg-[#06101E] border-2 border-cyan-500/40 dark:border-[#06B6D4]/40 text-cyan-600 dark:text-[#22D3EE] shadow-[0_0_16px_rgba(6,182,212,0.3)] hover:bg-cyan-500 hover:text-white hover:border-cyan-500 transition-all duration-300"
                    >
                      <FaArrowUpRightFromSquare className="h-4 w-4" />
                    </a>
                  ) : (
                    <span
                      title="No live link available"
                      role="img"
                      aria-label="No live link available"
                      className="grid place-items-center h-11 w-11 rounded-full bg-white dark:bg-[#06101E] border-2 border-gray-200 dark:border-[#183653] text-gray-300 dark:text-[#3B4C63] cursor-not-allowed"
                    >
                      <FaArrowUpRightFromSquare className="h-4 w-4" />
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="flex justify-center mt-10 relative z-10">
        <button
          onClick={() => {
            if (viewAll) {
              sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
            setViewAll(!viewAll);
          }}
          className="font-semibold px-6 py-2.5 rounded-full transition-all duration-300 ease-in-out cursor-pointer font-['Poppins'] text-white bg-gradient-to-r from-cyan-500 to-blue-500 dark:from-[#06B6D4] dark:to-[#3B82F6] shadow-lg shadow-cyan-500/50 hover:scale-105 hover:shadow-xl hover:shadow-cyan-500/60"
        >
          {viewAll ? 'View Less' : 'View All'}
        </button>
      </div>

      {/* Image Modal */}
      {modalImage && (
        <dialog ref={previewRef} aria-label="Project preview" onCancel={closeModal}
          className="fixed inset-0 m-auto w-screen h-dvh max-w-none max-h-none z-[9999] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 animate-fadeIn"
          onClick={closeModal}
        >
          {/* Close button */}
          <button
            onClick={closeModal}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 z-[10000] bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white rounded-full p-3 sm:p-4 transition-all duration-300 hover:scale-110 shadow-lg"
            aria-label="Close modal"
          >
            <FaXmark className="h-5 w-5 sm:h-6 sm:w-6" />
          </button>

          {/* Modal Image Container */}
          <div
            className="relative max-w-full max-h-full w-full h-full flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={modalImage}
              alt="Project preview"
              className="max-w-full max-h-full w-auto h-auto object-contain rounded-lg shadow-2xl"
            />
          </div>
        </dialog>
      )}
    </section>
  );
};

export default Project;
