import { Link } from 'react-router-dom';
import { ArrowRight, Briefcase, Building2, GraduationCap, TrendingUp, Search, FileCheck2, Clock, Wallet, Sparkles } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useDepartments, usePublicStats } from '../../hooks/useData';
import { Button, Card, EmptyState } from '../../components/ui';
import Reveal from '../../components/shared/Reveal';
import campus from '../../assets/images/campus.jpg';
import rankings from '../../assets/images/rankings.jpg';
import sustainability from '../../assets/images/sustainability.jpg';

const FEATURES = [
  [GraduationCap, 'For Students', 'Apply & Earn'],
  [Building2, 'For Departments', 'Post Job Openings'],
  [Briefcase, 'Track Work', 'Timelines & Approvals'],
  [TrendingUp, 'Earn & Grow', 'Gain Experience'],
];
const STEPS = [
  [Search, 'Discover', 'Departments publish campus jobs and they appear instantly for every student.'],
  [FileCheck2, 'Apply', 'Apply in one click and follow your status from Applied to Selected.'],
  [Clock, 'Log hours', 'Selected students submit weekly timesheets for their supervisor.'],
  [Wallet, 'Earn', 'Approved hours turn into a clear monthly earnings summary.'],
];

// Small floating card with live numbers from the database
function LiveChip({ stats, className }) {
  return (
    <div className={`animate-float flex items-center gap-3 rounded-2xl border border-line bg-surface/90 px-4 py-3 shadow-card backdrop-blur ${className}`}>
      <span className="grid size-9 place-items-center rounded-full bg-brand-soft text-brand"><Sparkles size={17} /></span>
      <div className="text-sm leading-tight"><b>{stats ? stats.openJobs : '–'} open jobs</b><div className="text-xs text-muted">across {stats ? stats.departments : '–'} departments, live</div></div>
    </div>
  );
}

