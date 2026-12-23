import { FaReact, FaJs, FaHtml5, FaCss3Alt, FaPhp, FaDocker, FaGitAlt, FaGithub, FaAws } from 'react-icons/fa';
import {
  SiTailwindcss,
  SiMui,
  SiBootstrap,
  SiJquery,
  SiAxios,
  SiNestjs,
  SiNodedotjs,
  SiExpress,
  SiLaravel,
  SiPython,
  SiStrapi,
  SiPostgresql,
  SiMysql,
  SiMongodb,
  SiFlutter,
  SiHostinger,
} from 'react-icons/si';

/**
 * The technologies already listed on the portfolio (Services section + project tech tags),
 * grouped for the cinematic "Tech Stack" stage. `core` marks the headline specialization.
 */
export const techGroups = [
  {
    title: 'Frontend',
    blurb: 'Interfaces that feel fast and look sharp.',
    items: [
      { name: 'React.js', icon: FaReact, color: '#61DAFB', core: true },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#38BDF8', core: true },
      { name: 'JavaScript', icon: FaJs, color: '#F7DF1E' },
      { name: 'HTML5', icon: FaHtml5, color: '#E34F26' },
      { name: 'CSS3', icon: FaCss3Alt, color: '#2965F1' },
      { name: 'Material UI', icon: SiMui, color: '#007FFF' },
      { name: 'Bootstrap', icon: SiBootstrap, color: '#7952B3' },
      { name: 'jQuery', icon: SiJquery, color: '#0769AD' },
      { name: 'Axios', icon: SiAxios, color: '#8B5CF6' },
    ],
  },
  {
    title: 'Backend',
    blurb: 'Scalable APIs and business logic.',
    items: [
      { name: 'NestJS', icon: SiNestjs, color: '#E0234E', core: true },
      { name: 'Node.js', icon: SiNodedotjs, color: '#5FA04E' },
      { name: 'Express', icon: SiExpress, color: '#E5E7EB' },
      { name: 'Laravel', icon: SiLaravel, color: '#FF2D20' },
      { name: 'PHP', icon: FaPhp, color: '#8892BF' },
      { name: 'Python', icon: SiPython, color: '#4B8BBE' },
      { name: 'Strapi', icon: SiStrapi, color: '#8E75FF' },
    ],
  },
  {
    title: 'Databases',
    blurb: 'Reliable, well-modelled data.',
    items: [
      { name: 'PostgreSQL', icon: SiPostgresql, color: '#699ECA', core: true },
      { name: 'MySQL', icon: SiMysql, color: '#4479A1' },
      { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
    ],
  },
  {
    title: 'Mobile & DevOps',
    blurb: 'Shipping to stores and the cloud.',
    items: [
      { name: 'Flutter', icon: SiFlutter, color: '#54C5F8' },
      { name: 'Android Studio', image: '/assets/images/as.png' },
      { name: 'Docker', icon: FaDocker, color: '#2496ED' },
      { name: 'Git', icon: FaGitAlt, color: '#F05032' },
      { name: 'GitHub', icon: FaGithub, color: '#E5E7EB' },
      { name: 'AWS', icon: FaAws, color: '#FF9900' },
      { name: 'Hostinger', icon: SiHostinger, color: '#8C6CF0' },
    ],
  },
];
