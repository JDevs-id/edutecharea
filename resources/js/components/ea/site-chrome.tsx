import { Link } from '@inertiajs/react';
import { ArrowLeft, Globe, Mail, MessageCircle } from 'lucide-react';

import { ThemeToggle } from '@/components/ea/theme-toggle';

export function BrandAmbientStyles() {
    return (
        <style>{`
            .font-display { font-family: 'Space Grotesk', ui-sans-serif, sans-serif; }
            html { scroll-behavior: smooth; }
            @media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }
        `}</style>
    );
}

export function SiteAmbientBackground() {
    return (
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
        </div>
    );
}

export function SiteHeader() {
    return (
        <header className="fixed inset-x-0 top-0 z-50 py-5">
            <div className="mx-auto max-w-5xl px-6">
                <div className="border-slate-200/60 bg-white/50 dark:border-white/5 dark:bg-white/[0.02] flex items-center justify-between rounded-2xl border px-4 py-2.5 backdrop-blur-xl">
                    <Link href="/" className="flex items-center gap-2.5">
                        <img src="/images/logo-icon.png" alt="EdutechArea" className="h-8 w-auto" />
                        <span className="font-display text-base leading-none font-bold tracking-tight text-slate-900 dark:text-white">
                            Edutech<span className="text-blue-600 dark:text-sky-400">Area</span>
                        </span>
                    </Link>

                    <div className="flex items-center gap-3">
                        <Link
                            href="/"
                            className="hidden items-center gap-1.5 text-sm text-slate-600 transition-colors hover:text-slate-900 sm:flex dark:text-slate-300/90 dark:hover:text-white"
                        >
                            <ArrowLeft className="h-3.5 w-3.5" />
                            Beranda
                        </Link>
                        <ThemeToggle />
                    </div>
                </div>
            </div>
        </header>
    );
}

export function SiteFooter({
    contactEmail,
    whatsappUrl,
    websiteDomain,
}: {
    contactEmail?: string | null;
    whatsappUrl?: string | null;
    websiteDomain?: string | null;
}) {
    return (
        <footer className="relative border-t border-slate-200 px-6 py-10 dark:border-white/10">
            <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 sm:flex-row">
                <Link href="/" className="rounded-2xl bg-white p-2.5 shadow-sm ring-1 ring-slate-200 dark:shadow-none dark:ring-white/10">
                    <img src="/images/logo.png" alt="EdutechArea — edutecharea.com" className="h-14 w-auto" />
                </Link>

                <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-slate-500 dark:text-slate-400">
                    {websiteDomain ? (
                        <a href={`https://${websiteDomain}`} className="flex items-center gap-1.5 hover:text-slate-900 dark:hover:text-white">
                            <Globe className="h-3.5 w-3.5" /> {websiteDomain}
                        </a>
                    ) : null}
                    {whatsappUrl ? (
                        <a href={whatsappUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-slate-900 dark:hover:text-white">
                            <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
                        </a>
                    ) : null}
                    {contactEmail ? (
                        <a href={`mailto:${contactEmail}`} className="flex items-center gap-1.5 hover:text-slate-900 dark:hover:text-white">
                            <Mail className="h-3.5 w-3.5" /> {contactEmail}
                        </a>
                    ) : null}
                </div>
            </div>
        </footer>
    );
}
