import { Head } from '@inertiajs/react';

import { SimpleContentForm } from '@/components/admin/simple-content-form';
import type { SimpleContentItem } from '@/components/admin/simple-content-index';
import type { BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Admin', href: '/admin' },
    { title: 'Fokus Kami', href: '/admin/focus-areas' },
    { title: 'Form', href: '#' },
];

export default function FocusAreasForm({ focusArea }: { focusArea: SimpleContentItem | null }) {
    return (
        <>
            <Head title={focusArea ? 'Ubah Fokus' : 'Tambah Fokus'} />
            <SimpleContentForm
                heading={focusArea ? 'Ubah Fokus' : 'Tambah Fokus'}
                item={focusArea}
                baseRoute="/admin/focus-areas"
                defaultIcon="Target"
            />
        </>
    );
}

FocusAreasForm.layout = { breadcrumbs };
