export type ShapeId =
  | 'portrait'
  | 'ribbon'
  | 'lattice'
  | 'crystal'
  | 'sphere'
  | 'helix';

export type ViewId = 'timeline' | 'work' | 'about' | 'gallery';

export type ProjectCategory = 'ALL' | 'AI / CV' | 'AGENTS' | 'DATA';

export interface TimelineStop {
  id: string;
  index: string;
  yearRange: string;
  axisYear: string;
  role: string;
  company: string;
  location: string;
  shortLabel: string;
  shape: ShapeId;
  shapeCaption: string;
  summary: string;
  story: string[];
  highlights: { metric: string; label: string }[];
  stack: string[];
  projectIds?: string[];
  cameraOffset?: { x: number; y: number; z: number };
}

export interface ProjectItem {
  id: string;
  index: string;
  year: string;
  title: string;
  client: string;
  track: 'AIML' | 'ANALYTICS';
  category: Exclude<ProjectCategory, 'ALL'>;
  role: string;
  shape: ShapeId;
  summary: string;
  challenge: string;
  approach: string;
  outcomes: { value: string; label: string }[];
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
}

export interface GalleryItem {
  id: string;
  index: string;
  title: string;
  year: string;
  location: string;
  medium: string;
  aspect: 'landscape' | 'portrait' | 'square';
  imageUrl?: string;
  plateSeed: number;
  plateStyle: 'horizon' | 'rings' | 'architecture' | 'strata' | 'grid' | 'eclipse' | 'waves' | 'monolith';
  caption: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface EducationItem {
  year: string;
  degree: string;
  school: string;
  detail: string;
}

export interface AwardItem {
  id: string;
  year: string;
  title: string;
  org: string;
  kind: 'PATENT' | 'PUBLICATION' | 'CERTIFICATE' | 'DEGREE';
  credentialNote: string;
  /** Drop your certificate photo in /public/certificates/ and set e.g. "/certificates/ibm-python-101.png" */
  imageUrl?: string;
  /** Optional external verification link printed on the certificate */
  verifyUrl?: string;
  suggestedFile: string;
}

export interface ResumeData {
  profile: {
    name: string;
    monogram: string;
    headline: string;
    subline: string;
    location: string;
    timezone: string;
    availability: string;
    email: string;
    phone: string;
    resumePdfUrl: string;
    portraitUrl?: string;
    portraitCloudUrl?: string;
    socials: { label: string; href: string }[];
    bio: string[];
  };
  timeline: TimelineStop[];
  projects: ProjectItem[];
  skills: SkillGroup[];
  education: EducationItem[];
  awards: AwardItem[];
  gallery: GalleryItem[];
}
