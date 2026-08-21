import Hero from '@/components/Hero';
import PostList from '@/components/PostList';
import Skills from '@/components/Skills';
import { getPublishedPosts, landingSettings } from '@/data/content';

// Static version: content comes from src/data/content.ts (edited by hand)
// instead of a live API call, so the whole page can be pre-rendered to
// plain HTML at build time with no server required at runtime.
export default function HomePage() {
  const posts = getPublishedPosts();

  return (
    <>
      <Hero settings={landingSettings} />
      <Skills skills={landingSettings.skills} />

      <section className="mx-auto max-w-6xl px-6 py-20">
        <p className="mb-6 font-mono text-xs uppercase tracking-widest text-mist">
          // recent posts
        </p>
        <PostList posts={posts} />
      </section>
    </>
  );
}
