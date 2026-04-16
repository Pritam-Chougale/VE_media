import { whatsappLink } from '@/lib/blogData';

export default function WhatsAppFloat() {
  return (
    <a href={whatsappLink} target="_blank" rel="noreferrer" className="wa-float" aria-label="Chat on WhatsApp">
      WhatsApp Chat
    </a>
  );
}
