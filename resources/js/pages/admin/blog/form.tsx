import { Head, Link, useForm } from '@inertiajs/react';
import { useState, type FormEventHandler } from 'react';
import { ArrowLeft, RotateCcw } from 'lucide-react';

import { ImageField } from '@/components/admin/image-field';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { storageUrl } from '@/lib/storage';
import type { BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Admin', href: '/admin' },
    { title: 'Blog', href: '/admin/blog' },
    { title: 'Form', href: '#' },
];

interface PostItem {
    id: number;
    title: string;
    slug: string;
    excerpt: string | null;
    content: string;
    cover_image_path: string | null;
    author_name: string | null;
    status: 'draft' | 'published';
    published_at: string | null;
}

interface FormData {
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    author_name: string;
    status: string;
    published_at: string;
    cover_image: File | null;
    remove_cover_image: boolean;
    [key: string]: string | number | boolean | File | null;
}

function slugify(value: string): string {
    return value
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
}

export default function BlogForm({ post }: { post: PostItem | null }) {
    const isEditing = !!post;
    const [slugTouched, setSlugTouched] = useState(isEditing);

    const { data, setData, post: postRequest, put, processing, errors } = useForm<FormData>({
        title: post?.title ?? '',
        slug: post?.slug ?? '',
        excerpt: post?.excerpt ?? '',
        content: post?.content ?? '',
        author_name: post?.author_name ?? '',
        status: post?.status ?? 'draft',
        published_at: post?.published_at ? post.published_at.slice(0, 10) : '',
        cover_image: null,
        remove_cover_image: false,
    });

    const handleTitleChange = (value: string) => {
        setData('title', value);
        if (!slugTouched) {
            setData('slug', slugify(value));
        }
    };

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        const url = isEditing ? `/admin/blog/${post.id}` : '/admin/blog';
        const action = isEditing ? put : postRequest;
        action(url);
    };

    return (
        <>
            <Head title={post ? 'Ubah Artikel' : 'Tulis Artikel'} />
            <div className="max-w-3xl p-4 md:p-6 space-y-6">
                <div className="flex items-center gap-3">
                    <Button asChild variant="ghost" size="icon">
                        <Link href="/admin/blog">
                            <ArrowLeft className="h-4 w-4" />
                        </Link>
                    </Button>
                    <h1 className="text-xl font-semibold tracking-tight">{post ? 'Ubah Artikel' : 'Tulis Artikel'}</h1>
                </div>

                <form onSubmit={submit} className="space-y-5 rounded-xl border p-6">
                    <ImageField
                        label="Gambar Sampul"
                        existingUrl={storageUrl(post?.cover_image_path)}
                        file={data.cover_image}
                        onFileChange={(f) => setData('cover_image', f)}
                        remove={data.remove_cover_image}
                        onRemoveChange={(r) => setData('remove_cover_image', r)}
                        error={errors.cover_image}
                    />

                    <div className="grid gap-2">
                        <Label htmlFor="title">Judul</Label>
                        <Input
                            id="title"
                            value={data.title}
                            onChange={(e) => handleTitleChange(e.target.value)}
                            autoFocus
                            required
                        />
                        <InputError message={errors.title} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="slug">Slug</Label>
                        <div className="flex items-center gap-2">
                            <span className="text-muted-foreground text-sm whitespace-nowrap">/blog/</span>
                            <Input
                                id="slug"
                                className="font-mono"
                                value={data.slug}
                                onChange={(e) => {
                                    setSlugTouched(true);
                                    setData('slug', slugify(e.target.value));
                                }}
                                placeholder="dibuat otomatis dari judul"
                            />
                            <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                title="Buat ulang dari judul"
                                onClick={() => {
                                    setSlugTouched(false);
                                    setData('slug', slugify(data.title));
                                }}
                            >
                                <RotateCcw className="h-4 w-4" />
                            </Button>
                        </div>
                        <InputError message={errors.slug} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="excerpt">Ringkasan</Label>
                        <Textarea
                            id="excerpt"
                            rows={2}
                            maxLength={500}
                            value={data.excerpt}
                            onChange={(e) => setData('excerpt', e.target.value)}
                            placeholder="Ditampilkan di daftar artikel dan pratinjau."
                        />
                        <InputError message={errors.excerpt} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="content">Isi Artikel</Label>
                        <Textarea
                            id="content"
                            rows={14}
                            value={data.content}
                            onChange={(e) => setData('content', e.target.value)}
                            required
                            className="font-mono text-sm"
                        />
                        <p className="text-muted-foreground text-xs">
                            Pisahkan paragraf dengan baris kosong. Mendukung **tebal**, *miring*, judul dengan ##, dan tautan [teks](url).
                        </p>
                        <InputError message={errors.content} />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-3">
                        <div className="grid gap-2">
                            <Label htmlFor="author_name">Penulis</Label>
                            <Input
                                id="author_name"
                                value={data.author_name}
                                onChange={(e) => setData('author_name', e.target.value)}
                                placeholder="Tim EdutechArea"
                            />
                            <InputError message={errors.author_name} />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="status">Status</Label>
                            <Select value={data.status} onValueChange={(v) => setData('status', v)}>
                                <SelectTrigger id="status" className="w-full">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="draft">Draf</SelectItem>
                                    <SelectItem value="published">Terbit</SelectItem>
                                </SelectContent>
                            </Select>
                            <InputError message={errors.status} />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="published_at">Tanggal Terbit</Label>
                            <Input
                                id="published_at"
                                type="date"
                                value={data.published_at}
                                onChange={(e) => setData('published_at', e.target.value)}
                            />
                            <p className="text-muted-foreground text-xs">Kosongkan untuk otomatis saat pertama diterbitkan.</p>
                            <InputError message={errors.published_at} />
                        </div>
                    </div>

                    <div className="flex items-center gap-3 pt-2">
                        <Button type="submit" disabled={processing}>
                            {processing ? 'Menyimpan…' : isEditing ? 'Simpan Perubahan' : 'Simpan Artikel'}
                        </Button>
                        <Button asChild type="button" variant="outline">
                            <Link href="/admin/blog">Batal</Link>
                        </Button>
                    </div>
                </form>
            </div>
        </>
    );
}

BlogForm.layout = { breadcrumbs };