export default function Home() {
  const { user } = useAuth();
  const { data: stats } = usePublicStats();
  const { data: departments } = useDepartments();
  const findTo = !user ? '/login' : user.role === 'student' ? '/jobs' : '/dashboard';
  const postTo = !user ? '/register' : user.role === 'employer' ? '/post-job' : '/dashboard';

  return (
    <>
      {/* HERO: text on the left, campus photo fading into the page on the right */}
      <section id="home" className="relative overflow-hidden">
        <div className="relative">
          <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[63%] items-center lg:flex">
            <div className="hero-mask w-full"><img src={campus} alt="LPU campus admissions block" className="animate-fade-in h-auto w-full dark:brightness-75" /></div>
            <LiveChip stats={stats} className="absolute bottom-16 right-16" />
          </div>
          <div className="mx-auto max-w-7xl px-5 lg:px-10">
            <div className="relative z-10 flex flex-col justify-center pt-10 lg:min-h-[560px] lg:max-w-[50%] lg:pt-0">
              <h1 className="animate-fade-up text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl xl:text-7xl">
                Campus Jobs for <span className="block bg-linear-to-r from-brand to-[#ff9a3c] bg-clip-text text-transparent">LPU Students</span>
              </h1>
              <p className="animate-fade-up mt-6 max-w-lg text-lg text-muted [animation-delay:120ms]">
                Find, apply and manage part-time on-campus work opportunities at Lovely Professional University.
              </p>
              <div className="animate-fade-up mt-8 flex flex-wrap gap-4 [animation-delay:240ms]">
                <Link to={findTo}><Button className="rounded-2xl px-8 py-3.5 text-base">Find Jobs <ArrowRight size={18} /></Button></Link>
                <Link to={postTo}><Button variant="outline" className="rounded-2xl px-8 py-3.5 text-base !text-ink">Post a Job</Button></Link>
              </div>
            </div>
          </div>
          {/* phones and tablets: photo below the text */}
          <div className="hero-mask relative mt-6 lg:hidden"><img src={campus} alt="LPU campus admissions block" className="h-auto w-full dark:brightness-75" /></div>
        </div>
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-8 px-5 pb-12 pt-6 lg:grid-cols-4 lg:px-10">
          {FEATURES.map(([Icon, title, sub], i) => (
            <Reveal key={title} delay={i * 90} className={`flex flex-col items-center px-4 text-center ${i ? 'lg:border-l lg:border-line' : ''}`}>
              <span className="mb-3 grid size-11 place-items-center rounded-full bg-brand-soft text-brand transition hover:scale-110"><Icon size={22} /></span>
              <b className="text-lg">{title}</b><span className="text-sm text-muted">{sub}</span>
            </Reveal>
          ))}
        </div>
      </section>

      {/* LPU AT A GLANCE */}
      <section className="mx-auto max-w-7xl px-5 py-14 lg:px-10">
        <Reveal className="mb-8 text-center">
          <h2 className="text-3xl font-bold tracking-tight">LPU at a glance</h2>
          <p className="mx-auto mt-2 max-w-xl text-muted">A university recognised for research and sustainability, and campus jobs that let you be part of it.</p>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-2">
          {[[rankings, 'Ranked 1st in India for Research Environment', 'Among all private universities · THE World University Rankings 2027'], [sustainability, '1st in India, 23rd globally', 'THE Sustainability Impact Ratings 2026']].map(([img, title, sub], i) => (
            <Reveal key={title} delay={i * 120}>
              <figure className="group relative overflow-hidden rounded-3xl border border-line shadow-card">
                <img src={img} alt={title} loading="lazy" className="aspect-square w-full object-cover transition duration-700 group-hover:scale-105" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 to-transparent p-6 pt-16 text-white"><b className="block text-lg">{title}</b><span className="text-sm text-white/80">{sub}</span></figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-surface/60 py-14">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <Reveal className="mb-8 text-center"><h2 className="text-3xl font-bold tracking-tight">How it works</h2></Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map(([Icon, t, d], i) => (
              <Reveal key={t} delay={i * 100}>
                <Card className="h-full transition duration-300 hover:-translate-y-1 hover:border-brand/40">
                  <span className="mb-3 grid size-11 place-items-center rounded-xl bg-brand text-white"><Icon size={20} /></span>
                  <p className="text-xs font-bold text-brand">STEP {i + 1}</p><h3 className="font-bold">{t}</h3><p className="mt-1 text-sm text-muted">{d}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* DEPARTMENTS (live from the database) */}
      <section id="departments" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-14 lg:px-10">
        <Reveal className="mb-8"><h2 className="text-3xl font-bold tracking-tight">Departments</h2><p className="text-muted">Departments that hire students on campus.</p></Reveal>
        {departments?.length ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {departments.map((d, i) => (
              <Reveal key={d._id} delay={i * 60}><Card className="h-full transition hover:-translate-y-1 hover:border-brand/40"><Building2 className="mb-2 text-brand" /><b>{d.name}</b><p className="mt-1 text-sm text-muted">{d.description || 'Campus department'}</p></Card></Reveal>
            ))}
          </div>
        ) : <EmptyState text="Departments will appear here once the administrator adds them." />}
      </section>

      {/* ABOUT */}
      <section id="about" className="mx-auto max-w-7xl scroll-mt-20 px-5 pb-16 lg:px-10">
        <Reveal>
          <Card className="grid gap-6 p-8 md:grid-cols-2">
            <div><h2 className="mb-3 text-3xl font-bold tracking-tight">About LPU WorkLink</h2>
              <p className="leading-relaxed text-muted">LPU WorkLink is one central platform for part-time campus employment. Departments post openings, students apply, supervisors approve weekly timesheets, and administrators keep everything running smoothly.</p></div>
            <ul className="space-y-3 text-sm">
              {['Real-time job posting and application tracking', 'Supervisor-approved timesheets and earnings', 'Role-based dashboards for students, departments, supervisors and admins', 'Secure login with MongoDB Atlas and JWT'].map((t) => (
                <li key={t} className="flex gap-3"><span className="mt-0.5 size-5 shrink-0 rounded-full bg-brand-soft text-center text-xs font-bold leading-5 text-brand">✓</span>{t}</li>
              ))}
            </ul>
          </Card>
        </Reveal>
      </section>
    </>
  );
}
