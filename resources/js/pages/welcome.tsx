import { Head, Link } from '@inertiajs/react';
import { useEffect, useState, type ReactNode } from 'react';
import {
    BlurText,
    CountUp,
    ScrollReveal,
    ShinyButton,
    SpotlightCard,
} from '@/components/ea/motion';
import { ThemeToggle } from '@/components/ea/theme-toggle';
import { DynamicIcon } from '@/components/ea/dynamic-icon';
import LiquidEther from '@/components/ea/LiquidEther';
import { storageUrl } from '@/lib/storage';
import {
    ShieldCheck,
    Handshake,
    Globe,
    MessageCircle,
    Mail,
    ArrowRight,
    ArrowUpRight,
    Menu,
    X,
    Star,
    Quote,
    CalendarDays,
} from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  Prop types — content managed via /admin                           */
/* ------------------------------------------------------------------ */

interface SiteSettings {
    site_name: string;
    tagline: string | null;
    contact_email: string | null;
    whatsapp_number: string | null;
    whatsapp_display: string | null;
    website_domain: string | null;
    philosophy_quote: string | null;
    philosophy_description: string | null;
}

interface ContentItem {
    id: number;
    icon: string;
    title: string;
    description: string | null;
}

interface TestimonialItem {
    id: number;
    name: string;
    role: string | null;
    quote: string;
    avatar_path: string | null;
    rating: number | null;
}

interface PartnerItem {
    id: number;
    name: string;
    logo_path: string | null;
    website_url: string | null;
}

interface ProjectItem {
    id: number;
    title: string;
    category: string | null;
    description: string | null;
    image_path: string | null;
    url: string | null;
    is_featured: boolean;
}

interface PostSummary {
    id: number;
    title: string;
    slug: string;
    excerpt: string | null;
    cover_image_path: string | null;
    published_at: string | null;
}

interface WelcomeProps {
    settings: SiteSettings;
    features: ContentItem[];
    focusAreas: ContentItem[];
    services: ContentItem[];
    testimonials: TestimonialItem[];
    partners: PartnerItem[];
    projects: ProjectItem[];
    latestPosts: PostSummary[];
}

const navLinks = [
    { href: '#tentang', label: 'Tentang' },
    { href: '#layanan', label: 'Layanan' },
    { href: '#proyek', label: 'Proyek' },
    { href: '#testimoni', label: 'Testimoni' },
    { href: '#filosofi', label: 'Filosofi' },
    { href: '#kontak', label: 'Kontak' },
];

function formatDate(value: string | null): string {
    if (!value) return '';
    return new Date(value).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
}

/* ------------------------------------------------------------------ */
/*  Small building blocks                                              */
/* ------------------------------------------------------------------ */

function PixelTrail({ className = '' }: { className?: string }) {
    // Echoes the dissolving-pixel motif from the EdutechArea mark.
    const squares = [
        { s: 14, x: 0, y: 0, o: 0.9 },
        { s: 10, x: 20, y: 6, o: 0.75 },
        { s: 18, x: 4, y: 22, o: 0.6 },
        { s: 8, x: 30, y: 24, o: 0.5 },
        { s: 12, x: 16, y: 40, o: 0.35 },
        { s: 7, x: 34, y: 42, o: 0.25 },
    ];
    return (
        <div className={`pointer-events-none relative h-16 w-16 ${className}`} aria-hidden="true">
            {squares.map((sq, i) => (
                <span
                    key={i}
                    className="absolute rounded-[3px] bg-gradient-to-br from-sky-400 to-blue-600"
                    style={{ width: sq.s, height: sq.s, left: sq.x, top: sq.y, opacity: sq.o }}
                />
            ))}
        </div>
    );
}

function SectionEyebrow({ children }: { children: ReactNode }) {
    return (
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-4 py-1.5 backdrop-blur-md dark:border-white/10 dark:bg-white/[0.04]">
            <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-sky-400 to-blue-500" />
            <span className="font-display text-[11px] font-semibold tracking-[0.2em] text-blue-600 uppercase dark:text-sky-300/90">
                {children}
            </span>
        </div>
    );
}

/* ------------------------------------------------------------------ */
/*  Page                                                                */
/* ------------------------------------------------------------------ */

