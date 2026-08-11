import { Head, Link } from '@inertiajs/react';
import { Pencil, Star } from 'lucide-react';

import { AdminPageHeader } from '@/components/admin/admin-page-header';
import { ConfirmDeleteButton } from '@/components/admin/confirm-delete-button';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { storageUrl } from '@/lib/storage';
import type { BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Admin', href: '/admin' },
    { title: 'Testimoni', href: '/admin/testimonials' },
];

interface TestimonialItem {
    id: number;
    name: string;
    role: string | null;
    quote: string;
    avatar_path: string | null;
    rating: number | null;
    sort_order: number;
}

export default function TestimonialsIndex({ testimonials }: { testimonials: TestimonialItem[] }) {
    return (
        <>
            <Head title="Kelola Testimoni" />
            <div className="p-4 md:p-6 space-y-6">
                <AdminPageHeader
                    title="Testimoni"
                    description="Testimoni klien yang tampil di halaman utama."
                    createHref="/admin/testimonials/create"
                />

                <div className="overflow-hidden rounded-xl border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-12"></TableHead>
                                <TableHead>Nama</TableHead>
                                <TableHead className="hidden md:table-cell">Kutipan</TableHead>
                                <TableHead className="w-20">Rating</TableHead>
                                <TableHead className="w-24 text-right">Aksi</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {testimonials.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={5} className="text-muted-foreground py-10 text-center">
                                        Belum ada testimoni.
                                    </TableCell>
                                </TableRow>
                            ) : (
                                testimonials.map((t) => (
                                    <TableRow key={t.id}>
                                        <TableCell>
                                            <div className="bg-muted h-8 w-8 overflow-hidden rounded-full">
                                                {t.avatar_path ? (
                                                    <img
                                                        src={storageUrl(t.avatar_path)!}
                                                        alt={t.name}
                                                        className="h-full w-full object-cover"
                                                    />
                                                ) : null}
                                            </div>
                                        </TableCell>
                                        <TableCell className="font-medium">
                                            {t.name}
                                            {t.role ? <div className="text-muted-foreground text-xs font-normal">{t.role}</div> : null}
                                        </TableCell>
                                        <TableCell className="text-muted-foreground hidden max-w-sm truncate md:table-cell">
                                            {t.quote}
                                        </TableCell>
                                        <TableCell>
                                            {t.rating ? (
                                                <span className="flex items-center gap-1">
                                                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                                                    {t.rating}
                                                </span>
                                            ) : (
                                                <span className="text-muted-foreground">—</span>
                                            )}
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex items-center justify-end gap-1">
                                                <Button asChild variant="ghost" size="icon">
                                                    <Link href={`/admin/testimonials/${t.id}/edit`} aria-label={`Ubah ${t.name}`}>
                                                        <Pencil className="h-4 w-4" />
                                                    </Link>
                                                </Button>
                                                <ConfirmDeleteButton action={`/admin/testimonials/${t.id}`} itemLabel={t.name} />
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

TestimonialsIndex.layout = { breadcrumbs };
