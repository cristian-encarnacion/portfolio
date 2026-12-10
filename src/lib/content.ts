import { z } from 'zod';

import contactJson from '../data/contact.json';
import educationJson from '../data/education.json';
import experienceJson from '../data/experience.json';
import profileJson from '../data/profile.json';
import projectsJson from '../data/projects.json';
import skillsJson from '../data/skills.json';

const nonEmpty = z.string().min(1);

const metricSchema = z.object({
  value: nonEmpty,
  label: nonEmpty,
  context: z.string().optional(),
});

const profileSchema = z.object({
  name: nonEmpty,
  shortName: nonEmpty,
  kicker: nonEmpty,
  headline: nonEmpty,
  bio: nonEmpty,
  availabilityBadge: nonEmpty,
  location: nonEmpty,
  email: z.email(),
  github: z.url(),
  linkedin: z.url(),
  heroImage: nonEmpty,
  heroImageAlt: nonEmpty,
  metrics: z.array(metricSchema).min(1),
});

const skillItemSchema = z.object({
  name: nonEmpty,
  focus: nonEmpty,
  experience: nonEmpty,
});

const skillGroupSchema = z.object({
  id: nonEmpty,
  category: nonEmpty,
  description: nonEmpty,
  featured: z.boolean().optional().default(false),
  items: z.array(skillItemSchema).min(1),
});

const galleryItemSchema = z.object({
  file: nonEmpty,
  alt: nonEmpty,
  caption: z.string().optional().default(''),
});

const projectLinkSchema = z.object({
  label: nonEmpty,
  href: z.url(),
});

const projectSchema = z.object({
  id: nonEmpty,
  index: nonEmpty,
  title: nonEmpty,
  category: nonEmpty,
  year: nonEmpty,
  clientOrContext: nonEmpty,
  summary: nonEmpty,
  description: nonEmpty,
  challenge: nonEmpty,
  solution: nonEmpty,
  impact: nonEmpty,
  stack: z.array(nonEmpty).optional(),
  links: z.array(projectLinkSchema).optional(),
  cover: nonEmpty.nullable(),
  coverAlt: nonEmpty,
  gallery: z.array(galleryItemSchema),
  featured: z.boolean(),
});

const experienceSchema = z.object({
  id: nonEmpty,
  period: nonEmpty,
  role: nonEmpty,
  company: nonEmpty,
  location: nonEmpty,
  summary: nonEmpty,
  achievements: z.array(nonEmpty).optional(),
  stack: z.array(nonEmpty).optional(),
  featured: z.boolean(),
});

const educationSchema = z.object({
  id: nonEmpty,
  degree: nonEmpty,
  institution: nonEmpty,
  status: nonEmpty,
});

const contactSchema = z.object({
  headline: nonEmpty,
  description: nonEmpty,
  email: z.email(),
  gmailSubject: nonEmpty,
  gmailBody: nonEmpty,
  availability: nonEmpty,
  cvUrl: nonEmpty.optional(),
});

const monthMap: Record<string, number> = {
  ene: 0,
  abr: 3,
  may: 4,
  jun: 5,
  jul: 6,
  ago: 7,
  sep: 8,
  oct: 9,
  nov: 10,
  dic: 11,
};

function parsePeriodStart(period: string): number {
  // Examples: "Oct. 2024 — May. 2026", "Abr. 2022 — Presente"
  const match = period.match(/([A-Za-zÁÉÍÓÚáéíóúñÑ]+)\.?\s+(\d{4})/);
  if (!match) return Number.MAX_SAFE_INTEGER;
  const monthKey = match[1].slice(0, 3).toLowerCase();
  const month = monthMap[monthKey] ?? 0;
  const year = Number(match[2]);
  return year * 12 + month;
}

export const profile = profileSchema.parse(profileJson);
export const skills = z.array(skillGroupSchema).min(1).parse(skillsJson);
export const projects = z.array(projectSchema).min(1).parse(projectsJson);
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

const earliestExperienceStart = Math.min(...experience.map((item) => parsePeriodStart(item.period)));
const now = new Date();
const nowMonths = now.getFullYear() * 12 + now.getMonth();
const yearsOfExperience = Math.max(0, nowMonths - earliestExperienceStart) / 12;

export const siteMetrics = [
  {
    value: `${Math.floor(yearsOfExperience)}+`,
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

export type Metric = z.infer<typeof metricSchema>;
export type Profile = z.infer<typeof profileSchema>;
export type SkillItem = z.infer<typeof skillItemSchema>;
export type SkillGroup = z.infer<typeof skillGroupSchema>;
export type GalleryItem = z.infer<typeof galleryItemSchema>;
export type ProjectLink = z.infer<typeof projectLinkSchema>;
export type Project = z.infer<typeof projectSchema>;
export type Experience = z.infer<typeof experienceSchema>;
export type Education = z.infer<typeof educationSchema>;
export type Contact = z.infer<typeof contactSchema>;
