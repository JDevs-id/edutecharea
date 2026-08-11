import { Head, Link, useForm } from '@inertiajs/react';
import type { FormEventHandler } from 'react';
import { ArrowLeft } from 'lucide-react';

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
    { title: 'Testimoni', href: '/admin/testimonials' },
    { title: 'Form', href: '#' },
];

interface TestimonialItem {
    id: number;
    name: string;
    role: string | null;
    quote: string;
    avatar_path: string | null;
    rating: number | null;
    sort_order: number;
}

interface FormData {
    name: string;
    role: string;
    quote: string;
    rating: string;
    sort_order: number;
    avatar: File | null;
    remove_avatar: boolean;
    [key: string]: string | number | boolean | File | null;
}

export default function TestimonialsForm({ testimonial }: { testimonial: TestimonialItem | null }) {
    const isEditing = !!testimonial;

    const { data, setData, post, put, processing, errors, transform } = useForm<FormData>({
        name: testimonial?.name ?? '',
        role: testimonial?.role ?? '',
        quote: testimonial?.quote ?? '',
        rating: testimonial?.rating ? String(testimonial.rating) : 'none',
        sort_order: testimonial?.sort_order ?? 0,
        avatar: null,
        remove_avatar: false,
    });

    transform((currentData) => ({
        ...currentData,
        rating: currentData.rating === 'none' ? '' : currentData.rating,
    }));

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        const url = isEditing ? `/admin/testimonials/${testimonial.id}` : '/admin/testimonials';
        const action = isEditing ? put : post;
        action(url);
    };

    return (
        <>
            <Head title={testimonial ? 'Ubah Testimoni' : 'Tambah Testimoni'} />
            <div className="max-w-2xl p-4 md:p-6 space-y-6">
                <div className="flex items-center gap-3">
                    <Button asChild variant="ghost" size="icon">
                        <Link href="/admin/testimonials">
                            <ArrowLeft className="h-4 w-4" />
                        </Link>
                    </Button>
                    <h1 className="text-xl font-semibold tracking-tight">
                        {testimonial ? 'Ubah Testimoni' : 'Tambah Testimoni'}
                    </h1>
                </div>

                <form onSubmit={submit} className="space-y-5 rounded-xl border p-6">
                    <ImageField
                        label="Foto"
                        existingUrl={storageUrl(testimonial?.avatar_path)}
                        file={data.avatar}
                        onFileChange={(f) => setData('avatar', f)}
                        remove={data.remove_avatar}
                        onRemoveChange={(r) => setData('remove_avatar', r)}
                        aspect="aspect-square"
                        hint="Opsional. Disarankan foto persegi."
                        error={errors.avatar}
                    />

                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="grid gap-2">
                            <Label htmlFor="name">Nama</Label>
                            <Input id="name" value={data.name} onChange={(e) => setData('name', e.target.value)} autoFocus required />
                            <InputError message={errors.name} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="role">Jabatan / Institusi</Label>
                            <Input
                                id="role"
                                value={data.role}
                                onChange={(e) => setData('role', e.target.value)}
                                placeholder="Kepala IT, Universitas ABC"
                            />
                            <InputError message={errors.role} />
                        </div>
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="quote">Kutipan</Label>
                        <Textarea id="quote" rows={4} value={data.quote} onChange={(e) => setData('quote', e.target.value)} required />
                        <InputError message={errors.quote} />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="grid gap-2">
                            <Label htmlFor="rating">Rating</Label>
                            <Select value={data.rating} onValueChange={(v) => setData('rating', v)}>
                                <SelectTrigger id="rating" className="w-full">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="none">Tanpa rating</SelectItem>
                                    {[5, 4, 3, 2, 1].map((n) => (
                                        <SelectItem key={n} value={String(n)}>
                                            {n} Bintang
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <InputError message={errors.rating} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="sort_order">Urutan Tampil</Label>
                            <Input
                                id="sort_order"
                                type="number"
                                min={0}
                                value={data.sort_order}
                                onChange={(e) => setData('sort_order', Number(e.target.value))}
                            />
                            <InputError message={errors.sort_order} />
                        </div>
                    </div>

                    <div className="flex items-center gap-3 pt-2">
                        <Button type="submit" disabled={processing}>
                            {processing ? 'Menyimpan…' : isEditing ? 'Simpan Perubahan' : 'Tambah'}
                        </Button>
                        <Button asChild type="button" variant="outline">
                            <Link href="/admin/testimonials">Batal</Link>
                        </Button>
                    </div>
                </form>
            </div>
        </>
    );
}

TestimonialsForm.layout = { breadcrumbs };
