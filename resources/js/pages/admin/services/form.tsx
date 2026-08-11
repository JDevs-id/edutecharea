import { Head } from '@inertiajs/react';

import { SimpleContentForm } from '@/components/admin/simple-content-form';
import type { SimpleContentItem } from '@/components/admin/simple-content-index';
import type { BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Admin', href: '/admin' },
    { title: 'Layanan', href: '/admin/services' },
    { title: 'Form', href: '#' },
];

export default function ServicesForm({ service }: { service: SimpleContentItem | null }) {
    return (
        <>
            <Head title={service ? 'Ubah Layanan' : 'Tambah Layanan'} />
            <SimpleContentForm
                heading={service ? 'Ubah Layanan' : 'Tambah Layanan'}
                item={service}
                baseRoute="/admin/services"
                defaultIcon="Sparkles"
                descriptionRequired={false}
            />
        </>
    );
}

ServicesForm.layout = { breadcrumbs };
