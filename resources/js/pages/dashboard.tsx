import { Head, Link } from '@inertiajs/react';
import {
    Area,
    AreaChart,
    Bar,
    BarChart,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from 'recharts';
import {
    Eye,
    FileText,
    Handshake,
    LayoutDashboard,
    Newspaper,
    Puzzle,
    Star,
    Target,
    Users,
    Workflow,
} from 'lucide-react';

import { RatingStars } from '@/components/admin/rating-stars';
import { StatCard } from '@/components/admin/stat-card';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { storageUrl } from '@/lib/storage';
import type { BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [{ title: 'Dashboard', href: '/dashboard' }];

interface Stats {
    totalVisits: number;
    visitsTrend: number | null;
    uniqueVisitors: number;
    totalClients: number;
    avgRating: number | null;
    testimonialCount: number;
    publishedPosts: number;
    windowDays: number;
}

interface VisitPoint {
    date: string;
    label: string;
    visits: number;
}

interface TopPost {
    id: number;
    title: string;
    slug: string;
    status: 'draft' | 'published';
    published_at: string | null;
    views: number;
}

interface RatingBucket {
    star: number;
    count: number;
}

interface RecentTestimonial {
    id: number;
    name: string;
    role: string | null;
    quote: string;
    rating: number | null;
    avatar_path: string | null;
}

interface ContentCounts {
    features: number;
    focusAreas: number;
    services: number;
    projects: number;
    partners: number;
}

function ChartTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number }>; label?: string }) {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-popover text-popover-foreground rounded-lg border px-3 py-2 text-xs shadow-md">
            <div className="font-medium">{label}</div>
            <div className="text-muted-foreground">{payload[0].value} kunjungan</div>
        </div>
    );
}

