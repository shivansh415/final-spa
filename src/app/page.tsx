import dynamic from 'next/dynamic';
import Hero from '@/components/Hero';
import BookingCTA from '@/components/BookingCTA';
import Services from '@/components/Services';
import WhyUs from '@/components/WhyUs';
import QuickActionsStrip from '@/components/QuickActionsStrip';
import SectionSkeleton from '@/components/SectionSkeleton';
import FloatingCTA from '@/components/FloatingCTA';

const Testimonials = dynamic(
  () => import('@/components/Testimonials'),
  { loading: () => <SectionSkeleton /> }
);

const Gallery = dynamic(
  () => import('@/components/Gallery'),
  { loading: () => <SectionSkeleton /> }
);

export default function HomePage() {
  return (
    <>
      <Hero />
      <QuickActionsStrip />
      <BookingCTA />
      <Services />
      <WhyUs />
      <Gallery />
      <Testimonials />
      <FloatingCTA />
    </>
  );
}
