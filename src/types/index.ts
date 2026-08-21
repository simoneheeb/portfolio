// Shapes kept intentionally identical to the full-stack version's API
// types, so switching src/data/content.ts for real API calls later is a
// drop-in change rather than a rewrite.

export interface LandingSettings {
  id: string;
  fullName: string;
  headline: string;
  bio: string;
  avatarUrl?: string;
  location?: string;
  availableForWork: boolean;
  skills: string[];
  upworkUrl?: string;
  githubUrl?: string;
  linkedinUrl?: string;
  email?: string;
  updatedAt: string;
}

export type PostStatus = 'draft' | 'published';

export interface Post {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImageUrl?: string;
  status: PostStatus;
  createdAt: string;
  updatedAt: string;
}
