import { Link, useForm } from '@inertiajs/react';
import type { FormEventHandler } from 'react';
import { ArrowLeft } from 'lucide-react';

import { IconPicker } from '@/components/admin/icon-picker';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import type { SimpleContentItem } from '@/components/admin/simple-content-index';

interface FormData {
    icon: string;
    title: string;
    description: string;
    sort_order: number;
    [key: string]: string | number;
}

export function SimpleContentForm({
    heading,
    item,
    baseRoute,
    defaultIcon,
    descriptionRequired = true,
}: {
    heading: string;
    item: SimpleContentItem | null;
    baseRoute: string;
    defaultIcon: string;
    descriptionRequired?: boolean;
}) {
    const isEditing = !!item;

    const { data, setData, post, put, processing, errors } = useForm<FormData>({
        icon: item?.icon ?? defaultIcon,
        title: item?.title ?? '',
        description: item?.description ?? '',
        sort_order: item?.sort_order ?? 0,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        if (isEditing) {
            put(`${baseRoute}/${item.id}`);
        } else {
            post(baseRoute);
        }
    };

    return (
        <div className="max-w-2xl p-4 md:p-6 space-y-6">
            <div className="flex items-center gap-3">
                <Button asChild variant="ghost" size="icon">
                    <Link href={baseRoute}>
                        <ArrowLeft className="h-4 w-4" />
                    </Link>
                </Button>
                <h1 className="text-xl font-semibold tracking-tight">{heading}</h1>
            </div>

            <form onSubmit={submit} className="space-y-5 rounded-xl border p-6">
                <IconPicker value={data.icon} onChange={(v) => setData('icon', v)} error={errors.icon} />

                <div className="grid gap-2">
                    <Label htmlFor="title">Judul</Label>
                    <Input
                        id="title"
                        value={data.title}
                        onChange={(e) => setData('title', e.target.value)}
                        autoFocus
                        required
                    />
                    <InputError message={errors.title} />
                </div>

                <div className="grid gap-2">
                    <Label htmlFor="description">Deskripsi</Label>
                    <Textarea
                        id="description"
                        rows={4}
                        value={data.description}
                        onChange={(e) => setData('description', e.target.value)}
                        required={descriptionRequired}
                    />
                    <InputError message={errors.description} />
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
                    <p className="text-muted-foreground text-xs">Angka lebih kecil tampil lebih dulu.</p>
                    <InputError message={errors.sort_order} />
                </div>

                <div className="flex items-center gap-3 pt-2">
                    <Button type="submit" disabled={processing}>
                        {processing ? 'Menyimpan…' : isEditing ? 'Simpan Perubahan' : 'Tambah'}
                    </Button>
                    <Button asChild type="button" variant="outline">
                        <Link href={baseRoute}>Batal</Link>
                    </Button>
                </div>
            </form>
        </div>
    );
}
