import { Head, Link } from '@inertiajs/react';
import {
    ArrowRight,
    Handshake,
    Newspaper,
    Puzzle,
    Settings as SettingsIcon,
    Star,
    Target,
    Users,
    Workflow,
} from 'lucide-react';

import type { BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [{ title: 'Admin', href: '/admin' }];

interface Counts {
    features: number;
    focusAreas: number;
    services: number;
    testimonials: number;
    partners: number;
    projects: number;
    blogPublished: number;
    blogDraft: number;
    users: number;
}

export default function AdminIndex({ counts }: { counts: Counts }) {
    const sections = [
        {
            title: 'Keunggulan',
            description: 'Kartu "Mengapa Memilih EdutechArea".',
            href: '/admin/features',
            icon: Puzzle,
            meta: `${counts.features} item`,
        },
        {
            title: 'Fokus Kami',
            description: 'Poin fokus pada bagian "Bukan Sekadar Vendor".',
            href: '/admin/focus-areas',
            icon: Target,
            meta: `${counts.focusAreas} item`,
        },
        {
            title: 'Layanan Utama',
            description: 'Daftar layanan yang ditawarkan.',
            href: '/admin/services',
            icon: Workflow,
            meta: `${counts.services} item`,
        },
        {
            title: 'Testimoni',
            description: 'Testimoni klien di halaman utama.',
            href: '/admin/testimonials',
            icon: Star,
            meta: `${counts.testimonials} item`,
        },
        {
            title: 'Mitra',
            description: 'Logo mitra/institusi.',
            href: '/admin/partners',
            icon: Handshake,
            meta: `${counts.partners} item`,
        },
        {
            title: 'Showcase Proyek',
            description: 'Portofolio proyek yang pernah dikerjakan.',
            href: '/admin/projects',
            icon: Newspaper,
            meta: `${counts.projects} item`,
        },
        {
            title: 'Blog',
            description: 'Artikel — terbit dan draf.',
            href: '/admin/blog',
            icon: Newspaper,
            meta: `${counts.blogPublished} terbit · ${counts.blogDraft} draf`,
        },
        {
            title: 'Pengaturan Situs',
            description: 'Profil, kontak, domain, dan filosofi perusahaan.',
            href: '/admin/settings',
            icon: SettingsIcon,
            meta: null,
        },
        {
            title: 'Kelola Pengguna',
            description: 'Akun internal yang dapat login ke panel ini.',
            href: '/admin/users',
            icon: Users,
            meta: `${counts.users} akun`,
        },
    ];

    return (
        <>
            <Head title="Kelola Konten" />
            <div className="p-4 md:p-6 space-y-6">
                <div>
                    <h1 className="text-xl font-semibold tracking-tight">Kelola Konten</h1>
                    <p className="text-muted-foreground mt-1 text-sm">
                        Semua konten yang tampil di landing page EdutechArea, dikelola dari satu tempat.
                    </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {sections.map((section) => (
                        <Link
                            key={section.href}
                            href={section.href}
                            className="group hover:border-primary/40 hover:bg-accent/40 relative flex flex-col gap-3 rounded-xl border p-5 transition-colors"
                        >
                            <div className="flex items-center justify-between">
                                <div className="bg-muted flex h-10 w-10 items-center justify-center rounded-lg">
                                    <section.icon className="h-5 w-5" />
                                </div>
                                <ArrowRight className="text-muted-foreground h-4 w-4 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                            </div>
                            <div>
                                <h2 className="font-medium">{section.title}</h2>
                                <p className="text-muted-foreground mt-0.5 text-sm">{section.description}</p>
                            </div>
                            {section.meta ? (
                                <span className="text-muted-foreground mt-auto text-xs">{section.meta}</span>
                            ) : null}
                        </Link>
                    ))}
                </div>
            </div>
        </>
    );
}

AdminIndex.layout = { breadcrumbs };
