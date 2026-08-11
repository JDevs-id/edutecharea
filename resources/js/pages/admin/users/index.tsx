import { Head, Link } from '@inertiajs/react';
import { Pencil, ShieldCheck, ShieldOff } from 'lucide-react';

import { AdminPageHeader } from '@/components/admin/admin-page-header';
import { ConfirmDeleteButton } from '@/components/admin/confirm-delete-button';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import type { BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Admin', href: '/admin' },
    { title: 'Pengguna', href: '/admin/users' },
];

interface UserItem {
    id: number;
    name: string;
    email: string;
    email_verified_at: string | null;
    created_at: string;
}

export default function UsersIndex({ users, currentUserId }: { users: UserItem[]; currentUserId: number }) {
    return (
        <>
            <Head title="Kelola Pengguna" />
            <div className="p-4 md:p-6 space-y-6">
                <AdminPageHeader
                    title="Pengguna"
                    description="Akun yang dapat login ke panel ini. Aplikasi bersifat internal — pendaftaran mandiri dinonaktifkan, akun hanya dibuat dari sini."
                    createHref="/admin/users/create"
                    createLabel="Tambah Pengguna"
                />

                <div className="overflow-hidden rounded-xl border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Nama</TableHead>
                                <TableHead>Email</TableHead>
                                <TableHead className="w-32">Status</TableHead>
                                <TableHead className="hidden w-40 sm:table-cell">Bergabung</TableHead>
                                <TableHead className="w-24 text-right">Aksi</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {users.map((u) => (
                                <TableRow key={u.id}>
                                    <TableCell className="font-medium">
                                        {u.name}
                                        {u.id === currentUserId ? (
                                            <span className="text-muted-foreground ml-2 text-xs font-normal">(Anda)</span>
                                        ) : null}
                                    </TableCell>
                                    <TableCell className="text-muted-foreground">{u.email}</TableCell>
                                    <TableCell>
                                        {u.email_verified_at ? (
                                            <Badge variant="secondary" className="gap-1">
                                                <ShieldCheck className="h-3 w-3" />
                                                Terverifikasi
                                            </Badge>
                                        ) : (
                                            <Badge variant="outline" className="text-muted-foreground gap-1">
                                                <ShieldOff className="h-3 w-3" />
                                                Belum
                                            </Badge>
                                        )}
                                    </TableCell>
                                    <TableCell className="text-muted-foreground hidden sm:table-cell">
                                        {new Date(u.created_at).toLocaleDateString('id-ID', {
                                            day: 'numeric',
                                            month: 'short',
                                            year: 'numeric',
                                        })}
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center justify-end gap-1">
                                            <Button asChild variant="ghost" size="icon">
                                                <Link href={`/admin/users/${u.id}/edit`} aria-label={`Ubah ${u.name}`}>
                                                    <Pencil className="h-4 w-4" />
                                                </Link>
                                            </Button>
                                            {u.id !== currentUserId ? (
                                                <ConfirmDeleteButton action={`/admin/users/${u.id}`} itemLabel={u.name} />
                                            ) : null}
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </div>
        </>
    );
}

UsersIndex.layout = { breadcrumbs };
