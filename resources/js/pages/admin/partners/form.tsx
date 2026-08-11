import { Head, Link, useForm } from '@inertiajs/react';
import type { FormEventHandler } from 'react';
import { ArrowLeft } from 'lucide-react';

import { ImageField } from '@/components/admin/image-field';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { storageUrl } from '@/lib/storage';
import type { BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Admin', href: '/admin' },
    { title: 'Mitra', href: '/admin/partners' },
    { title: 'Form', href: '#' },
];

interface PartnerItem {
    id: number;
    name: string;
    logo_path: string | null;
    website_url: string | null;
    sort_order: number;
}

interface FormData {
    name: string;
    website_url: string;
    sort_order: number;
    logo: File | null;
    remove_logo: boolean;
    [key: string]: string | number | boolean | File | null;
}

export default function PartnersForm({ partner }: { partner: PartnerItem | null }) {
    const isEditing = !!partner;

    const { data, setData, post, put, processing, errors } = useForm<FormData>({
        name: partner?.name ?? '',
        website_url: partner?.website_url ?? '',
        sort_order: partner?.sort_order ?? 0,
        logo: null,
        remove_logo: false,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        const url = isEditing ? `/admin/partners/${partner.id}` : '/admin/partners';
        const action = isEditing ? put : post;
        action(url);
    };

    return (
        <>
            <Head title={partner ? 'Ubah Mitra' : 'Tambah Mitra'} />
            <div className="max-w-2xl p-4 md:p-6 space-y-6">
                <div className="flex items-center gap-3">
                    <Button asChild variant="ghost" size="icon">
                        <Link href="/admin/partners">
                            <ArrowLeft className="h-4 w-4" />
                        </Link>
                    </Button>
                    <h1 className="text-xl font-semibold tracking-tight">{partner ? 'Ubah Mitra' : 'Tambah Mitra'}</h1>
                </div>

                <form onSubmit={submit} className="space-y-5 rounded-xl border p-6">
                    <ImageField
                        label="Logo"
                        existingUrl={storageUrl(partner?.logo_path)}
                        file={data.logo}
                        onFileChange={(f) => setData('logo', f)}
                        remove={data.remove_logo}
                        onRemoveChange={(r) => setData('remove_logo', r)}
                        aspect="aspect-square"
                        hint="Disarankan format PNG dengan latar transparan."
                        error={errors.logo}
                    />

                    <div className="grid gap-2">
                        <Label htmlFor="name">Nama Mitra</Label>
                        <Input id="name" value={data.name} onChange={(e) => setData('name', e.target.value)} autoFocus required />
                        <InputError message={errors.name} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="website_url">Website (opsional)</Label>
                        <Input
                            id="website_url"
                            type="url"
                            placeholder="https://"
                            value={data.website_url}
                            onChange={(e) => setData('website_url', e.target.value)}
                        />
                        <InputError message={errors.website_url} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="sort_order">Urutan Tampil</Label>
                        <Input
                            id="sort_order"
                            type="number"
                            min={0}
                            className="max-w-32"
                            value={data.sort_order}
                            onChange={(e) => setData('sort_order', Number(e.target.value))}
                        />
                        <InputError message={errors.sort_order} />
                    </div>

                    <div className="flex items-center gap-3 pt-2">
                        <Button type="submit" disabled={processing}>
                            {processing ? 'Menyimpan…' : isEditing ? 'Simpan Perubahan' : 'Tambah'}
                        </Button>
                        <Button asChild type="button" variant="outline">
                            <Link href="/admin/partners">Batal</Link>
                        </Button>
                    </div>
                </form>
            </div>
        </>
    );
}

PartnersForm.layout = { breadcrumbs };
