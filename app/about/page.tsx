import type { Metadata } from 'next';
import { whatsappLink } from '@/lib/blogData';

export const metadata: Metadata = {
  title: 'About VE Media',
  description: 'Learn how VE Media helps small businesses grow online with clear, affordable marketing systems.'
};

export default function AboutPage() {
  return (
    <section className="section">
      <div className="container prose">
        <h1>About VE Media</h1>
        <p>
          VE Media was built for small business owners who want practical marketing support without complicated language.
          We focus on what matters: getting you visible online and helping you generate real customers.
        </p>
        <h2>Our Story</h2>
        <p>
          We saw many business owners spending on random tactics and getting unclear results. So we built a simpler model:
          clear strategy, clean execution, and transparent reporting that links activity to leads.
        </p>
        <h2>Our Mission</h2>
        <p>
          Help small businesses succeed online affordably through websites, ads, and storytelling that builds trust and drives action.
        </p>
        <h2>Why Choose Us</h2>
        <ul>
          <li><strong>Simple approach:</strong> Clear plans you can understand and act on.</li>
          <li><strong>Affordable solutions:</strong> Built for small business budgets and growth stages.</li>
          <li><strong>Results focus:</strong> We optimize for leads and conversions, not vanity metrics.</li>
        </ul>
        <h2>Founder’s Note</h2>
        <p>
          “Our goal is to make digital marketing less confusing and more useful for small businesses. We believe every business
          deserves a clear online growth system, no matter its size.”
        </p>
        <p>
          <a href={whatsappLink} target="_blank" rel="noreferrer" className="btn">Chat on WhatsApp</a>
        </p>
      </div>
    </section>
  );
}
