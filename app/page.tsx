import Hero from '@/components/home/Hero';
import Marquee from '@/components/home/Marquee';
import Manifesto from '@/components/home/Manifesto';
import Projects from '@/components/home/Projects';
import Services from '@/components/home/Services';
import Process from '@/components/home/Process';
import Principles from '@/components/home/Principles';
import Hosting from '@/components/home/Hosting';
import Faq from '@/components/home/Faq';
import Contact from '@/components/home/Contact';
import { faqs } from '@/lib/content';

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Manifesto />
      <Projects />
      <Services />
      <Process />
      <Principles />
      <Hosting />
      <Faq items={faqs} />
      <Contact />
    </>
  );
}
