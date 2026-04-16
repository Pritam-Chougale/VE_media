import type { Metadata } from 'next';
import { whatsappLink } from '@/lib/blogData';

export const metadata: Metadata = {
  title: 'Services',
  description: 'Explore VE Media services: website design, social media marketing, storytelling, and lead generation.'
};

const services = [
  {
    title: 'Website Design',
    explanation: 'We design conversion-focused websites that are fast, mobile-first, and built to turn visitors into enquiries.',
    forWho: 'Small businesses that need a professional online presence and better lead conversion.',
    benefits: ['Clear positioning and messaging', 'Better trust with social proof and structure', 'Higher enquiry rates with strong CTA placement'],
    process: ['Discovery call and goal setting', 'Wireframe + content structure', 'Design, launch, and conversion optimization']
  },
  {
    title: 'Social Media Marketing',
    explanation: 'We manage social content and paid campaigns with a lead generation focus, not just engagement numbers.',
    forWho: 'Businesses that want more enquiries from Instagram and Facebook without wasting ad spend.',
    benefits: ['Consistent, practical content', 'Lead-focused ad campaigns', 'Clear reporting tied to business goals'],
    process: ['Audience and offer research', 'Creative planning and campaign setup', 'Weekly optimization and insights']
  },
  {
    title: 'Storytelling & Content',
    explanation: 'We craft simple messaging and content that explains your value clearly and helps customers trust you faster.',
    forWho: 'Founders and teams that struggle to explain their services in a way customers understand.',
    benefits: ['Stronger brand clarity', 'Better audience connection', 'Reusable content for web, social, and ads'],
    process: ['Brand voice and messaging workshop', 'Content plan creation', 'Content production and publishing support']
  },
  {
    title: 'Lead Generation',
    explanation: 'We build practical lead generation systems across funnels, ads, and follow-up workflows.',
    forWho: 'Businesses needing predictable monthly enquiries and improved conversion from leads to sales.',
    benefits: ['Structured lead pipeline', 'Lower acquisition waste', 'Scalable growth framework'],
    process: ['Funnel and journey mapping', 'Campaign launch and tracking setup', 'Lead quality optimization and scaling']
  }
];

export default function ServicesPage() {
  return (
    <section className="section">
      <div className="container">
        <h1>Services</h1>
        <p className="lead">Practical digital marketing services built for real business outcomes.</p>
        <div className="service-stack">
          {services.map((service) => (
            <article key={service.title} className="service-card">
              <h2>{service.title}</h2>
              <p><strong>What it is:</strong> {service.explanation}</p>
              <p><strong>Who it’s for:</strong> {service.forWho}</p>
              <h3>Benefits</h3>
              <ul>{service.benefits.map((item) => <li key={item}>{item}</li>)}</ul>
              <h3>Simple Process</h3>
              <ol>{service.process.map((item) => <li key={item}>{item}</li>)}</ol>
              <a href={whatsappLink} target="_blank" rel="noreferrer" className="btn">Chat on WhatsApp</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
