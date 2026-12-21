import { FaAws, FaCss3Alt, FaJava, FaServer } from 'react-icons/fa';
import {
  SiBootstrap,
  SiDocker,
  SiExpress,
  SiFigma,
  SiGit,
  SiGithub,
  SiHtml5,
  SiInsomnia,
  SiJavascript,
  SiKotlin,
  SiLinux,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiSpringboot,
  SiTailwindcss,
} from 'react-icons/si';

const skillIconMap = {
  Java: { Icon: FaJava, color: '#FF6B6B', size: 23 },
  JavaScript: { Icon: SiJavascript, color: '#F7DF1E' },
  Kotlin: { Icon: SiKotlin, color: '#7F52FF' },
  Python: { Icon: SiPython, color: '#3776AB' },
  HTML: { Icon: SiHtml5, color: '#E34F26' },
  CSS: { Icon: FaCss3Alt, color: '#1572B6' },
  React: { Icon: SiReact, color: '#61DAFB' },
  'Tailwind CSS': { Icon: SiTailwindcss, color: '#06B6D4' },
  Bootstrap: { Icon: SiBootstrap, color: '#7952B3' },
  'Node.js': { Icon: SiNodedotjs, color: '#339933' },
  'Express.js': { Icon: SiExpress, color: '#E2E8F0', size: 24 },
  'Spring Boot': { Icon: SiSpringboot, color: '#6DB33F' },
  'APIs REST': { Icon: FaServer, color: '#C084FC', size: 20 },
  MySQL: { Icon: SiMysql, color: '#60A5FA', size: 28 },
  PostgreSQL: { Icon: SiPostgresql, color: '#4169E1' },
  MongoDB: { Icon: SiMongodb, color: '#47A248' },
  Docker: { Icon: SiDocker, color: '#2496ED' },
  AWS: { Icon: FaAws, color: '#FF9900' },
  Insomnia: { Icon: SiInsomnia, color: '#7C3AED' },
  Figma: { Icon: SiFigma, color: '#F24E1E' },
  Linux: { Icon: SiLinux, color: '#FCC624' },
  Git: { Icon: SiGit, color: '#F05032' },
  GitHub: { Icon: SiGithub, color: '#FFFFFF' },
};

export function SkillLogo({ name }) {
  const entry = skillIconMap[name];
  if (!entry) return null;

  const { Icon, color, size = 22 } = entry;
  return <Icon size={size} style={{ color }} aria-hidden="true" />;
}
