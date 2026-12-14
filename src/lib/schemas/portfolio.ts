import { z } from 'zod';

const nonEmpty = z.string().min(1);

export const metricSchema = z.object({
  value: nonEmpty,
  label: nonEmpty,
  context: z.string().optional(),
});

export const profileSchema = z.object({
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
});

export const skillItemSchema = z.object({
  name: nonEmpty,
  focus: nonEmpty,
  experience: nonEmpty,
});

export const skillGroupSchema = z.object({
  id: nonEmpty,
  category: nonEmpty,
  description: nonEmpty,
  featured: z.boolean().optional().default(false),
  items: z.array(skillItemSchema).min(1),
});

export const galleryItemSchema = z.object({
  file: nonEmpty,
  alt: nonEmpty,
  caption: z.string().optional().default(''),
});

export const projectLinkSchema = z.object({
  label: nonEmpty,
  href: z.url(),
});

export const projectSchema = z.object({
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

export const experienceSchema = z.object({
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

export const educationSchema = z.object({
  id: nonEmpty,
  degree: nonEmpty,
  institution: nonEmpty,
  status: nonEmpty,
});

export const contactSchema = z.object({
  headline: nonEmpty,
  description: nonEmpty,
  email: z.email(),
  gmailSubject: nonEmpty,
  gmailBody: nonEmpty,
  availability: nonEmpty,
  cvUrl: nonEmpty.optional(),
});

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
