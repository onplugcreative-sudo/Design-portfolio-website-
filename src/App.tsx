import { useInViewAnimation } from './hooks/useInViewAnimation';
import { Button } from './components/Button';
import { TestimonialSection } from './components/TestimonialSection';
import { PricingSection } from './components/PricingSection';
import { TestimonialCarousel } from './components/TestimonialCarousel';
import { ProjectsSection } from './components/ProjectsSection';
import { PartnerSection } from './components/PartnerSection';
import { Footer } from './components/Footer';
import { CopyrightBar } from './components/CopyrightBar';
import { BottomNav } from './components/BottomNav';

const marqueeImages = [
  "https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif",
  "https://motionsites.ai/assets/hero-portfolio-cosmic-preview-BpvWJ3Nc.gif",
  "https://motionsites.ai/assets/hero-velorah-preview-CJNTtbpd.gif",
  "https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif",
  "https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif",
  "https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif",
  "https://motionsites.ai/assets/hero-orbit-web3-preview-BXt4OttD.gif",
  "https://motionsites.ai/assets/hero-nexora-preview-cx5HmUgo.gif",
];

export default function App() {
  const { ref: heroRef, isInView: heroInView } = useInViewAnimation();

  return (
    <main className="min-h-screen bg-white selection:bg-[#051A24] selection:text-white pb-32">
      {/* HERO SECTION */}
      <section 
        ref={heroRef}
        className="max-w-[440px] md:max-w-[600px] lg:max-w-[800px] mx-auto px-6 pt-24 md:pt-32 text-center flex flex-col items-center"
      >
        <span 
          className={`font-serif text-[32px] md:text-[44px] font-semibold text-[#051A24] tracking-tight mb-6 ${heroInView ? 'animate-fade-in-up' : 'opacity-0'}`}
          style={{ animationDelay: '0.1s' }}
        >
          Raghav Kumar Sahani
        </span>
        
        <p 
          className={`font-mono text-xs md:text-sm text-[#051A24] uppercase tracking-wider mb-4 ${heroInView ? 'animate-fade-in-up' : 'opacity-0'}`}
          style={{ animationDelay: '0.2s' }}
        >
          Graphic Designer & Content Creator
        </p>

        <h1 
          className={`text-[40px] md:text-[64px] lg:text-[72px] leading-[1.05] text-[#0D212C] font-normal tracking-tight mb-10 ${heroInView ? 'animate-fade-in-up' : 'opacity-0'}`}
          style={{ animationDelay: '0.3s' }}
        >
          Designing <span className="font-serif italic font-normal">bold visuals</span>,<br />
          and <span className="font-serif italic font-normal">modern experiences.</span>
        </h1>

        <div 
          className={`flex flex-col gap-6 text-sm md:text-base text-[#051A24] leading-relaxed max-w-[600px] mb-10 ${heroInView ? 'animate-fade-in-up' : 'opacity-0'}`}
          style={{ animationDelay: '0.4s' }}
        >
          <p>
            Hi, I’m Raghav Kumar, a creative graphic designer from Bihar. I specialize in modern branding, 
            poster design, social media creatives, anime-inspired visuals, and promotional content.
          </p>
          <p>
            My work focuses on creating clean, eye-catching, and professional designs that help brands 
            and creators stand out online with a strong visual identity.
          </p>
          <p className="font-semibold tracking-wide">
            “Designing bold visuals and modern digital experiences with creativity and style.”
          </p>
        </div>

        <div 
          className={`flex ${heroInView ? 'animate-fade-in-up' : 'opacity-0'}`}
          style={{ animationDelay: '0.5s' }}
        >
          <Button href="https://wa.me/916205790879">Contact</Button>
        </div>
      </section>

      {/* INFINITE MARQUEE */}
      <section className="relative mt-24 md:mt-40 overflow-hidden w-full py-4 pointer-events-none">
        <div className="flex animate-marquee-mobile md:animate-marquee">
          {[...marqueeImages, ...marqueeImages].map((img, i) => (
            <div key={i} className="flex-shrink-0 mx-3 md:mx-4">
              <img 
                src={img} 
                alt="" 
                className="h-[280px] md:h-[500px] w-auto rounded-2xl md:rounded-[40px] object-cover shadow-secondary transition-transform duration-500 hover:scale-[1.02]"
              />
            </div>
          ))}
        </div>
      </section>

      <TestimonialSection />
      <PricingSection />
      <TestimonialCarousel />
      <div id="projects">
        <ProjectsSection />
      </div>
      <PartnerSection />
      <Footer />
      <CopyrightBar />
      <BottomNav />
    </main>
  );
}

