import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Logo, ThemeToggle } from '../components/ui';
import { cn } from '../utils/cn';
import campus from '../assets/images/campus.jpg';
import rankings from '../assets/images/rankings.jpg';
import sustainability from '../assets/images/sustainability.jpg';
import logo from '../assets/images/logo.png';

const SLIDES = [
  { img: campus, title: 'Work where you study', text: 'Part-time jobs across every LPU department, one tap away.' },
  { img: rankings, fit: 'square', title: '#1 in India for Research Environment', text: 'Times Higher Education World University Rankings 2027' },
  { img: sustainability, fit: 'square', title: '1st in India, 23rd globally', text: 'Times Higher Education Sustainability Impact Ratings 2026' },
  { brand: true, title: 'Connecting Students. Creating Opportunities.', text: 'Apply, work, get approved and earn, all in one place.' },
];

// Cross-fading, auto-playing collage for the left side of Login / Register
function Slideshow() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setI((x) => (x + 1) % SLIDES.length), 5200); // restarts after every change, incl. manual clicks
    return () => clearTimeout(t);
  }, [i]);
  return (
    <div className="relative hidden overflow-hidden bg-[#2a1405] lg:block">
      {SLIDES.map((s, k) => (
        <div key={k} aria-hidden={k !== i} className={cn('absolute inset-0 transition-opacity duration-1000', k === i ? 'opacity-100' : 'opacity-0')}>
          {s.brand ? (
            <div className="absolute inset-0 bg-linear-to-br from-brand via-[#e55a00] to-[#7a2d00]">
              <div className="animate-float absolute -right-20 -top-20 size-72 rounded-full bg-white/10" />
              <div className="animate-float absolute -bottom-24 -left-16 size-80 rounded-full bg-white/10 [animation-delay:1.5s]" />
              <img src={logo} alt="" className={cn('absolute left-1/2 top-[38%] size-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white p-1 shadow-2xl', k === i && 'animate-pop')} />
            </div>
          ) : (
            <>
              {/* blurred copy fills the panel, a crisp framed copy sits on top with a slow zoom */}
              <img src={s.img} alt="" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-80 blur-2xl" />
              <div className="absolute inset-0 bg-black/35" />
              <div className={cn('absolute left-1/2 top-[40%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl shadow-2xl ring-1 ring-white/20', s.fit === 'square' ? 'aspect-square h-[52vh] max-h-[520px]' : 'w-[88%] max-w-[660px]', k === i && 'animate-pop')}>
                <img src={s.img} alt={s.title} className={cn('h-full w-full object-cover', k === i && 'animate-kenburns')} />
              </div>
            </>
          )}
        </div>
      ))}
      <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/85 via-black/45 to-transparent p-10 pb-16 pt-32 text-white">
        <div key={i} className="animate-fade-up max-w-md">
          <h2 className="text-3xl font-extrabold leading-tight">{SLIDES[i].title}</h2>
          <p className="mt-2 text-white/85">{SLIDES[i].text}</p>
        </div>
        <div className="mt-6 flex gap-2">
          {SLIDES.map((_, k) => <button key={k} aria-label={`Slide ${k + 1}`} onClick={() => setI(k)} className={cn('h-1.5 rounded-full transition-all duration-500', k === i ? 'w-9 bg-brand' : 'w-3 bg-white/50 hover:bg-white/80')} />)}
        </div>
      </div>
      <Link to="/" className="absolute left-8 top-8 rounded-full bg-black/30 py-2 pl-2 pr-5 backdrop-blur-md"><Logo size={40} light /></Link>
    </div>
  );
}

export default function AuthLayout() {
  const tab = ({ isActive }) => cn('rounded-lg py-2.5 text-center text-sm font-semibold transition', isActive ? 'bg-brand text-white shadow' : 'text-muted hover:text-ink');
  return (
    <div className="grid min-h-screen bg-bg lg:grid-cols-[1.1fr_1fr]">
      <Slideshow />
      <div className="flex min-h-screen flex-col">
        <div className="flex items-center justify-between p-5">
          <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-muted transition hover:text-brand"><ArrowLeft size={16} />Back to home</Link>
          <ThemeToggle />
        </div>
        <div className="flex flex-1 items-center justify-center px-5 pb-10">
          <div className="animate-fade-up w-full max-w-md">
            <div className="mb-6 flex justify-center"><Logo size={56} divider /></div>
            <div className="mb-6 grid grid-cols-2 gap-1 rounded-xl bg-surface-2 p-1 ring-1 ring-line">
              <NavLink to="/login" className={tab}>Login</NavLink>
              <NavLink to="/register" className={tab}>Register</NavLink>
            </div>
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
}