export default function Dashboard({
    stats,
    visitSeries,
    topPosts,
    ratingBreakdown,
    recentTestimonials,
    contentCounts,
}: {
    stats: Stats;
    visitSeries: VisitPoint[];
    topPosts: TopPost[];
    ratingBreakdown: RatingBucket[];
    recentTestimonials: RecentTestimonial[];
    contentCounts: ContentCounts;
}) {
    const maxViews = Math.max(1, ...topPosts.map((p) => p.views));

    return (
        <>
            <Head title="Dashboard" />
            <div className="space-y-6 p-4 md:p-6">
                <div>
                    <h1 className="text-xl font-semibold tracking-tight">Dashboard</h1>
                    <p className="text-muted-foreground mt-1 text-sm">
                        Ringkasan kunjungan situs, performa artikel, dan testimoni klien.
                    </p>
                </div>

                {/* KPI cards */}
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                    <StatCard
                        title={`Kunjungan (${stats.windowDays} Hari)`}
                        value={stats.totalVisits}
                        icon={Eye}
                        trend={stats.visitsTrend}
                        trendLabel="vs periode sebelumnya"
                    />
                    <StatCard title="Pengunjung Unik" value={stats.uniqueVisitors} icon={Users} />
                    <StatCard title="Klien / Mitra" value={stats.totalClients} icon={Handshake} />
                    <StatCard
                        title="Rating Testimoni"
                        value={stats.avgRating ?? '—'}
                        suffix={stats.avgRating ? `/5 (${stats.testimonialCount})` : undefined}
                        icon={Star}
                    />
                    <StatCard title="Artikel Terbit" value={stats.publishedPosts} icon={Newspaper} />
                </div>

                {/* Visits chart */}
                <Card>
                    <CardHeader>
                        <CardTitle>Kunjungan Situs</CardTitle>
                        <CardDescription>{stats.windowDays} hari terakhir — beranda dan blog.</CardDescription>
                    </CardHeader>
                    <CardContent className="pl-1">
                        <ResponsiveContainer width="100%" height={260}>
                            <AreaChart data={visitSeries} margin={{ top: 5, right: 16, left: -12, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="visitsFill" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.35} />
                                        <stop offset="95%" stopColor="var(--primary)" stopOpacity={0.02} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                                <XAxis
                                    dataKey="label"
                                    tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }}
                                    tickLine={false}
                                    axisLine={false}
                                    interval="preserveStartEnd"
                                    minTickGap={24}
                                />
                                <YAxis
                                    tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }}
                                    tickLine={false}
                                    axisLine={false}
                                    width={32}
                                    allowDecimals={false}
                                />
                                <Tooltip content={<ChartTooltip />} />
                                <Area
                                    type="monotone"
                                    dataKey="visits"
                                    stroke="var(--primary)"
                                    strokeWidth={2}
                                    fill="url(#visitsFill)"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                <div className="grid gap-4 lg:grid-cols-2">
                    {/* Top articles */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Artikel Paling Banyak Dikunjungi</CardTitle>
                            <CardDescription>Total kunjungan sepanjang waktu, per artikel.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            {topPosts.length === 0 ? (
                                <p className="text-muted-foreground py-8 text-center text-sm">
                                    Belum ada data kunjungan artikel.
                                </p>
                            ) : (
                                <div className="space-y-4">
                                    {topPosts.map((post, i) => (
                                        <div key={post.id} className="flex items-center gap-3">
                                            <span className="text-muted-foreground w-4 shrink-0 text-xs font-medium">
                                                {i + 1}
                                            </span>
                                            <div className="min-w-0 flex-1">
                                                <div className="flex items-center justify-between gap-2">
                                                    <Link
                                                        href={`/admin/blog/${post.id}/edit`}
                                                        className="truncate text-sm font-medium hover:underline"
                                                        title={post.title}
                                                    >
                                                        {post.title}
                                                    </Link>
                                                    <span className="text-muted-foreground shrink-0 text-xs">
                                                        {post.views} kunjungan
                                                    </span>
                                                </div>
                                                <div className="bg-muted mt-1.5 h-1.5 w-full overflow-hidden rounded-full">
                                                    <div
                                                        className="bg-primary h-full rounded-full"
                                                        style={{ width: `${Math.max(4, (post.views / maxViews) * 100)}%` }}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Rating breakdown */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Distribusi Rating Testimoni</CardTitle>
                            <CardDescription>
                                Rata-rata {stats.avgRating ?? '—'} dari {stats.testimonialCount} testimoni.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <ResponsiveContainer width="100%" height={160}>
                                <BarChart data={ratingBreakdown} margin={{ top: 0, right: 8, left: -28, bottom: 0 }}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                                    <XAxis
                                        dataKey="star"
                                        tickFormatter={(v) => `${v}★`}
                                        tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }}
                                        tickLine={false}
                                        axisLine={false}
                                    />
                                    <YAxis
                                        tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }}
                                        tickLine={false}
                                        axisLine={false}
                                        width={32}
                                        allowDecimals={false}
                                    />
                                    <Tooltip
                                        cursor={{ fill: 'var(--muted)' }}
                                        content={({ active, payload }) =>
                                            active && payload?.length ? (
                                                <div className="bg-popover text-popover-foreground rounded-lg border px-3 py-2 text-xs shadow-md">
                                                    {payload[0].payload.star}★ — {payload[0].payload.count} testimoni
                                                </div>
                                            ) : null
                                        }
                                    />
                                    <Bar dataKey="count" fill="var(--primary)" radius={[4, 4, 0, 0]} maxBarSize={40} />
                                </BarChart>
                            </ResponsiveContainer>

                            {recentTestimonials.length > 0 ? (
                                <div className="mt-2 space-y-3 border-t pt-4">
                                    {recentTestimonials.map((t) => (
                                        <div key={t.id} className="flex items-start gap-3">
                                            <div className="bg-muted flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full text-xs font-semibold">
                                                {t.avatar_path ? (
                                                    <img
                                                        src={storageUrl(t.avatar_path)!}
                                                        alt={t.name}
                                                        className="h-full w-full object-cover"
                                                    />
                                                ) : (
                                                    t.name.charAt(0)
                                                )}
                                            </div>
                                            <div className="min-w-0 flex-1">
                                                <div className="flex items-center justify-between gap-2">
                                                    <span className="truncate text-sm font-medium">{t.name}</span>
                                                    {t.rating ? <RatingStars rating={t.rating} /> : null}
                                                </div>
                                                <p className="text-muted-foreground line-clamp-1 text-xs">{t.quote}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : null}
                        </CardContent>
                    </Card>
                </div>

                {/* Content overview */}
                <Card>
                    <CardHeader>
                        <CardTitle>Ringkasan Konten</CardTitle>
                        <CardDescription>Jumlah item per bagian yang tampil di landing page.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
                            {[
                                { label: 'Keunggulan', value: contentCounts.features, href: '/admin/features', icon: Puzzle },
                                { label: 'Fokus Kami', value: contentCounts.focusAreas, href: '/admin/focus-areas', icon: Target },
                                { label: 'Layanan', value: contentCounts.services, href: '/admin/services', icon: Workflow },
                                { label: 'Proyek', value: contentCounts.projects, href: '/admin/projects', icon: FileText },
                                { label: 'Mitra', value: contentCounts.partners, href: '/admin/partners', icon: Handshake },
                            ].map((item) => (
                                <Link
                                    key={item.label}
                                    href={item.href}
                                    className="hover:bg-accent/50 flex flex-col items-center gap-1.5 rounded-lg border p-4 text-center transition-colors"
                                >
                                    <item.icon className="text-muted-foreground h-4 w-4" />
                                    <span className="text-lg font-semibold">{item.value}</span>
                                    <span className="text-muted-foreground text-xs">{item.label}</span>
                                </Link>
                            ))}
                        </div>
                        <Link
                            href="/admin"
                            className="text-muted-foreground mt-4 inline-flex items-center gap-1.5 text-xs hover:underline"
                        >
                            <LayoutDashboard className="h-3.5 w-3.5" />
                            Buka Kelola Konten
                        </Link>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

Dashboard.layout = { breadcrumbs };
