import { Head } from '@inertiajs/react';

import { SimpleContentForm } from '@/components/admin/simple-content-form';
import type { SimpleContentItem } from '@/components/admin/simple-content-index';
import type { BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Admin', href: '/admin' },
    { title: 'Keunggulan', href: '/admin/features' },
    { title: 'Form', href: '#' },
];

export default function FeaturesForm({ feature }: { feature: SimpleContentItem | null }) {
    return (
        <>
            <Head title={feature ? 'Ubah Keunggulan' : 'Tambah Keunggulan'} />
            <SimpleContentForm
                heading={feature ? 'Ubah Keunggulan' : 'Tambah Keunggulan'}
                item={feature}
                baseRoute="/admin/features"
                defaultIcon="ShieldCheck"
            />
        </>
    );
}

FeaturesForm.layout = { breadcrumbs };
