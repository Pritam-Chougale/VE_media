import Link from 'next/link';
import { whatsappLink } from '@/lib/blogData';

const services = [
  { title: 'Website Design', text: 'Conversion-focused websites that look clean and turn visitors into enquiries.' },
  { title: 'Social Media Marketing', text: 'Lead-focused social strategies and ad campaigns for practical growth.' },
  { title: 'Storytelling & Content', text: 'Clear content that builds trust, explains value, and drives action.' },
  { title: 'Lead Generation', text: 'Simple systems, funnels, and campaigns to create a consistent lead pipeline.' }
];

export default function HomePage() {
  return (
    <>
      <section className="hero section">
        <div className="container">
          <p className="kicker">Digital Marketing for Small Businesses</p>
          <h1>Build Your Online Presence. Get Real Customers.</h1>
          <p className="lead">
            We help small businesses create websites and run marketing that actually brings leads.
          </p>
          <a href={whatsappLink} target="_blank" rel="noreferrer" className="btn">Chat on WhatsApp</a>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Services Overview</h2>
          <div className="grid cards-4">
            {services.map((service) => (
              <article className="card" key={service.title}>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <h2>Who We Help</h2>
          <div className="grid cards-3">
            <div className="card"><h3>Local Businesses</h3><p>Salons, gyms, cafés, clinics, and service providers that need more local enquiries.</p></div>
            <div className="card"><h3>B2B Small Companies</h3><p>Manufacturers and service firms looking for serious leads and better visibility.</p></div>
            <div className="card"><h3>Coaches &amp; Consultants</h3><p>Experts who need clear positioning, authority content, and steady client calls.</p></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>How It Works</h2>
          <div className="steps">
            <div><span>1</span><h3>Understand your business</h3><p>We start with your audience, offer, and goals.</p></div>
            <div><span>2</span><h3>Build your online presence</h3><p>Website, content, and campaign setup built for clarity and trust.</p></div>
            <div><span>3</span><h3>Generate leads consistently</h3><p>We optimize monthly so enquiries keep improving over time.</p></div>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <h2>Sample Work</h2>
          <div className="grid cards-3">
            <article className="card"><h3>Website Project</h3><p>Local fitness studio website redesign improved inquiry rate by 42% in 8 weeks.</p></article>
            <article className="card"><h3>Ad Campaign Results</h3><p>Meta + Google campaign generated 126 qualified leads for a Pune-based consultant.</p></article>
            <article className="card"><h3>Lead Generation System</h3><p>Service business follow-up workflow increased booking conversion from 18% to 31%.</p></article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>What Clients Say</h2>
          <div className="grid cards-4">
            <blockquote className="card">“Finally, marketing reports we can actually understand. Leads improved in month one.” — Salon Owner</blockquote>
            <blockquote className="card">“They built our website with clear messaging. We now get better quality calls.” — B2B Service Founder</blockquote>
            <blockquote className="card">“No jargon, just practical help. Our Instagram ads now bring real enquiries.” — Coach</blockquote>
            <blockquote className="card">“Affordable and professional team. We feel supported and in control.” — Café Manager</blockquote>
          </div>
        </div>
      </section>

      <section className="section final-cta">
        <div className="container center">
          <h2>Let’s Grow Your Business Online</h2>
          <p>Get a practical roadmap for your next 90 days.</p>
          <a href={whatsappLink} target="_blank" rel="noreferrer" className="btn">Chat on WhatsApp</a>
          <p><Link href="/services">Explore Services</Link> · <Link href="/blog">Read the Blog</Link></p>
        </div>
      </section>
    </>
  );
}
