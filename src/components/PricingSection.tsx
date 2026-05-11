import { Button } from './Button';
import { useInViewAnimation } from '../hooks/useInViewAnimation';

export function PricingSection() {
  const { ref, isInView } = useInViewAnimation();

  return (
    <section ref={ref} className="py-24 px-6 w-full max-w-[1400px] mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:justify-end md:max-w-4xl md:ml-auto">
        {/* Dark Card */}
        <div 
          className={`bg-[#051A24] rounded-[40px] p-10 md:pr-24 flex flex-col justify-between min-h-[400px] text-[#F6FCFF] shadow-inner ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}
          style={{ animationDelay: '0.1s' }}
        >
          <div>
            <h3 className="text-[22px] font-medium mb-4">Monthly Partnership</h3>
            <p className="text-[#E0EBF0] leading-relaxed mb-6">
              A dedicated creative design partner. <br />
              You work directly with Raghav.
            </p>
            <ul className="text-[#E0EBF0]/80 text-sm mb-8 flex flex-col gap-2">
              <li className="flex items-center gap-2">✓ Unlimited design requests</li>
              <li className="flex items-center gap-2">✓ Professional brand identity</li>
              <li className="flex items-center gap-2">✓ Social media creative kit</li>
            </ul>
          </div>
          <div>
            <div className="mb-8">
              <span className="text-3xl font-bold">$100</span>
              <p className="text-[#E0EBF0] text-sm mt-1">Monthly</p>
            </div>
          </div>
        </div>

        {/* Light Card */}
        <div 
          className={`bg-white rounded-[40px] p-10 md:pr-24 flex flex-col justify-between min-h-[400px] text-[#0D212C] shadow-secondary ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}
          style={{ animationDelay: '0.2s' }}
        >
          <div>
            <h3 className="text-[22px] font-medium mb-4">Custom Project</h3>
            <p className="text-[#051A24]/70 leading-relaxed mb-6">
              Fixed scope, fixed timeline. <br />
              Same team, same standards.
            </p>
            <ul className="text-[#051A24]/60 text-sm mb-8 flex flex-col gap-2">
              <li className="flex items-center gap-2">✓ High-end promotional posters</li>
              <li className="flex items-center gap-2">✓ Anime-inspired visuals</li>
              <li className="flex items-center gap-2">✓ YouTube thumbnail batches</li>
            </ul>
          </div>
          <div>
            <div className="mb-8">
              <span className="text-3xl font-bold">$100</span>
              <p className="text-[#051A24]/50 text-sm mt-1">Minimum</p>
            </div>
            <div className="flex">
              <Button href="https://wa.me/916205790879" variant="tertiary">
                Start a chat
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
