import Link from 'next/link';
import type { Post } from '@/types';

interface PostListProps {
  posts: Post[];
}

// Static version: no live updates via websocket/Pusher — the list is
// exactly what's in src/data/content.ts at build time. Add a post there
// and rebuild/redeploy to publish it.
export default function PostList({ posts }: PostListProps) {
  if (posts.length === 0) {
    return (
      <p className="font-mono text-sm text-mist">
        No posts published yet — check back soon.
      </p>
    );
  }

  return (
    <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2">
      {posts.map((post) => (
        <li key={post.id} className="rounded-lg border border-line p-6 transition-colors hover:border-signal">
          <Link href={`/blog/${post.slug}`}>
            <h3 className="font-display text-xl font-500 text-paper">{post.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-mist">{post.excerpt}</p>
            <p className="mt-4 font-mono text-xs text-signal">
              {new Date(post.createdAt).toLocaleDateString()}
            </p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
