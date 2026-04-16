import type { Metadata } from 'next';
import Link from 'next/link';
import { blogPosts } from '@/lib/blogData';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Read practical digital marketing guides for small businesses in Pune and beyond.'
};

export default function BlogPage() {
  return (
    <section className="section">
      <div className="container">
        <h1>VE Media Blog</h1>
        <p className="lead">Simple, practical guides to help small businesses grow online.</p>
        <div className="blog-grid">
          {blogPosts.map((post) => (
            <article className="blog-card" key={post.slug}>
              <img src={post.image} alt={post.title} />
              <div>
                <p className="meta">{post.published} · {post.readTime}</p>
                <h2>{post.title}</h2>
                <p>{post.description}</p>
                <Link href={`/blog/${post.slug}`}>Read article</Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
