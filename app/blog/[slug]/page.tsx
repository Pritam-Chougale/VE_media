import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { blogPosts, getPostBySlug, whatsappLink } from '@/lib/blogData';

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const post = getPostBySlug(params.slug);
  if (!post) return { title: 'Post not found' };

  return {
    title: post.seoTitle,
    description: post.seoDescription
  };
}

export default function BlogPostPage({ params }: Props) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  return (
    <article className="section">
      <div className="container blog-post">
        <p className="meta">{post.published} · {post.readTime}</p>
        <h1>{post.title}</h1>
        <p className="lead">{post.description}</p>
        <img src={post.image} alt={post.title} className="blog-cover" />

        {post.sections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            {section.content.map((paragraph, index) => (
              <p key={`${section.heading}-${index}`}>{paragraph}</p>
            ))}
            {section.subSections?.map((sub) => (
              <div key={sub.subHeading}>
                <h3>{sub.subHeading}</h3>
                {sub.content.map((text, i) => (
                  <p key={`${sub.subHeading}-${i}`}>{text}</p>
                ))}
              </div>
            ))}
          </section>
        ))}

        <section className="inline-cta">
          <h2>Need help applying this to your business?</h2>
          <p>Chat with VE Media on WhatsApp for a practical, budget-friendly growth plan.</p>
          <a href={whatsappLink} target="_blank" rel="noreferrer" className="btn">Chat on WhatsApp</a>
        </section>

        <section>
          <h2>Frequently Asked Questions</h2>
          <div className="faq-list">
            {post.faqs.map((faq) => (
              <details key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
