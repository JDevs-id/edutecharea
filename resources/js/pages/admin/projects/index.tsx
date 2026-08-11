import { Head, Link } from '@inertiajs/react';
import { Pencil, Star } from 'lucide-react';

import { AdminPageHeader } from '@/components/admin/admin-page-header';
import { ConfirmDeleteButton } from '@/components/admin/confirm-delete-button';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { storageUrl } from '@/lib/storage';
import type { BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Admin', href: '/admin' },
    { title: 'Proyek', href: '/admin/projects' },
];

interface ProjectItem {
    id: number;
    title: string;
    category: string | null;
    image_path: string | null;
    is_featured: boolean;
    sort_order: number;
}

export default function ProjectsIndex({ projects }: { projects: ProjectItem[] }) {
    return (
        <>
            <Head title="Kelola Proyek" />
            <div className="p-4 md:p-6 space-y-6">
                <AdminPageHeader
                    title="Showcase Proyek"
                    description="Portofolio proyek yang tampil di halaman utama."
                    createHref="/admin/projects/create"
                />

                <div className="overflow-hidden rounded-xl border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-16">Gambar</TableHead>
                                <TableHead>Judul</TableHead>
                                <TableHead className="hidden md:table-cell">Kategori</TableHead>
                                <TableHead className="w-24">Unggulan</TableHead>
                                <TableHead className="w-24 text-right">Aksi</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {projects.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={5} className="text-muted-foreground py-10 text-center">
                                        Belum ada proyek.
                                    </TableCell>
                                </TableRow>
                            ) : (
                                projects.map((p) => (
                                    <TableRow key={p.id}>
                                        <TableCell>
                                            <div className="bg-muted h-10 w-14 overflow-hidden rounded-md">
                                                {p.image_path ? (
                                                    <img
                                                        src={storageUrl(p.image_path)!}
                                                        alt={p.title}
                                                        className="h-full w-full object-cover"
                                                    />
                                                ) : null}
                                            </div>
                                        </TableCell>
                                        <TableCell className="font-medium">{p.title}</TableCell>
                                        <TableCell className="text-muted-foreground hidden md:table-cell">
                                            {p.category ?? '—'}
                                        </TableCell>
                                        <TableCell>
                                            {p.is_featured ? (
                                                <Badge variant="secondary" className="gap-1">
                                                    <Star className="h-3 w-3 fill-current" /> Unggulan
                                                </Badge>
                                            ) : (
                                                <span className="text-muted-foreground">—</span>
                                            )}
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex items-center justify-end gap-1">
                                                <Button asChild variant="ghost" size="icon">
                                                    <Link href={`/admin/projects/${p.id}/edit`} aria-label={`Ubah ${p.title}`}>
                                                        <Pencil className="h-4 w-4" />
                                                    </Link>
                                                </Button>
                                                <ConfirmDeleteButton action={`/admin/projects/${p.id}`} itemLabel={p.title} />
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

ProjectsIndex.layout = { breadcrumbs };
