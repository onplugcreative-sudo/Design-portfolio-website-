import { Button } from './Button';

export function BottomNav() {
  return (
    <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 bg-white rounded-full px-5 py-2 flex items-center gap-6 shadow-[0_4px_30px_rgba(0,0,0,0.1)] border border-[#051A24]/5">
      <div className="font-serif text-2xl font-semibold text-[#051A24] px-1 pointer-events-none select-none">
        R
      </div>
      <Button href="https://wa.me/916205790879" className="px-6 py-2.5 text-sm">
        Contact
      </Button>
    </nav>
  );
}
