import { Head } from '@inertiajs/react';

import { SimpleContentIndex, type SimpleContentItem } from '@/components/admin/simple-content-index';
import type { BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Admin', href: '/admin' },
    { title: 'Layanan', href: '/admin/services' },
];

export default function ServicesIndex({ services }: { services: SimpleContentItem[] }) {
    return (
        <>
            <Head title="Kelola Layanan" />
            <SimpleContentIndex
                title="Layanan Utama"
                description="Daftar layanan yang tampil pada bagian &ldquo;Layanan Utama&rdquo; di landing page."
                items={services}
                baseRoute="/admin/services"
                emptyLabel="Belum ada data layanan."
            />
        </>
    );
}

ServicesIndex.layout = { breadcrumbs };
