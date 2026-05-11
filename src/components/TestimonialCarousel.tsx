import { useState, useEffect, useRef } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { useInViewAnimation } from '../hooks/useInViewAnimation';

const testimonials = [
  {
    name: "Marcus Anderson",
    role: "CEO, Data.storage",
    text: "With very little guidance team delivered designs that were consistently spot on. They have a rare ability to translate high-level vision into functional beauty.",
    avatar: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150"
  },
  {
    name: "alexwu",
    role: "Founder, Nexgate",
    text: "Viktor led the creation of our best fundraising deck to date! The strategic thinking behind the visuals helped us close our seed round in record time.",
    avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150"
  },
  {
    name: "James Mitchell",
    role: "VP Product, LaunchPad",
    text: "Working with Viktor transformed our product vision. The attention to detail and user-centric approach is worlds ahead of any other studio we've hired.",
    avatar: "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=150"
  },
  {
    name: "Rachel Foster",
    role: "Co-founder, Nexus Labs",
    text: "The design quality exceeded our expectations. They didn't just build a website; they built a brand that people actually trust and remember.",
    avatar: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150"
  },
  {
    name: "David Zhang",
    role: "Head of Design, Paradigm Labs",
    text: "Incredible work from start to finish. The team moves at light speed while maintaining the high craft standards of a top-tier product company.",
    avatar: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150"
  }
];

// Tripled for infinite scroll effect
const allTestimonials = [...testimonials, ...testimonials, ...testimonials];

export function TestimonialCarousel() {
  const [currentIndex, setCurrentIndex] = useState(testimonials.length);
  const [isPaused, setIsPaused] = useState(false);
  const { ref, isInView } = useInViewAnimation();
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      handleNext();
    }, 3000);

    return () => clearInterval(interval);
  }, [isPaused, currentIndex]);

  const handleNext = () => {
    setCurrentIndex((prev) => {
      const next = prev + 1;
      if (next >= allTestimonials.length - 2) {
        // Reset to start set of identical items without animation
        return testimonials.length;
      }
      return next;
    });
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => {
      const next = prev - 1;
      if (next <= 1) {
        return testimonials.length + testimonials.length - 2;
      }
      return next;
    });
  };

  return (
    <section ref={ref} className="py-32 overflow-hidden bg-white">
      <div className="max-w-[1400px] mx-auto px-6 mb-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between md:max-w-4xl md:ml-auto">
          <h2 className={`text-[40px] md:text-[56px] leading-[1.1] text-[#0D212C] font-serif tracking-tight ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}>
            What <span className="italic font-normal">builders</span> say
          </h2>
          <div className={`mt-6 md:mt-0 flex flex-col items-end ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
            <div className="flex gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-black text-black" />
              ))}
            </div>
            <p className="text-sm font-medium text-[#0D212C]">Clutch 5/5</p>
          </div>
        </div>
      </div>

      <div 
        className="relative px-6"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="flex justify-center mb-12 gap-4 md:absolute md:right-32 md:-top-16 z-10">
          <button 
            onClick={handlePrev}
            className="w-12 h-12 rounded-full border border-[#0D212C]/20 flex items-center justify-center hover:bg-slate-50 transition-colors"
          >
            <ChevronLeft className="w-5 h-5 text-[#0D212C]" />
          </button>
          <button 
            onClick={handleNext}
            className="w-12 h-12 rounded-full border border-[#0D212C]/20 flex items-center justify-center hover:bg-slate-50 transition-colors"
          >
            <ChevronRight className="w-5 h-5 text-[#0D212C]" />
          </button>
        </div>

        <div 
          ref={carouselRef}
          className="flex gap-6 transition-transform duration-800"
          style={{ 
            transform: `translateX(calc(-${(currentIndex * (427.5 + 24))}px))`,
            transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)'
          }}
        >
          {allTestimonials.map((t, i) => (
            <div 
              key={i}
              className="min-w-[calc(100vw-48px)] md:min-w-[427.5px] bg-white rounded-[32px] md:rounded-[40px] shadow-secondary p-8 md:p-10 flex flex-col justify-between h-[360px]"
            >
              <div>
                <div className="mb-6">
                  <svg width="32" height="24" viewBox="0 0 32 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0 24V10.6667C0 4.26667 3.2 1.06667 9.6 0V5.33333C6.4 5.33333 5.33333 6.4 5.33333 10.6667H10.6667V24H0ZM21.3333 24V10.6667C21.3333 4.26667 24.5333 1.06667 30.9333 0V5.33333C27.7333 5.33333 26.6667 6.4 26.6667 10.6667H32V24H21.3333Z" fill="#0D212C"/>
                  </svg>
                </div>
                <p className="text-base md:text-lg text-[#0D212C] leading-relaxed">
                  "{t.text}"
                </p>
              </div>
              <div className="flex items-center gap-4 mt-8">
                <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <h4 className="font-semibold text-sm text-[#0D212C]">{t.name}</h4>
                  <p className="text-xs text-[#051A24]/60 flex items-center gap-1">
                    <ChevronRight className="w-3 h-3" /> {t.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
