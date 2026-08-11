import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, CalendarDays, UserRound } from 'lucide-react';

import { BrandAmbientStyles, SiteAmbientBackground, SiteFooter, SiteHeader } from '@/components/ea/site-chrome';
import { renderMarkdown } from '@/lib/markdown';
import { storageUrl } from '@/lib/storage';

interface PostDetail {
    id: number;
    title: string;
    slug: string;
    excerpt: string | null;
    content: string;
    cover_image_path: string | null;
    author_name: string | null;
    published_at: string | null;
}

interface RelatedPost {
    id: number;
    title: string;
    slug: string;
    excerpt: string | null;
    cover_image_path: string | null;
    published_at: string | null;
}

function formatDate(value: string | null): string {
    if (!value) return '';
    return new Date(value).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
}

export default function BlogShow({ post, related }: { post: PostDetail; related: RelatedPost[] }) {
    return (
        <>
            <Head title={`${post.title} — Blog EdutechArea`}>
                {post.excerpt ? <meta name="description" content={post.excerpt} /> : null}
            </Head>
            <BrandAmbientStyles />

            <div className="relative min-h-screen bg-[#F6F9FF] text-slate-900 antialiased dark:bg-[#050B18] dark:text-white">
                <SiteAmbientBackground />
                <SiteHeader />

                <main className="mx-auto max-w-3xl px-6 pt-36 pb-24">
                    <Link
                        href="/blog"
                        className="mb-8 inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                    >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        Semua Artikel
                    </Link>

                    <article>
                        <header className="mb-8">
                            <h1 className="font-display text-3xl leading-tight font-bold tracking-tight sm:text-4xl">{post.title}</h1>
                            <div className="text-muted-foreground mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-500 dark:text-slate-400">
                                {post.author_name ? (
                                    <span className="flex items-center gap-1.5">
                                        <UserRound className="h-3.5 w-3.5" />
                                        {post.author_name}
                                    </span>
                                ) : null}
                                <span className="flex items-center gap-1.5">
                                    <CalendarDays className="h-3.5 w-3.5" />
                                    {formatDate(post.published_at)}
                                </span>
                            </div>
                        </header>

                        {post.cover_image_path ? (
                            <div className="mb-10 overflow-hidden rounded-2xl border border-slate-200/80 dark:border-white/10">
                                <img src={storageUrl(post.cover_image_path)!} alt={post.title} className="w-full object-cover" />
                            </div>
                        ) : null}

                        <div className="text-[15px] text-slate-700 dark:text-slate-300">{renderMarkdown(post.content)}</div>
                    </article>

                    {related.length > 0 ? (
                        <div className="mt-16 border-t border-slate-200 pt-10 dark:border-white/10">
                            <h2 className="font-display mb-5 text-lg font-semibold tracking-tight">Artikel Lainnya</h2>
                            <div className="grid gap-4 sm:grid-cols-3">
                                {related.map((r) => (
                                    <Link
                                        key={r.id}
                                        href={`/blog/${r.slug}`}
                                        className="group rounded-xl border border-slate-200/80 bg-white/60 p-4 backdrop-blur-md transition-colors hover:border-blue-300/70 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-white/20"
                                    >
                                        <h3 className="text-sm font-medium text-slate-900 group-hover:text-blue-600 dark:text-white dark:group-hover:text-sky-400">
                                            {r.title}
                                        </h3>
                                        <p className="text-muted-foreground mt-1 text-xs">{formatDate(r.published_at)}</p>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    ) : null}
                </main>

                <SiteFooter />
            </div>
        </>
    );
}
