import { Head, Link, useForm } from '@inertiajs/react';
import type { FormEventHandler } from 'react';
import { ArrowLeft } from 'lucide-react';

import { ImageField } from '@/components/admin/image-field';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { storageUrl } from '@/lib/storage';
import type { BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Admin', href: '/admin' },
    { title: 'Proyek', href: '/admin/projects' },
    { title: 'Form', href: '#' },
];

interface ProjectItem {
    id: number;
    title: string;
    category: string | null;
    description: string | null;
    image_path: string | null;
    url: string | null;
    is_featured: boolean;
    sort_order: number;
}

interface FormData {
    title: string;
    category: string;
    description: string;
    url: string;
    is_featured: boolean;
    sort_order: number;
    image: File | null;
    remove_image: boolean;
    [key: string]: string | number | boolean | File | null;
}

export default function ProjectsForm({ project }: { project: ProjectItem | null }) {
    const isEditing = !!project;

    const { data, setData, post, put, processing, errors } = useForm<FormData>({
        title: project?.title ?? '',
        category: project?.category ?? '',
        description: project?.description ?? '',
        url: project?.url ?? '',
        is_featured: project?.is_featured ?? false,
        sort_order: project?.sort_order ?? 0,
        image: null,
        remove_image: false,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        const url = isEditing ? `/admin/projects/${project.id}` : '/admin/projects';
        const action = isEditing ? put : post;
        action(url);
    };

    return (
        <>
            <Head title={project ? 'Ubah Proyek' : 'Tambah Proyek'} />
            <div className="max-w-2xl p-4 md:p-6 space-y-6">
                <div className="flex items-center gap-3">
                    <Button asChild variant="ghost" size="icon">
                        <Link href="/admin/projects">
                            <ArrowLeft className="h-4 w-4" />
                        </Link>
                    </Button>
                    <h1 className="text-xl font-semibold tracking-tight">{project ? 'Ubah Proyek' : 'Tambah Proyek'}</h1>
                </div>

                <form onSubmit={submit} className="space-y-5 rounded-xl border p-6">
                    <ImageField
                        label="Gambar Proyek"
                        existingUrl={storageUrl(project?.image_path)}
                        file={data.image}
                        onFileChange={(f) => setData('image', f)}
                        remove={data.remove_image}
                        onRemoveChange={(r) => setData('remove_image', r)}
                        error={errors.image}
                    />

                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="grid gap-2">
                            <Label htmlFor="title">Judul Proyek</Label>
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
                            <Label htmlFor="category">Kategori</Label>
                            <Input
                                id="category"
                                value={data.category}
                                onChange={(e) => setData('category', e.target.value)}
                                placeholder="Smart Campus"
                            />
                            <InputError message={errors.category} />
                        </div>
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="description">Deskripsi</Label>
                        <Textarea
                            id="description"
                            rows={4}
                            value={data.description}
                            onChange={(e) => setData('description', e.target.value)}
                        />
                        <InputError message={errors.description} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="url">Tautan (opsional)</Label>
                        <Input
                            id="url"
                            type="url"
                            placeholder="https://"
                            value={data.url}
                            onChange={(e) => setData('url', e.target.value)}
                        />
                        <InputError message={errors.url} />
                    </div>

                    <div className="flex items-center gap-6">
                        <label className="flex items-center gap-2 text-sm">
                            <Checkbox
                                checked={data.is_featured}
                                onCheckedChange={(checked) => setData('is_featured', checked === true)}
                            />
                            Tandai sebagai unggulan
                        </label>

                        <div className="grid gap-2">
                            <Label htmlFor="sort_order" className="sr-only">
                                Urutan Tampil
                            </Label>
                            <Input
                                id="sort_order"
                                type="number"
                                min={0}
                                className="w-28"
                                value={data.sort_order}
                                onChange={(e) => setData('sort_order', Number(e.target.value))}
                            />
                        </div>
                    </div>
                    <InputError message={errors.is_featured} />
                    <InputError message={errors.sort_order} />

                    <div className="flex items-center gap-3 pt-2">
                        <Button type="submit" disabled={processing}>
                            {processing ? 'Menyimpan…' : isEditing ? 'Simpan Perubahan' : 'Tambah'}
                        </Button>
                        <Button asChild type="button" variant="outline">
                            <Link href="/admin/projects">Batal</Link>
                        </Button>
                    </div>
                </form>
            </div>
        </>
    );
}

ProjectsForm.layout = { breadcrumbs };
