import { Metadata } from 'next';
import ContactContent from './ContactContent';

export const metadata: Metadata = {
  title: 'Book Your Session | Contact Spa Vibes Indore',
  description:
    'Book your luxury spa session at Spa Vibes Indore. Call, WhatsApp, or use our online booking form. Located at Choithram Circle, Indore MP.',
  alternates: {
    canonical: 'https://spavibe.in/contact',
  },
};

export default function ContactPage() {
  return <ContactContent />;
}