export default function Welcome({
    settings,
    features,
    focusAreas,
    services,
    testimonials,
    partners,
    projects,
    latestPosts,
}: WelcomeProps) {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 12);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const whatsappUrl = settings.whatsapp_number ? `https://wa.me/${settings.whatsapp_number}` : '#';
    const whatsappDisplay = settings.whatsapp_display || settings.whatsapp_number || '';
    const contactEmail = settings.contact_email || '';
    const websiteDomain = settings.website_domain || '';

    return (
        <>
            <Head title="EdutechArea — Mitra Transformasi Digital Pendidikan">
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&display=swap"
                    rel="stylesheet"
                />
                <link rel="icon" href="/images/logo-icon.png" type="image/png" />
                <meta
                    name="description"
                    content="EdutechArea — mitra strategis transformasi digital pendidikan. Sistem informasi akademik, LMS, smart campus, dan AI untuk institusi yang bertumbuh."
                />
            </Head>

            <style>{`
                .font-display { font-family: 'Space Grotesk', ui-sans-serif, sans-serif; }

                html { scroll-behavior: smooth; }
                section[id] { scroll-margin-top: 6.5rem; }

                @keyframes ea-float {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-14px); }
                }
                @keyframes ea-float-slow {
                    0%, 100% { transform: translateY(0px) translateX(0px); }
                    50% { transform: translateY(10px) translateX(-8px); }
                }
                @keyframes ea-pulse-ring {
                    0% { transform: scale(0.9); opacity: 0.6; }
                    70% { transform: scale(1.6); opacity: 0; }
                    100% { transform: scale(1.6); opacity: 0; }
                }
                @keyframes ea-bar-grow {
                    from { transform: scaleY(0); }
                    to { transform: scaleY(1); }
                }
                @keyframes ea-shine {
                    to { transform: translateX(120%); }
                }
                .ea-float { animation: ea-float 6s ease-in-out infinite; }
                .ea-float-slow { animation: ea-float-slow 9s ease-in-out infinite; }
                .ea-pulse::before {
                    content: '';
                    position: absolute;
                    inset: 0;
                    border-radius: inherit;
                    border: 1px solid rgba(56,189,248,0.6);
                    animation: ea-pulse-ring 2.4s ease-out infinite;
                }
                .ea-bar {
                    transform-origin: bottom;
                    animation: ea-bar-grow 0.9s cubic-bezier(0.16,1,0.3,1) both;
                }

                .ea-spotlight-glow {
                    background: radial-gradient(420px circle at var(--sx,50%) var(--sy,50%), rgba(37,99,235,0.10), transparent 70%);
                }
                .dark .ea-spotlight-glow {
                    background: radial-gradient(420px circle at var(--sx,50%) var(--sy,50%), rgba(56,189,248,0.16), transparent 70%);
                }
                .ea-spotlight:hover .ea-spotlight-glow { opacity: 1; }

                .ea-shiny-sweep {
                    background: linear-gradient(120deg, transparent 20%, rgba(255,255,255,0.55) 50%, transparent 80%);
                    transform: translateX(-120%);
                }
                .ea-shiny:hover .ea-shiny-sweep { animation: ea-shine 1.1s ease forwards; }

                @media (prefers-reduced-motion: reduce) {
                    html { scroll-behavior: auto; }
                    .ea-float, .ea-float-slow, .ea-pulse::before, .ea-bar, .ea-shiny-sweep { animation: none !important; }
                }
            `}</style>

            <div className="relative isolate min-h-screen overflow-x-clip bg-[#F6F9FF] text-slate-900 antialiased selection:bg-blue-500/20 dark:bg-[#050B18] dark:text-white">
                {/* Ambient background */}
                <div className="pointer-events-none fixed inset-0 -z-10">
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_120%_60%_at_50%_-10%,#DDEBFF_0%,#F6F9FF_55%)] dark:bg-[radial-gradient(ellipse_120%_60%_at_50%_-10%,#0A2A63_0%,#050B18_55%)]" />
                    <div
                        className="absolute inset-0 opacity-[0.35] dark:opacity-[0.15]"
                        style={{
                            backgroundImage:
                                'linear-gradient(rgba(37,99,235,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(37,99,235,0.35) 1px, transparent 1px)',
                            backgroundSize: '52px 52px',
                            maskImage: 'radial-gradient(ellipse 70% 50% at 50% 0%, black, transparent)',
                        }}
                    />
                    <div className="ea-float-slow absolute top-[8%] right-[8%] h-72 w-72 rounded-full bg-blue-400/20 blur-[100px] dark:bg-blue-600/20" />
                    <div className="ea-float-slow absolute top-[55%] left-[-4%] h-80 w-80 rounded-full bg-sky-400/15 blur-[110px] dark:bg-sky-500/10" />
                </div>

                {/* -------------------------------------------------- Nav */}
                <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? 'py-3' : 'py-5'}`}>
                    <div className="mx-auto max-w-7xl px-6">
                        <div
                            className={`flex items-center justify-between rounded-2xl border px-4 py-2.5 backdrop-blur-xl transition-all duration-300 ${
                                scrolled
                                    ? 'border-slate-200 bg-white/85 shadow-[0_8px_30px_-12px_rgba(15,23,42,0.15)] dark:border-white/10 dark:bg-[#050B18]/80 dark:shadow-[0_8px_30px_-8px_rgba(0,0,0,0.6)]'
                                    : 'border-slate-200/60 bg-white/50 dark:border-white/5 dark:bg-white/[0.02]'
                            }`}
                        >
                            <a href="#" className="flex items-center gap-2.5">
                                <img
                                    src="/images/logo-icon.png"
                                    alt="EdutechArea"
                                    className="h-9 w-auto drop-shadow-[0_0_10px_rgba(37,99,235,0.15)] dark:drop-shadow-[0_0_12px_rgba(56,132,255,0.35)]"
                                />
                                <span className="font-display text-lg leading-none font-bold tracking-tight text-slate-900 dark:text-white">
                                    Edutech<span className="text-blue-600 dark:text-sky-400">Area</span>
                                </span>
                            </a>

                            <nav className="hidden items-center gap-8 lg:flex">
                                {navLinks.map((l) => (
                                    <a
                                        key={l.href}
                                        href={l.href}
                                        className="text-sm text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-300/90 dark:hover:text-white"
                                    >
                                        {l.label}
                                    </a>
                                ))}
                                <Link
                                    href="/blog"
                                    className="text-sm text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-300/90 dark:hover:text-white"
                                >
                                    Blog
                                </Link>
                            </nav>

                            <div className="hidden items-center gap-3 lg:flex">
                                {contactEmail ? (
                                    <a
                                        href={`mailto:${contactEmail}`}
                                        className="text-sm text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-300/90 dark:hover:text-white"
                                    >
                                        {contactEmail}
                                    </a>
                                ) : null}
                                <ThemeToggle />
                                <a
                                    href={whatsappUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="group inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-blue-600 to-sky-400 px-4 py-2 text-sm font-semibold text-white shadow-[0_0_20px_-4px_rgba(37,99,235,0.6)] transition-transform hover:scale-[1.03]"
                                >
                                    Diskusi Kebutuhan
                                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                </a>
                            </div>

                            <div className="flex items-center gap-2 lg:hidden">
                                <ThemeToggle />
                                <button
                                    onClick={() => setMenuOpen((v) => !v)}
                                    className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-700 dark:border-white/10 dark:text-white"
                                    aria-label="Buka menu"
                                >
                                    {menuOpen ? <X className="h-[18px] w-[18px]" /> : <Menu className="h-[18px] w-[18px]" />}
                                </button>
                            </div>
                        </div>

                        {menuOpen && (
                            <div className="mt-2 rounded-2xl border border-slate-200 bg-white/95 p-4 backdrop-blur-xl lg:hidden dark:border-white/10 dark:bg-[#050B18]/95">
                                <nav className="flex flex-col gap-1">
                                    {navLinks.map((l) => (
                                        <a
                                            key={l.href}
                                            href={l.href}
                                            onClick={() => setMenuOpen(false)}
                                            className="rounded-lg px-3 py-2.5 text-sm text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/5"
                                        >
                                            {l.label}
                                        </a>
                                    ))}
                                    <Link
                                        href="/blog"
                                        onClick={() => setMenuOpen(false)}
                                        className="rounded-lg px-3 py-2.5 text-sm text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/5"
                                    >
                                        Blog
                                    </Link>
                                </nav>
                                <a
                                    href={whatsappUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="mt-3 flex items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-blue-600 to-sky-400 px-4 py-2.5 text-sm font-semibold text-white"
                                >
                                    Diskusi Kebutuhan <ArrowUpRight className="h-4 w-4" />
                                </a>
                            </div>
                        )}
                    </div>
                </header>

                {/* -------------------------------------------------- Hero */}
                <section className="relative overflow-hidden px-6 pt-40 pb-24 lg:pt-48 lg:pb-32">
                    <div className="pointer-events-none absolute inset-0 -z-10 opacity-40 dark:opacity-60">
                        <LiquidEther
                            colors={['#2563EB', '#38BDF8', '#93C5FD']}
                            mouseForce={18}
                            cursorSize={110}
                            resolution={0.5}
                            autoDemo
                            autoSpeed={0.4}
                            autoIntensity={1.8}
                            autoResumeDelay={2500}
                            takeoverDuration={0.3}
                        />
                    </div>

                    <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">
                        <div>
                            <ScrollReveal>
                                <SectionEyebrow>Mitra Transformasi Digital Pendidikan</SectionEyebrow>
                            </ScrollReveal>

                            <h1 className="font-display text-4xl leading-[1.08] font-bold tracking-tight sm:text-5xl lg:text-[3.4rem]">
                                <BlurText text="Investasi Sistem." as="span" className="block" />
                                <BlurText
                                    text="Kerja Sama Jangka Panjang."
                                    delay={280}
                                    as="span"
                                    className="block bg-gradient-to-r from-blue-600 via-blue-500 to-sky-400 bg-clip-text text-transparent"
                                />
                            </h1>

                            <ScrollReveal delay={150}>
                                <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 lg:text-lg dark:text-slate-300/90">
                                    EdutechArea hadir sebagai{' '}
                                    <span className="font-medium text-slate-900 dark:text-white">mitra strategis</span>, bukan
                                    sekadar penyedia jasa. Kami membantu institusi pendidikan membangun ekosistem digital yang
                                    modern, terintegrasi, aman, dan berkelanjutan — untuk mendukung pertumbuhan institusi Anda
                                    selama bertahun-tahun ke depan.
                                </p>
                            </ScrollReveal>

                            <ScrollReveal delay={250}>
                                <div className="mt-9 flex flex-col gap-3.5 sm:flex-row">
                                    <ShinyButton
                                        href={whatsappUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="gap-2 rounded-full bg-gradient-to-r from-blue-600 to-sky-400 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_30px_-6px_rgba(37,99,235,0.7)] transition-transform hover:scale-[1.02]"
                                    >
                                        <MessageCircle className="h-4 w-4" />
                                        Diskusikan Kebutuhan Institusi
                                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                                    </ShinyButton>
                                    <a
                                        href="#layanan"
                                        className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white/60 px-6 py-3.5 text-sm font-semibold text-slate-800 backdrop-blur-md transition-colors hover:bg-white dark:border-white/15 dark:bg-white/[0.03] dark:text-white dark:hover:bg-white/[0.08]"
                                    >
                                        Lihat Layanan Utama
                                    </a>
                                </div>
                            </ScrollReveal>

                            <ScrollReveal delay={350}>
                                <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-slate-200 pt-7 dark:border-white/10">
                                    {['Sistem Terintegrasi', 'Aman & Andal', 'Pendampingan Berkelanjutan'].map((t) => (
                                        <div key={t} className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                                            <span className="h-1.5 w-1.5 rounded-full bg-blue-500 dark:bg-sky-400" />
                                            {t}
                                        </div>
                                    ))}
                                </div>
                            </ScrollReveal>
                        </div>

                        {/* Hero visual — glass dashboard mockup */}
                        <ScrollReveal delay={200} className="relative">
                            <div className="ea-float-slow absolute -top-10 -right-6 opacity-70">
                                <PixelTrail />
                            </div>

                            <SpotlightCard className="p-3 shadow-[0_30px_80px_-25px_rgba(15,23,42,0.18)] sm:p-4 dark:shadow-[0_30px_80px_-25px_rgba(0,0,0,0.7)]">
                                <div className="absolute inset-0 -z-10 bg-gradient-to-br from-blue-500/5 via-transparent to-sky-400/5" />

                                <div className="mb-3 flex items-center gap-1.5 px-1.5 pt-1">
                                    <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
                                    <span className="h-2.5 w-2.5 rounded-full bg-amber-300/70" />
                                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                                    <span className="ml-3 rounded-full bg-slate-100 px-3 py-1 text-[11px] text-slate-500 dark:bg-white/[0.06] dark:text-slate-400">
                                        portal.edutecharea.com
                                    </span>
                                </div>

                                <div className="grid grid-cols-3 gap-3 rounded-xl border border-slate-200/70 bg-white/60 p-4 dark:border-white/10 dark:bg-[#081226]/60">
                                    <div className="col-span-1 space-y-2">
                                        <div className="mb-3 flex items-center gap-2">
                                            <div className="ea-pulse relative h-7 w-7 rounded-lg bg-gradient-to-br from-blue-500 to-sky-400" />
                                            <div className="h-2 w-14 rounded-full bg-slate-200 dark:bg-white/15" />
                                        </div>
                                        {[100, 70, 85, 55, 40].map((w, i) => (
                                            <div
                                                key={i}
                                                className={`h-2.5 rounded-full ${
                                                    i === 0 ? 'bg-blue-500/70 dark:bg-sky-400/70' : 'bg-slate-200 dark:bg-white/[0.07]'
                                                }`}
                                                style={{ width: `${w}%` }}
                                            />
                                        ))}
                                    </div>

                                    <div className="col-span-2 space-y-3">
                                        <div className="grid grid-cols-2 gap-3">
                                            <div className="rounded-lg border border-slate-200/70 bg-white/70 p-3 dark:border-white/10 dark:bg-white/[0.04]">
                                                <div className="mb-2 h-2 w-16 rounded-full bg-slate-200 dark:bg-white/15" />
                                                <div className="font-display text-lg font-bold text-slate-900 dark:text-white">
                                                    <CountUp target={98.6} suffix="%" decimals={1} />
                                                </div>
                                                <div className="text-[10px] text-slate-500 dark:text-slate-400">Uptime Sistem</div>
                                            </div>
                                            <div className="rounded-lg border border-slate-200/70 bg-white/70 p-3 dark:border-white/10 dark:bg-white/[0.04]">
                                                <div className="mb-2 h-2 w-14 rounded-full bg-slate-200 dark:bg-white/15" />
                                                <div className="font-display text-lg font-bold text-slate-900 dark:text-white">
                                                    +<CountUp target={42} suffix="%" />
                                                </div>
                                                <div className="text-[10px] text-slate-500 dark:text-slate-400">Efisiensi Proses</div>
                                            </div>
                                        </div>

                                        <div className="rounded-lg border border-slate-200/70 bg-white/70 p-3 dark:border-white/10 dark:bg-white/[0.04]">
                                            <div className="mb-3 h-2 w-24 rounded-full bg-slate-200 dark:bg-white/15" />
                                            <div className="flex h-20 items-end gap-2">
                                                {[45, 70, 55, 90, 65, 80, 60].map((h, i) => (
                                                    <div
                                                        key={i}
                                                        className="ea-bar flex-1 rounded-sm bg-gradient-to-t from-blue-600 to-sky-400"
                                                        style={{ height: `${h}%`, animationDelay: `${i * 90}ms` }}
                                                    />
                                                ))}
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-3 rounded-lg border border-slate-200/70 bg-white/70 p-3 dark:border-white/10 dark:bg-white/[0.04]">
                                            <div
                                                className="h-12 w-12 shrink-0 rounded-full"
                                                style={{ background: 'conic-gradient(#38bdf8 0% 65%, #1d4ed8 65% 100%)' }}
                                            />
                                            <div className="flex-1 space-y-1.5">
                                                <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-white/10" />
                                                <div className="h-2 w-3/4 rounded-full bg-slate-200 dark:bg-white/10" />
                                                <div className="h-2 w-1/2 rounded-full bg-slate-200 dark:bg-white/10" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </SpotlightCard>

                            <SpotlightCard className="ea-float absolute -bottom-7 left-0 flex w-52 items-center gap-2.5 p-3 [animation-delay:1.2s]">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-sky-400">
                                    <ShieldCheck className="h-5 w-5 text-white" />
                                </div>
                                <div>
                                    <div className="text-sm font-semibold text-slate-900 dark:text-white">Data Terenkripsi</div>
                                    <div className="text-[11px] text-slate-500 dark:text-slate-400">Keamanan tingkat institusi</div>
                                </div>
                            </SpotlightCard>

                            <SpotlightCard className="ea-float absolute -top-6 left-40 flex w-44 items-center gap-2.5 p-3 [animation-delay:1.2s] sm:right-6">
                                <Handshake className="h-5 w-5 text-blue-600 dark:text-sky-300" />
                                <div className="text-[11px] leading-tight text-slate-600 dark:text-slate-300">
                                    Mitra strategis, <span className="text-slate-900 dark:text-white">bukan sekedar vendor</span>
                                </div>
                            </SpotlightCard>
                        </ScrollReveal>
                    </div>
                </section>

                {/* -------------------------------------------------- Mengapa */}
                <section id="keunggulan" className="relative px-6 py-24 lg:py-28">
                    <div className="mx-auto max-w-7xl">
                        <ScrollReveal className="mx-auto max-w-2xl text-center">
                            <SectionEyebrow>Mengapa Memilih EdutechArea</SectionEyebrow>
                            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                                Fondasi digital yang dibangun untuk bertahan
                            </h2>
                            <p className="mt-4 text-slate-500 dark:text-slate-400">
                                Prinsip yang mendasari setiap sistem yang kami kembangkan untuk institusi pendidikan.
                            </p>
                        </ScrollReveal>

                        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                            {features.map((item, i) => (
                                <ScrollReveal key={item.id} delay={i * 90}>
                                    <SpotlightCard className="h-full p-6">
                                        <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600/15 to-sky-400/10 ring-1 ring-blue-100 dark:from-blue-600/20 dark:to-sky-400/10 dark:ring-white/10">
                                            <DynamicIcon name={item.icon} className="h-5 w-5 text-blue-600 dark:text-sky-300" />
                                        </div>
                                        <h3 className="font-display mb-2 text-base font-semibold text-slate-900 dark:text-white">
                                            {item.title}
                                        </h3>
                                        <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">{item.description}</p>
                                    </SpotlightCard>
                                </ScrollReveal>
                            ))}
                        </div>
                    </div>
                </section>

                {/* -------------------------------------------------- Bukan sekadar vendor */}
                <section id="tentang" className="relative px-6 py-6">
                    <div className="mx-auto max-w-7xl">
                        <ScrollReveal className="relative overflow-hidden rounded-3xl border border-blue-900/10 bg-gradient-to-br from-[#EAF1FF] via-white to-[#F6F9FF] p-8 sm:p-10 lg:p-14 dark:border-white/10 dark:from-[#0A1A3E] dark:via-[#081633] dark:to-[#050B18]">
                            <div className="ea-float-slow pointer-events-none absolute -top-16 -right-16 h-64 w-64 rounded-full bg-blue-400/15 blur-[90px] dark:bg-blue-500/20" />

                            <div className="relative grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
                                <div>
                                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-sm ring-1 ring-blue-100 dark:bg-white/[0.06] dark:shadow-none dark:ring-white/10">
                                        <Handshake className="h-6 w-6 text-blue-600 dark:text-sky-300" />
                                    </div>
                                    <h2 className="font-display text-2xl leading-tight font-bold tracking-tight sm:text-3xl">
                                        Kami bukan sekadar vendor, kami adalah{' '}
                                        <span className="bg-gradient-to-r from-blue-600 to-sky-500 bg-clip-text text-transparent">
                                            mitra strategis
                                        </span>{' '}
                                        Anda.
                                    </h2>
                                    <p className="mt-5 leading-relaxed text-slate-600 dark:text-slate-300/90">
                                        Kami percaya bahwa keberhasilan sebuah sistem tidak ditentukan saat sistem selesai
                                        dibuat, tetapi ketika sistem tersebut terus berkembang mengikuti kebutuhan
                                        institusi. Karena itu, kami membangun hubungan yang berorientasi pada tujuan
                                        jangka panjang.
                                    </p>
                                </div>

                                <div className="grid gap-3.5 sm:grid-cols-1">
                                    {focusAreas.map((f) => (
                                        <div
                                            key={f.id}
                                            className="flex items-start gap-4 rounded-xl border border-slate-200/70 bg-white/70 p-4 dark:border-white/10 dark:bg-white/[0.03]"
                                        >
                                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 dark:bg-white/[0.06]">
                                                <DynamicIcon name={f.icon} className="h-[18px] w-[18px] text-blue-600 dark:text-sky-300" />
                                            </div>
                                            <div>
                                                <div className="text-sm font-semibold text-slate-900 dark:text-white">{f.title}</div>
                                                <div className="mt-0.5 text-[13px] leading-relaxed text-slate-500 dark:text-slate-400">
                                                    {f.description}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </ScrollReveal>
                    </div>
                </section>

                {/* -------------------------------------------------- Layanan */}
                <section id="layanan" className="relative px-6 py-24 lg:py-28">
                    <div className="mx-auto max-w-7xl">
                        <ScrollReveal className="mx-auto max-w-2xl text-center">
                            <SectionEyebrow>Layanan Utama</SectionEyebrow>
                            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                                Satu ekosistem, seluruh kebutuhan digital institusi
                            </h2>
                            <p className="mt-4 text-slate-500 dark:text-slate-400">
                                Dari sistem akademik hingga kecerdasan buatan —{' '}
                                <CountUp target={services.length} className="font-semibold text-blue-600 dark:text-sky-400" />
                                + layanan yang dirancang agar saling terhubung.
                            </p>
                        </ScrollReveal>

                        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {services.map((s, i) => (
                                <ScrollReveal key={s.id} delay={(i % 6) * 60}>
                                    <SpotlightCard className="group flex h-full items-center gap-4 p-5">
                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600/15 to-sky-400/10 ring-1 ring-blue-100 transition-colors group-hover:from-blue-600/25 group-hover:to-sky-400/20 dark:from-blue-600/20 dark:to-sky-400/10 dark:ring-white/10">
                                            <DynamicIcon name={s.icon} className="h-5 w-5 text-blue-600 dark:text-sky-300" />
                                        </div>
                                        <div className="text-sm leading-snug font-medium text-slate-700 dark:text-slate-200">
                                            {s.title}
                                        </div>
                                    </SpotlightCard>
                                </ScrollReveal>
                            ))}
                        </div>
                    </div>
                </section>

                {/* -------------------------------------------------- Proyek */}
                {projects.length > 0 ? (
                    <section id="proyek" className="relative px-6 py-24 lg:py-28">
                        <div className="mx-auto max-w-7xl">
                            <ScrollReveal className="mx-auto max-w-2xl text-center">
                                <SectionEyebrow>Showcase Proyek</SectionEyebrow>
                                <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                                    Sebagian proyek yang telah kami kerjakan
                                </h2>
                                <p className="mt-4 text-slate-500 dark:text-slate-400">
                                    Implementasi nyata di berbagai institusi pendidikan.
                                </p>
                            </ScrollReveal>

                            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                                {projects.map((p, i) => (
                                    <ScrollReveal key={p.id} delay={i * 80}>
                                        <SpotlightCard className="flex h-full flex-col overflow-hidden p-0">
                                            <div className="relative aspect-video w-full overflow-hidden bg-gradient-to-br from-blue-600/10 to-sky-400/5">
                                                {p.image_path ? (
                                                    <img
                                                        src={storageUrl(p.image_path)!}
                                                        alt={p.title}
                                                        className="h-full w-full object-cover"
                                                    />
                                                ) : (
                                                    <div className="flex h-full w-full items-center justify-center">
                                                        <span className="font-display text-3xl font-bold text-blue-600/20 dark:text-sky-400/15">
                                                            EA
                                                        </span>
                                                    </div>
                                                )}
                                                {p.is_featured ? (
                                                    <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-blue-700 shadow-sm backdrop-blur-md dark:bg-black/60 dark:text-sky-300">
                                                        <Star className="h-3 w-3 fill-current" />
                                                        Unggulan
                                                    </span>
                                                ) : null}
                                            </div>
                                            <div className="flex flex-1 flex-col p-5">
                                                {p.category ? (
                                                    <span className="font-display text-[11px] font-semibold tracking-[0.15em] text-blue-600 uppercase dark:text-sky-400">
                                                        {p.category}
                                                    </span>
                                                ) : null}
                                                <h3 className="mt-1.5 font-semibold text-slate-900 dark:text-white">{p.title}</h3>
                                                {p.description ? (
                                                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                                                        {p.description}
                                                    </p>
                                                ) : null}
                                                {p.url ? (
                                                    <a
                                                        href={p.url}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-blue-600 dark:text-sky-400"
                                                    >
                                                        Lihat Detail
                                                        <ArrowRight className="h-3.5 w-3.5" />
                                                    </a>
                                                ) : null}
                                            </div>
                                        </SpotlightCard>
                                    </ScrollReveal>
                                ))}
                            </div>
                        </div>
                    </section>
                ) : null}

                {/* -------------------------------------------------- Testimoni */}
                {testimonials.length > 0 ? (
                    <section id="testimoni" className="relative px-6 py-24 lg:py-28">
                        <div className="mx-auto max-w-7xl">
                            <ScrollReveal className="mx-auto max-w-2xl text-center">
                                <SectionEyebrow>Testimoni</SectionEyebrow>
                                <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                                    Dipercaya oleh institusi pendidikan
                                </h2>
                            </ScrollReveal>

                            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                                {testimonials.map((t, i) => (
                                    <ScrollReveal key={t.id} delay={i * 90}>
                                        <SpotlightCard className="flex h-full flex-col p-6">
                                            <Quote className="mb-3 h-6 w-6 text-blue-200 dark:text-white/10" />
                                            {t.rating ? (
                                                <div className="mb-3 flex gap-0.5">
                                                    {Array.from({ length: 5 }).map((_, idx) => (
                                                        <Star
                                                            key={idx}
                                                            className={`h-3.5 w-3.5 ${
                                                                idx < t.rating!
                                                                    ? 'fill-amber-400 text-amber-400'
                                                                    : 'text-slate-200 dark:text-white/10'
                                                            }`}
                                                        />
                                                    ))}
                                                </div>
                                            ) : null}
                                            <p className="flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                                                &ldquo;{t.quote}&rdquo;
                                            </p>
                                            <div className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-5 dark:border-white/10">
                                                <div className="bg-muted flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full">
                                                    {t.avatar_path ? (
                                                        <img
                                                            src={storageUrl(t.avatar_path)!}
                                                            alt={t.name}
                                                            className="h-full w-full object-cover"
                                                        />
                                                    ) : (
                                                        <span className="font-display text-sm font-semibold text-blue-600 dark:text-sky-400">
                                                            {t.name.charAt(0)}
                                                        </span>
                                                    )}
                                                </div>
                                                <div>
                                                    <div className="text-sm font-semibold text-slate-900 dark:text-white">{t.name}</div>
                                                    {t.role ? (
                                                        <div className="text-xs text-slate-500 dark:text-slate-400">{t.role}</div>
                                                    ) : null}
                                                </div>
                                            </div>
                                        </SpotlightCard>
                                    </ScrollReveal>
                                ))}
                            </div>
                        </div>
                    </section>
                ) : null}

                {/* -------------------------------------------------- Mitra */}
                {partners.length > 0 ? (
                    <section id="mitra" className="relative px-6 py-16">
                        <div className="mx-auto max-w-7xl">
                            <ScrollReveal className="mb-10 text-center">
                                <p className="text-sm text-slate-500 dark:text-slate-400">
                                    Dipercaya oleh institusi pendidikan di berbagai daerah
                                </p>
                            </ScrollReveal>
                            <ScrollReveal>
                                <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
                                    {partners.map((p) => {
                                        const content = p.logo_path ? (
                                            <img
                                                src={storageUrl(p.logo_path)!}
                                                alt={p.name}
                                                className="h-8 w-auto object-contain sm:h-10"
                                            />
                                        ) : (
                                            <span className="font-display font-semibold text-slate-400 dark:text-slate-500">
                                                {p.name}
                                            </span>
                                        );

                                        return p.website_url ? (
                                            <a
                                                key={p.id}
                                                href={p.website_url}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="opacity-70 grayscale transition-all hover:opacity-100 hover:grayscale-0"
                                            >
                                                {content}
                                            </a>
                                        ) : (
                                            <div key={p.id} className="opacity-70 grayscale transition-all hover:opacity-100 hover:grayscale-0">
                                                {content}
                                            </div>
                                        );
                                    })}
                                </div>
                            </ScrollReveal>
                        </div>
                    </section>
                ) : null}

                {/* -------------------------------------------------- Filosofi */}
                <section id="filosofi" className="relative px-6 py-6">
                    <div className="mx-auto max-w-4xl">
                        <ScrollReveal>
                            <SpotlightCard className="relative overflow-hidden px-8 py-14 text-center sm:px-16">
                                <div className="pointer-events-none absolute top-6 left-8 opacity-30">
                                    <PixelTrail />
                                </div>
                                <SectionEyebrow>Filosofi EdutechArea</SectionEyebrow>
                                {settings.philosophy_quote ? (
                                    <p className="font-display mx-auto max-w-2xl text-xl leading-relaxed font-medium tracking-tight text-slate-900 sm:text-2xl dark:text-white">
                                        &ldquo;{settings.philosophy_quote}&rdquo;
                                    </p>
                                ) : null}
                                {settings.philosophy_description ? (
                                    <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                                        {settings.philosophy_description}
                                    </p>
                                ) : null}
                            </SpotlightCard>
                        </ScrollReveal>
                    </div>
                </section>

                {/* -------------------------------------------------- Blog teaser */}
                {latestPosts.length > 0 ? (
                    <section className="relative px-6 py-24 lg:py-28">
                        <div className="mx-auto max-w-7xl">
                            <ScrollReveal className="mb-14 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                                <div>
                                    <SectionEyebrow>Artikel Terbaru</SectionEyebrow>
                                    <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                                        Wawasan Transformasi Digital Pendidikan
                                    </h2>
                                </div>
                                <Link
                                    href="/blog"
                                    className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 dark:text-sky-400"
                                >
                                    Lihat Semua Artikel
                                    <ArrowRight className="h-3.5 w-3.5" />
                                </Link>
                            </ScrollReveal>

                            <div className="grid gap-6 sm:grid-cols-3">
                                {latestPosts.map((post, i) => (
                                    <ScrollReveal key={post.id} delay={i * 90}>
                                        <Link
                                            href={`/blog/${post.slug}`}
                                            className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white/70 backdrop-blur-xl transition-colors hover:border-blue-300/70 dark:border-white/10 dark:bg-white/[0.035] dark:hover:border-white/20"
                                        >
                                            <div className="bg-muted aspect-video w-full overflow-hidden">
                                                {post.cover_image_path ? (
                                                    <img
                                                        src={storageUrl(post.cover_image_path)!}
                                                        alt={post.title}
                                                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                                    />
                                                ) : (
                                                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-blue-600/10 to-sky-400/5">
                                                        <span className="font-display text-2xl font-bold text-blue-600/30 dark:text-sky-400/20">
                                                            EA
                                                        </span>
                                                    </div>
                                                )}
                                            </div>
                                            <div className="flex flex-1 flex-col p-5">
                                                <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                                                    <CalendarDays className="h-3.5 w-3.5" />
                                                    {formatDate(post.published_at)}
                                                </div>
                                                <h3 className="font-display mt-2 text-base font-semibold tracking-tight text-slate-900 dark:text-white">
                                                    {post.title}
                                                </h3>
                                                {post.excerpt ? (
                                                    <p className="mt-2 line-clamp-2 flex-1 text-sm text-slate-500 dark:text-slate-400">
                                                        {post.excerpt}
                                                    </p>
                                                ) : null}
                                            </div>
                                        </Link>
                                    </ScrollReveal>
                                ))}
                            </div>
                        </div>
                    </section>
                ) : null}

                {/* -------------------------------------------------- CTA / Kontak */}
                <section id="kontak" className="relative px-6 py-24 lg:py-28">
                    <div className="mx-auto max-w-7xl">
                        <ScrollReveal className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-blue-700 via-blue-600 to-sky-500 px-8 py-14 sm:px-14 lg:py-20">
                            <div
                                className="absolute inset-0 opacity-[0.12]"
                                style={{
                                    backgroundImage:
                                        'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
                                    backgroundSize: '44px 44px',
                                }}
                            />
                            <div className="ea-float-slow pointer-events-none absolute -top-10 -left-10 h-56 w-56 rounded-full bg-white/10 blur-[80px]" />

                            <div className="relative mx-auto max-w-2xl text-center">
                                <h2 className="font-display text-3xl leading-tight font-bold tracking-tight text-white sm:text-4xl">
                                    Bangun Sistem Hari Ini,
                                    <br />
                                    Raih Dampak Jangka Panjang.
                                </h2>
                                <p className="mt-4 text-blue-50/90">
                                    Mari berdiskusi mengenai kebutuhan institusi Anda dan wujudkan transformasi digital yang
                                    memberikan manfaat nyata bagi civitas akademika.
                                </p>

                                <div className="mt-9 flex flex-col justify-center gap-3.5 sm:flex-row">
                                    <ShinyButton
                                        href={whatsappUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-blue-700 shadow-lg transition-transform hover:scale-[1.02]"
                                    >
                                        <MessageCircle className="h-4 w-4" />
                                        Chat via WhatsApp
                                    </ShinyButton>
                                    {contactEmail ? (
                                        <a
                                            href={`mailto:${contactEmail}`}
                                            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/20"
                                        >
                                            <Mail className="h-4 w-4" />
                                            {contactEmail}
                                        </a>
                                    ) : null}
                                </div>

                                <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-t border-white/20 pt-7 text-sm text-blue-50/90">
                                    {websiteDomain ? (
                                        <a href={`https://${websiteDomain}`} className="flex items-center gap-2 hover:text-white">
                                            <Globe className="h-4 w-4" /> {websiteDomain}
                                        </a>
                                    ) : null}
                                    {whatsappDisplay ? (
                                        <a
                                            href={whatsappUrl}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="flex items-center gap-2 hover:text-white"
                                        >
                                            <MessageCircle className="h-4 w-4" /> {whatsappDisplay}
                                        </a>
                                    ) : null}
                                    {contactEmail ? (
                                        <a href={`mailto:${contactEmail}`} className="flex items-center gap-2 hover:text-white">
                                            <Mail className="h-4 w-4" /> {contactEmail}
                                        </a>
                                    ) : null}
                                </div>
                            </div>
                        </ScrollReveal>
                    </div>
                </section>

                {/* -------------------------------------------------- Footer */}
                <footer className="relative border-t border-slate-200 px-6 py-10 dark:border-white/10">
                    <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 sm:flex-row">
                        <div className="rounded-2xl bg-white p-2.5 shadow-sm ring-1 ring-slate-200 dark:shadow-none dark:ring-white/10">
                            <img src="/images/logo.png" alt="EdutechArea — edutecharea.com" className="h-16 w-auto" />
                        </div>
                        <p className="text-center text-xs text-slate-500 sm:text-right dark:text-slate-500">
                            © {new Date().getFullYear()} EdutechArea.
                            <br className="sm:hidden" /> Investasi cerdas untuk masa depan pendidikan.
                        </p>
                    </div>
                </footer>
            </div>
        </>
    );
}
