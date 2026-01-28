import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import WhyWhiteLabel from '@/components/WhyWhiteLabel';
import Process from '@/components/Process';
import Portfolio from '@/components/Portfolio';
import Testimonials from '@/components/Testimonials';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';
import CustomCursor from '@/components/CustomCursor';
import SmoothScroll from '@/components/SmoothScroll';

export default function Home() {
  return (
    <>
      <CustomCursor />
      <SmoothScroll>
        <Navigation />
        <main>
          <Hero />
          <Services />
          <WhyWhiteLabel />
          <Process />
          <Portfolio />
          <Testimonials />
          <CTA />
        </main>
        <Footer />
      </SmoothScroll>
    </>
  );
}
