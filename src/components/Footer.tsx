import { ArrowUpRight } from 'lucide-react';
import { Button } from './Button';

export function Footer() {
  return (
    <footer className="w-full max-w-[1200px] mx-auto px-6 py-24 border-t border-[#051A24]/10">
      <div className="flex flex-col md:flex-row justify-between gap-16 md:gap-32">
        <div className="flex items-start">
          <Button href="https://wa.me/916205790879">Contact</Button>
        </div>

        <div className="flex flex-col md:flex-row gap-16 md:gap-32">
          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-semibold uppercase tracking-widest text-[#051A24]/40 mb-2">Services</h4>
            <ul className="text-base flex flex-col gap-2">
              <li>Graphic Design</li>
              <li>Brand Identity</li>
              <li>Content Creation</li>
              <li>Visual Storytelling</li>
            </ul>
          </div>

          <div className="flex flex-col gap-4 text-[#051A24]/50">
            <h4 className="text-sm font-semibold uppercase tracking-widest mb-2">Connect</h4>
            <a href="https://instagram.com/onplug.creative" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-[#051A24] transition-colors">
              Instagram <ArrowUpRight className="w-4 h-4" />
            </a>
            <a href="mailto:oneplugcreative@gmail.com" className="flex items-center gap-1 hover:text-[#051A24] transition-colors">
              Email <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
