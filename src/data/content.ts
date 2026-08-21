import type { LandingSettings, Post } from '@/types';

/**
 * STATIC CONTENT — this is the "database" for the static build.
 *
 * There is no backend in this version of the project, so everything the
 * public pages render lives here as plain TypeScript instead of being
 * fetched from an API. To update the site (bio, skills, links, blog
 * posts), edit this file and rebuild/redeploy — there is no admin panel
 * in the static version.
 *
 * The shapes intentionally match the full-stack version's API types
 * (see src/types/index.ts) so upgrading to the full-stack backend later
 * is mostly a matter of swapping this file for real API calls.
 */

export const landingSettings: LandingSettings = {
  id: 'static',
  fullName: 'Simone Heeb',
  headline: 'Full-Stack Developer (Nest.js & Next.js)',
  bio: 'I design and build reliable, production-ready web applications end to end — from PostgreSQL-backed APIs to polished, dynamic frontends.',
  avatarUrl: undefined,
  location: 'Remote',
  availableForWork: true,
  skills: [
    'TypeScript',
    'JavaScript',
    'React',
    'Next.js',
    'Vue.js',
    'Nuxt.js',
    'Node.js',
    'NestJS',
    'PHP',
    'Laravel',
    'PostgreSQL',
    'REST API',
    'Docker',
    'Git',
    'GitHub',
    'Tailwind CSS',
  ],
  upworkUrl: undefined, // e.g. 'https://www.upwork.com/freelancers/~yourid'
  githubUrl: undefined,
  linkedinUrl: undefined,
  email: undefined, // e.g. 'simone@example.com'
  updatedAt: new Date().toISOString(),
};

// Add or edit blog posts here. `slug` must be unique — it's used for the
// /blog/[slug] route and generated at build time via generateStaticParams.
export const posts: Post[] = [
  {
    id: '1',
    title: 'Welcome to my portfolio',
    slug: 'welcome-to-my-portfolio',
    excerpt: 'A short introduction to who I am and what I build.',
    content:
      "Hi, I'm Simone Heeb. This is where I'll share notes on projects, tools, and lessons learned building full-stack web applications.\n\nFeel free to reach out through the contact page if you'd like to work together.",
    coverImageUrl: undefined,
    status: 'published',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export function getPublishedPosts(): Post[] {
  return posts
    .filter((p) => p.status === 'published')
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export function getPostBySlug(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug && p.status === 'published');
}
