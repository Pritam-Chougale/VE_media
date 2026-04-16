import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <h3>VE Media</h3>
          <p>
            We help small businesses get online and generate real customers through websites, ads,
            and storytelling.
          </p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <ul>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/services">Services</Link></li>
            <li><Link href="/blog">Blog</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4>Services</h4>
          <ul>
            <li>Website Design</li>
            <li>Social Media Marketing</li>
            <li>Storytelling &amp; Content</li>
            <li>Lead Generation</li>
          </ul>
        </div>
      </div>
      <p className="copyright">© {new Date().getFullYear()} VE Media. All rights reserved.</p>
    </footer>
  );
}
