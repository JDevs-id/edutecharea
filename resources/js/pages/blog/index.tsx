import { Head, Link } from '@inertiajs/react';
import { ArrowRight, CalendarDays } from 'lucide-react';

import { BrandAmbientStyles, SiteAmbientBackground, SiteFooter, SiteHeader } from '@/components/ea/site-chrome';
import { storageUrl } from '@/lib/storage';

interface PostSummary {
    id: number;
    title: string;
    slug: string;
    excerpt: string | null;
    cover_image_path: string | null;
    author_name: string | null;
    published_at: string | null;
}

interface PaginatedPosts {
    data: PostSummary[];
    prev_page_url: string | null;
    next_page_url: string | null;
    current_page: number;
    last_page: number;
}

function formatDate(value: string | null): string {
    if (!value) return '';
    return new Date(value).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
}

export default function BlogIndex({ posts }: { posts: PaginatedPosts }) {
    return (
        <>
            <Head title="Blog — EdutechArea" />
            <BrandAmbientStyles />

            <div className="relative min-h-screen bg-[#F6F9FF] text-slate-900 antialiased dark:bg-[#050B18] dark:text-white">
                <SiteAmbientBackground />
                <SiteHeader />

                <main className="mx-auto max-w-5xl px-6 pt-36 pb-24">
                    <div className="mb-12 max-w-2xl">
                        <span className="font-display text-[11px] font-semibold tracking-[0.2em] text-blue-600 uppercase dark:text-sky-300/90">
                            Blog EdutechArea
                        </span>
                        <h1 className="font-display mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                            Wawasan Transformasi Digital Pendidikan
                        </h1>
                        <p className="mt-3 text-slate-600 dark:text-slate-300/90">
                            Artikel, studi kasus, dan pembaruan seputar sistem informasi akademik, LMS, hingga AI untuk pendidikan.
                        </p>
                    </div>

                    {posts.data.length === 0 ? (
                        <div className="rounded-2xl border border-slate-200 bg-white/60 p-12 text-center text-slate-500 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-400">
                            Belum ada artikel yang diterbitkan.
                        </div>
                    ) : (
                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {posts.data.map((post) => (
                                <Link
                                    key={post.id}
                                    href={`/blog/${post.slug}`}
                                    className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white/70 backdrop-blur-xl transition-colors hover:border-blue-300/70 dark:border-white/10 dark:bg-white/[0.035] dark:hover:border-white/20"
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
                                        <div className="text-muted-foreground flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                                            <CalendarDays className="h-3.5 w-3.5" />
                                            {formatDate(post.published_at)}
                                        </div>
                                        <h2 className="font-display mt-2 text-base font-semibold tracking-tight text-slate-900 dark:text-white">
                                            {post.title}
                                        </h2>
                                        {post.excerpt ? (
                                            <p className="mt-2 line-clamp-3 flex-1 text-sm text-slate-500 dark:text-slate-400">
                                                {post.excerpt}
                                            </p>
                                        ) : null}
                                        <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-blue-600 dark:text-sky-400">
                                            Baca selengkapnya
                                            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                                        </span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}

                    {posts.last_page > 1 ? (
                        <div className="mt-10 flex items-center justify-center gap-3">
                            {posts.prev_page_url ? (
                                <Link
                                    href={posts.prev_page_url}
                                    className="rounded-full border border-slate-200 bg-white/60 px-4 py-2 text-sm font-medium text-slate-700 backdrop-blur-md dark:border-white/15 dark:bg-white/[0.03] dark:text-white"
                                >
                                    Sebelumnya
                                </Link>
                            ) : null}
                            <span className="text-muted-foreground text-sm">
                                Halaman {posts.current_page} dari {posts.last_page}
                            </span>
                            {posts.next_page_url ? (
                                <Link
                                    href={posts.next_page_url}
                                    className="rounded-full border border-slate-200 bg-white/60 px-4 py-2 text-sm font-medium text-slate-700 backdrop-blur-md dark:border-white/15 dark:bg-white/[0.03] dark:text-white"
                                >
                                    Berikutnya
                                </Link>
                            ) : null}
                        </div>
                    ) : null}
                </main>

                <SiteFooter />
            </div>
        </>
    );
}
