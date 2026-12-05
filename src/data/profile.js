import resumeEnUrl from '../assets/resume/Armando_Vinicius_Resume_EN.pdf';
import resumePtUrl from '../assets/resume/Armando_Vinicius_Curriculo_PT.pdf';

export const PROFILE = {
  name: 'Armando Vinicius',
  handle: 'vinicius.armand0',
  email: 'armando.vinicius12@gmail.com',
  github: 'https://github.com/ArmandoVinicius',
  linkedin: 'https://www.linkedin.com/in/armando-vinicius/',
  company: {
    name: 'JusDigital',
    url: 'https://ju.jusdigital.app/',
  },
  resumes: {
    pt: {
      url: resumePtUrl,
      filename: 'Armando_Vinicius_Curriculo_PT.pdf',
    },
    en: {
      url: resumeEnUrl,
      filename: 'Armando_Vinicius_Resume_EN.pdf',
    },
  },
};

export const SKILL_GROUPS = [
  {
    id: 'ai-agents',
    titleKey: 'titleSkillCatOne',
    iconName: 'cpu',
    badgeClass:
      'bg-gruvbox-aqua/15 text-gruvbox-aqua border-gruvbox-aqua/30 hover:bg-gruvbox-aqua/25 hover:shadow-[0_2px_8px_rgba(131,165,152,0.3)]',
    skills: [
      { id: 'langgraph', label: 'LangGraph' },
      { id: 'langchain', label: 'LangChain' },
      { id: 'python-ai', label: 'Python' },
      { id: 'llms', label: 'LLMs' },
      { id: 'knn-embeddings', label: 'kNN & Embeddings' },
    ],
  },
  {
    id: 'backend',
    titleKey: 'titleSkillCatTwo',
    iconName: 'server',
    badgeClass:
      'bg-gruvbox-purple/15 text-gruvbox-purple border-gruvbox-purple/30 hover:bg-gruvbox-purple/25 hover:shadow-[0_2px_8px_rgba(211,134,155,0.3)]',
    skills: [
      { id: 'python-be', label: 'Python' },
      { id: 'fastapi', label: 'FastAPI' },
      { id: 'nodejs', label: 'NodeJS' },
      { id: 'microservices', labelKey: 'skillMicroservices' },
      { id: 'docker', label: 'Docker' },
    ],
  },
];
