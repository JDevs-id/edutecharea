import { Head, Link } from '@inertiajs/react';
import { Pencil } from 'lucide-react';

import { AdminPageHeader } from '@/components/admin/admin-page-header';
import { ConfirmDeleteButton } from '@/components/admin/confirm-delete-button';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { storageUrl } from '@/lib/storage';
import type { BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Admin', href: '/admin' },
    { title: 'Mitra', href: '/admin/partners' },
];

interface PartnerItem {
    id: number;
    name: string;
    logo_path: string | null;
    website_url: string | null;
    sort_order: number;
}

export default function PartnersIndex({ partners }: { partners: PartnerItem[] }) {
    return (
        <>
            <Head title="Kelola Mitra" />
            <div className="p-4 md:p-6 space-y-6">
                <AdminPageHeader
                    title="Mitra"
                    description="Logo mitra/institusi yang tampil di halaman utama."
                    createHref="/admin/partners/create"
                />

                <div className="overflow-hidden rounded-xl border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-16">Logo</TableHead>
                                <TableHead>Nama</TableHead>
                                <TableHead className="hidden md:table-cell">Website</TableHead>
                                <TableHead className="w-24 text-right">Aksi</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {partners.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={4} className="text-muted-foreground py-10 text-center">
                                        Belum ada data mitra.
                                    </TableCell>
                                </TableRow>
                            ) : (
                                partners.map((p) => (
                                    <TableRow key={p.id}>
                                        <TableCell>
                                            <div className="bg-muted flex h-10 w-16 items-center justify-center overflow-hidden rounded-md">
                                                {p.logo_path ? (
                                                    <img
                                                        src={storageUrl(p.logo_path)!}
                                                        alt={p.name}
                                                        className="h-full w-full object-contain p-1"
                                                    />
                                                ) : (
                                                    <span className="text-muted-foreground text-[10px]">No logo</span>
                                                )}
                                            </div>
                                        </TableCell>
                                        <TableCell className="font-medium">{p.name}</TableCell>
                                        <TableCell className="text-muted-foreground hidden md:table-cell">
                                            {p.website_url ?? '—'}
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex items-center justify-end gap-1">
                                                <Button asChild variant="ghost" size="icon">
                                                    <Link href={`/admin/partners/${p.id}/edit`} aria-label={`Ubah ${p.name}`}>
                                                        <Pencil className="h-4 w-4" />
                                                    </Link>
                                                </Button>
                                                <ConfirmDeleteButton action={`/admin/partners/${p.id}`} itemLabel={p.name} />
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

PartnersIndex.layout = { breadcrumbs };
