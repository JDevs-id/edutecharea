import { Link } from '@inertiajs/react';
import { Pencil } from 'lucide-react';

import { AdminPageHeader } from '@/components/admin/admin-page-header';
import { ConfirmDeleteButton } from '@/components/admin/confirm-delete-button';
import { DynamicIcon } from '@/components/ea/dynamic-icon';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

export interface SimpleContentItem {
    id: number;
    icon: string;
    title: string;
    description: string | null;
    sort_order: number;
}

export function SimpleContentIndex({
    title,
    description,
    items,
    baseRoute,
    emptyLabel,
}: {
    title: string;
    description: string;
    items: SimpleContentItem[];
    baseRoute: string;
    emptyLabel: string;
}) {
    return (
        <div className="p-4 md:p-6 space-y-6">
            <AdminPageHeader title={title} description={description} createHref={`${baseRoute}/create`} />

            <div className="overflow-hidden rounded-xl border">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-12">Urutan</TableHead>
                            <TableHead className="w-12">Ikon</TableHead>
                            <TableHead>Judul</TableHead>
                            <TableHead className="hidden md:table-cell">Deskripsi</TableHead>
                            <TableHead className="w-24 text-right">Aksi</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {items.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={5} className="text-muted-foreground py-10 text-center">
                                    {emptyLabel}
                                </TableCell>
                            </TableRow>
                        ) : (
                            items.map((item) => (
                                <TableRow key={item.id}>
                                    <TableCell className="text-muted-foreground">{item.sort_order}</TableCell>
                                    <TableCell>
                                        <div className="bg-muted/50 flex h-8 w-8 items-center justify-center rounded-md">
                                            <DynamicIcon name={item.icon} className="h-4 w-4" />
                                        </div>
                                    </TableCell>
                                    <TableCell className="font-medium">{item.title}</TableCell>
                                    <TableCell className="text-muted-foreground hidden max-w-md truncate md:table-cell">
                                        {item.description}
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center justify-end gap-1">
                                            <Button asChild variant="ghost" size="icon">
                                                <Link href={`${baseRoute}/${item.id}/edit`} aria-label={`Ubah ${item.title}`}>
                                                    <Pencil className="h-4 w-4" />
                                                </Link>
                                            </Button>
                                            <ConfirmDeleteButton action={`${baseRoute}/${item.id}`} itemLabel={item.title} />
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}
