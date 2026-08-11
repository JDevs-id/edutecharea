import { Head } from '@inertiajs/react';

import { SimpleContentIndex, type SimpleContentItem } from '@/components/admin/simple-content-index';
import type { BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Admin', href: '/admin' },
    { title: 'Fokus Kami', href: '/admin/focus-areas' },
];

export default function FocusAreasIndex({ focusAreas }: { focusAreas: SimpleContentItem[] }) {
    return (
        <>
            <Head title="Kelola Fokus Kami" />
            <SimpleContentIndex
                title="Fokus Kami"
                description="Tiga poin fokus yang tampil pada bagian &ldquo;Kami Bukan Sekadar Vendor&rdquo;."
                items={focusAreas}
                baseRoute="/admin/focus-areas"
                emptyLabel="Belum ada data fokus."
            />
        </>
    );
}

FocusAreasIndex.layout = { breadcrumbs };
