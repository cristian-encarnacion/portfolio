import { z } from 'zod';

import contactJson from '../../data/contact.json';
import educationJson from '../../data/education.json';
import experienceJson from '../../data/experience.json';
import profileJson from '../../data/profile.json';
import skillsJson from '../../data/skills.json';
import {
  contactSchema,
  educationSchema,
  experienceSchema,
  profileSchema,
  projectSchema,
  skillGroupSchema,
  type Metric,
  type Project,
} from '../schemas/portfolio';
import { computeYearsOfExperience, parsePeriodStart } from './date-utils';

const projectChunkModules = import.meta.glob<{ default: unknown[] }>(
  '../../data/projects/*.json',
  { eager: true },
);

const rawProjects = Object.values(projectChunkModules).flatMap((module) =>
  Array.isArray(module.default) ? module.default : [],
);

export const profile = profileSchema.parse(profileJson);
export const skills = z.array(skillGroupSchema).min(1).parse(skillsJson);
export const projects: readonly Project[] = z
  .array(projectSchema)
  .min(1)
  .parse(rawProjects)
  .slice()
  .sort((a, b) => Number(a.index) - Number(b.index));

export const experience = z
  .array(experienceSchema)
  .min(1)
  .parse(experienceJson)
  .slice()
  .sort((a, b) => parsePeriodStart(a.period) - parsePeriodStart(b.period));

export const education = z.array(educationSchema).min(1).parse(educationJson);
export const contact = contactSchema.parse(contactJson);

export const featuredProjects = projects.filter((project) => project.featured);
export const featuredSkills = skills.filter((group) => group.featured);

const projectById = new Map(projects.map((project) => [project.id, project]));

export function getProjectById(id: string): Project | undefined {
  return projectById.get(id);
}

const yearsOfExperience = computeYearsOfExperience(experience.map((item) => item.period));

export const siteMetrics: readonly Metric[] = [
  {
    value: `${yearsOfExperience}+`,
    label: 'Años de experiencia',
  },
  {
    value: String(projects.length),
    label: 'Proyectos',
  },
  {
    value: String(skills.length),
    label: 'Áreas técnicas',
  },
  {
    value: '100%',
    label: 'Ciclo completo',
  },
];

export type {
  Contact,
  Education,
  Experience,
  GalleryItem,
  Metric,
  Profile,
  Project,
  ProjectLink,
  SkillGroup,
  SkillItem,
} from '../schemas/portfolio';
