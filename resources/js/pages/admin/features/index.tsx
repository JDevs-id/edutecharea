import { Head } from '@inertiajs/react';

import { SimpleContentIndex, type SimpleContentItem } from '@/components/admin/simple-content-index';
import type { BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Admin', href: '/admin' },
    { title: 'Keunggulan', href: '/admin/features' },
];

export default function FeaturesIndex({ features }: { features: SimpleContentItem[] }) {
    return (
        <>
            <Head title="Kelola Keunggulan" />
            <SimpleContentIndex
                title="Keunggulan (Why Us)"
                description="Empat kartu keunggulan yang tampil di bagian &ldquo;Mengapa Memilih EdutechArea&rdquo; pada landing page."
                items={features}
                baseRoute="/admin/features"
                emptyLabel="Belum ada data keunggulan."
            />
        </>
    );
}

FeaturesIndex.layout = { breadcrumbs };
