import { Head, Link } from '@inertiajs/react';
import { ExternalLink, Pencil } from 'lucide-react';

import { AdminPageHeader } from '@/components/admin/admin-page-header';
import { ConfirmDeleteButton } from '@/components/admin/confirm-delete-button';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import type { BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Admin', href: '/admin' },
    { title: 'Blog', href: '/admin/blog' },
];

interface PostItem {
    id: number;
    title: string;
    slug: string;
    status: 'draft' | 'published';
    published_at: string | null;
    created_at: string;
}

export default function BlogIndex({ posts }: { posts: PostItem[] }) {
    return (
        <>
            <Head title="Kelola Blog" />
            <div className="p-4 md:p-6 space-y-6">
                <AdminPageHeader
                    title="Blog"
                    description="Artikel yang tampil di /blog. Slug dibuat otomatis dari judul."
                    createHref="/admin/blog/create"
                    createLabel="Tulis Artikel"
                />

                <div className="overflow-hidden rounded-xl border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Judul</TableHead>
                                <TableHead className="hidden md:table-cell">Slug</TableHead>
                                <TableHead className="w-28">Status</TableHead>
                                <TableHead className="hidden w-40 sm:table-cell">Tanggal Terbit</TableHead>
                                <TableHead className="w-28 text-right">Aksi</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {posts.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={5} className="text-muted-foreground py-10 text-center">
                                        Belum ada artikel.
                                    </TableCell>
                                </TableRow>
                            ) : (
                                posts.map((post) => (
                                    <TableRow key={post.id}>
                                        <TableCell className="font-medium">{post.title}</TableCell>
                                        <TableCell className="text-muted-foreground hidden font-mono text-xs md:table-cell">
                                            /{post.slug}
                                        </TableCell>
                                        <TableCell>
                                            <Badge variant={post.status === 'published' ? 'default' : 'secondary'}>
                                                {post.status === 'published' ? 'Terbit' : 'Draf'}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-muted-foreground hidden sm:table-cell">
                                            {post.published_at
                                                ? new Date(post.published_at).toLocaleDateString('id-ID', {
                                                      day: 'numeric',
                                                      month: 'short',
                                                      year: 'numeric',
                                                  })
                                                : '—'}
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex items-center justify-end gap-1">
                                                {post.status === 'published' ? (
                                                    <Button asChild variant="ghost" size="icon">
                                                        <a href={`/blog/${post.slug}`} target="_blank" rel="noreferrer" aria-label="Lihat artikel">
                                                            <ExternalLink className="h-4 w-4" />
                                                        </a>
                                                    </Button>
                                                ) : null}
                                                <Button asChild variant="ghost" size="icon">
                                                    <Link href={`/admin/blog/${post.id}/edit`} aria-label={`Ubah ${post.title}`}>
                                                        <Pencil className="h-4 w-4" />
                                                    </Link>
                                                </Button>
                                                <ConfirmDeleteButton action={`/admin/blog/${post.id}`} itemLabel={post.title} />
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </div>
            </div>
        </>
    );
}

BlogIndex.layout = { breadcrumbs };
