import { useState, useEffect, useRef } from 'react';
import { Button } from './Button';
import { useInViewAnimation } from '../hooks/useInViewAnimation';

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

interface MouseTrailImage {
  id: number;
  url: string;
  x: number;
  y: number;
  rotation: number;
  opacity: number;
  scale: number;
}

export function PartnerSection() {
  const { ref: sectionRef, isInView } = useInViewAnimation();
  const containerRef = useRef<HTMLDivElement>(null);
  const [trail, setTrail] = useState<MouseTrailImage[]>([]);
  const lastSpawnTime = useRef(0);
  const nextId = useRef(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      
      const now = Date.now();
      if (now - lastSpawnTime.current < 80) return;

      const randomImg = marqueeImages[Math.floor(Math.random() * marqueeImages.length)];
      const rotation = Math.random() * 20 - 10;
      
      const newItem: MouseTrailImage = {
        id: nextId.current++,
        url: randomImg,
        x: e.clientX,
        y: e.clientY,
        rotation,
        opacity: 1,
        scale: 1,
      };

      setTrail(prev => [...prev, newItem]);
      lastSpawnTime.current = now;
    };

    const interval = setInterval(() => {
      setTrail(prev => 
        prev.map(item => ({
          ...item,
          opacity: item.opacity - 0.05,
          scale: item.scale - 0.02
        })).filter(item => item.opacity > 0)
      );
    }, 50);

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearInterval(interval);
    };
  }, []);

  return (
    <section ref={sectionRef} className="py-24 px-6 w-full max-w-7xl mx-auto overflow-visible relative">
      <div 
        ref={containerRef}
        className={`bg-white rounded-[40px] py-48 px-6 text-center shadow-lg relative overflow-hidden transition-all duration-1000 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
      >
        <h2 className="text-[48px] md:text-[80px] lg:text-[100px] leading-[1.1] text-[#0D212C] font-serif tracking-tight mb-16 relative z-10 select-none">
          Partner with us
        </h2>

        <div className="flex justify-center relative z-10 select-none">
          <Button href="https://wa.me/916205790879" className="flex items-center gap-3 pr-8 pl-5 py-4">
            <img 
              src="https://i.ibb.co/fztWGXsf/1773493327284.png" 
              alt="Raghav" 
              className="w-10 h-10 rounded-full object-cover border-2 border-white/20"
            />
            <span>Start chat with Raghav</span>
          </Button>
        </div>

        {/* Trail Images */}
        <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
          {trail.map(item => (
            <div
              key={item.id}
              className="absolute w-32 md:w-48 aspect-video rounded-xl overflow-hidden shadow-2xl"
              style={{
                left: item.x,
                top: item.y,
                transform: `translate(-50%, -50%) rotate(${item.rotation}deg) scale(${item.scale})`,
                opacity: item.opacity,
                transition: 'opacity 0.05s linear, transform 0.05s linear',
              }}
            >
              <img src={item.url} alt="" className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
