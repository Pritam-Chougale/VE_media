import type { Metadata } from 'next';
import { whatsappLink } from '@/lib/blogData';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact VE Media to start a practical digital growth plan for your business.'
};

export default function ContactPage() {
  return (
    <section className="section">
      <div className="container contact-wrap">
        <div>
          <h1>Contact VE Media</h1>
          <p className="lead">Tell us about your business and goals. We’ll help you choose the right next step.</p>
          <p><strong>Email:</strong> hello@vemedia.in</p>
          <p><strong>Phone:</strong> +91 99999 99999</p>
          <p><strong>Location:</strong> Pune, Maharashtra (placeholder)</p>
          <a href={whatsappLink} target="_blank" rel="noreferrer" className="btn">Start a Conversation on WhatsApp</a>
        </div>
        <form className="contact-form">
          <label htmlFor="name">Name</label>
          <input id="name" name="name" type="text" required />
          <label htmlFor="phone">Phone</label>
          <input id="phone" name="phone" type="tel" required />
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" required />
          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" rows={5} required />
          <button type="submit" className="btn">Send Message</button>
        </form>
      </div>
    </section>
  );
}
