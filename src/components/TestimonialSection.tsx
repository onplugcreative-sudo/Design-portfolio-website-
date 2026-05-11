import { useEffect, useRef, useState } from 'react';
import { Quote } from 'lucide-react';
import { useInViewAnimation } from '../hooks/useInViewAnimation';

export function TestimonialSection() {
  const { ref: sectionRef, isInView } = useInViewAnimation();
  const [parallaxOffset, setParallaxOffset] = useState(0);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let animationFrameId: number;

    const handleScroll = () => {
      if (!imageRef.current) return;
      const rect = imageRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      
      // Calculate how far the image is from the center of the viewport
      const center = rect.top + rect.height / 2;
      const distanceFromCenter = center - viewportHeight / 2;
      
      // Max offset 200px
      const offset = (distanceFromCenter / viewportHeight) * 200;
      setParallaxOffset(offset);
    };

    const animate = () => {
      handleScroll();
      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return (
    <section ref={sectionRef} className="py-24 px-6 flex flex-col items-center text-center max-w-4xl mx-auto">
      <div className={`${isInView ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '0.1s' }}>
        <Quote className="w-8 h-8 text-[#051A24] mb-8" />
      </div>

      <h2 
        className={`text-[32px] md:text-[48px] lg:text-[56px] leading-[1.1] text-[#0D212C] tracking-tight mb-8 font-serif ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}
        style={{ animationDelay: '0.2s' }}
      >
        I left <span className="font-serif italic font-normal">Apple</span> to build the studio I always wanted to work with
      </h2>

      <p 
        className={`text-sm text-[#273C46] font-medium italic mb-12 ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}
        style={{ animationDelay: '0.3s' }}
      >
        Raghav Kumar
      </p>

      <div 
        className={`flex items-baseline gap-12 mb-20 ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}
        style={{ animationDelay: '0.4s' }}
      >
        <span className="text-2xl font-bold text-slate-900 tracking-tighter w-[80px]">Apple</span>
        <span className="text-2xl font-bold text-slate-900 tracking-tighter w-[83px]">IDEO</span>
        <span className="text-2xl font-bold text-slate-900 tracking-tighter w-[110px]">Polygon</span>
      </div>

      <div 
        ref={imageRef}
        className={`relative w-full max-w-xs overflow-hidden rounded-2xl shadow-xl ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}
        style={{ animationDelay: '0.5s' }}
      >
        <img 
          src="https://i.ibb.co/fztWGXsf/1773493327284.png"
          alt="Raghav Kumar"
          className="w-full h-[400px] object-cover"
          style={{ 
            transform: `translateY(${parallaxOffset}px) scale(1.2)`,
            transition: 'transform 0.1s ease-out'
          }}
          referrerPolicy="no-referrer"
        />
      </div>
    </section>
  );
}
