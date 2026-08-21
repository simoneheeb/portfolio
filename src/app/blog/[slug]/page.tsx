import { notFound } from 'next/navigation';
import { getPostBySlug, posts } from '@/data/content';

interface PageProps {
  params: { slug: string };
}

// Required for `next export`/`output: 'export'`: tells Next.js every
// possible /blog/[slug] path to pre-render at build time, since there's
// no server to render new ones on demand in a static build.
export function generateStaticParams() {
  return posts
    .filter((p) => p.status === 'published')
    .map((post) => ({ slug: post.slug }));
}

export default function BlogPostPage({ params }: PageProps) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  return (
    <article className="mx-auto max-w-3xl px-6 py-20">
      <p className="font-mono text-xs text-signal">
        {new Date(post.createdAt).toLocaleDateString()}
      </p>
      <h1 className="mt-3 font-display text-4xl font-700 text-paper">{post.title}</h1>
      <div className="prose prose-invert mt-8 max-w-none whitespace-pre-line leading-relaxed text-mist">
        {post.content}
      </div>
    </article>
  );
}
