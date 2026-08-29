import { Hero } from '../sections/Hero';
import { CapabilityStrip } from '../sections/CapabilityStrip';
import { About } from '../sections/About';
import { Services } from '../sections/Services';
import { SelectedWork } from '../sections/SelectedWork';
import { CreativeLab } from '../sections/CreativeLab';
import { Skills } from '../sections/Skills';
import { WhyWorkWithMe } from '../sections/WhyWorkWithMe';
import { Journey } from '../sections/Journey';
import { Certifications } from '../sections/Certifications';
import { Contact } from '../sections/Contact';
import { ResumeSection } from '../sections/ResumeSection';
export const Home = () => {
  return (
    <>
      <Hero />
      <CapabilityStrip />
      <About />
      <Services />
      <SelectedWork />
      <CreativeLab />
      <Skills />
      <WhyWorkWithMe />
      <Journey />
      <Certifications />
      <ResumeSection />
      <Contact />
    </>
  );
};
