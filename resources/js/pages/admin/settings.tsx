import { Head, useForm } from '@inertiajs/react';
import type { FormEventHandler } from 'react';

import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import type { BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Admin', href: '/admin' },
    { title: 'Pengaturan Situs', href: '/admin/settings' },
];

interface SiteSettings {
    site_name: string;
    tagline: string | null;
    contact_email: string | null;
    whatsapp_number: string | null;
    whatsapp_display: string | null;
    website_domain: string | null;
    philosophy_quote: string | null;
    philosophy_description: string | null;
}

interface FormData {
    site_name: string;
    tagline: string;
    contact_email: string;
    whatsapp_number: string;
    whatsapp_display: string;
    website_domain: string;
    philosophy_quote: string;
    philosophy_description: string;
    [key: string]: string;
}

export default function AdminSettings({ settings }: { settings: SiteSettings }) {
    const { data, setData, put, processing, errors, recentlySuccessful } = useForm<FormData>({
        site_name: settings.site_name ?? '',
        tagline: settings.tagline ?? '',
        contact_email: settings.contact_email ?? '',
        whatsapp_number: settings.whatsapp_number ?? '',
        whatsapp_display: settings.whatsapp_display ?? '',
        website_domain: settings.website_domain ?? '',
        philosophy_quote: settings.philosophy_quote ?? '',
        philosophy_description: settings.philosophy_description ?? '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        put('/admin/settings');
    };

    return (
        <>
            <Head title="Pengaturan Situs" />
            <div className="max-w-2xl p-4 md:p-6 space-y-6">
                <div>
                    <h1 className="text-xl font-semibold tracking-tight">Pengaturan Situs</h1>
                    <p className="text-muted-foreground mt-1 text-sm">
                        Informasi profil, kontak, domain, dan teks filosofi yang tampil di landing page.
                    </p>
                </div>

                <form onSubmit={submit} className="space-y-8">
                    <section className="space-y-5 rounded-xl border p-6">
                        <h2 className="font-medium">Profil &amp; Kontak</h2>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <div className="grid gap-2">
                                <Label htmlFor="site_name">Nama Situs</Label>
                                <Input
                                    id="site_name"
                                    value={data.site_name}
                                    onChange={(e) => setData('site_name', e.target.value)}
                                    required
                                />
                                <InputError message={errors.site_name} />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="tagline">Tagline</Label>
                                <Input id="tagline" value={data.tagline} onChange={(e) => setData('tagline', e.target.value)} />
                                <InputError message={errors.tagline} />
                            </div>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <div className="grid gap-2">
                                <Label htmlFor="contact_email">Email</Label>
                                <Input
                                    id="contact_email"
                                    type="email"
                                    value={data.contact_email}
                                    onChange={(e) => setData('contact_email', e.target.value)}
                                    placeholder="hello@edutecharea.com"
                                />
                                <InputError message={errors.contact_email} />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="website_domain">Domain Website</Label>
                                <Input
                                    id="website_domain"
                                    value={data.website_domain}
                                    onChange={(e) => setData('website_domain', e.target.value)}
                                    placeholder="edutecharea.com"
                                />
                                <InputError message={errors.website_domain} />
                            </div>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <div className="grid gap-2">
                                <Label htmlFor="whatsapp_number">Nomor WhatsApp (format wa.me)</Label>
                                <Input
                                    id="whatsapp_number"
                                    value={data.whatsapp_number}
                                    onChange={(e) => setData('whatsapp_number', e.target.value)}
                                    placeholder="6289997116000"
                                />
                                <p className="text-muted-foreground text-xs">Diawali kode negara, tanpa spasi atau tanda +.</p>
                                <InputError message={errors.whatsapp_number} />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="whatsapp_display">Nomor WhatsApp (tampilan)</Label>
                                <Input
                                    id="whatsapp_display"
                                    value={data.whatsapp_display}
                                    onChange={(e) => setData('whatsapp_display', e.target.value)}
                                    placeholder="08 999 711 600"
                                />
                                <InputError message={errors.whatsapp_display} />
                            </div>
                        </div>
                    </section>

                    <section className="space-y-5 rounded-xl border p-6">
                        <h2 className="font-medium">Filosofi Perusahaan</h2>

                        <div className="grid gap-2">
                            <Label htmlFor="philosophy_quote">Kutipan Utama</Label>
                            <Textarea
                                id="philosophy_quote"
                                rows={3}
                                value={data.philosophy_quote}
                                onChange={(e) => setData('philosophy_quote', e.target.value)}
                            />
                            <InputError message={errors.philosophy_quote} />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="philosophy_description">Deskripsi Pendukung</Label>
                            <Textarea
                                id="philosophy_description"
                                rows={3}
                                value={data.philosophy_description}
                                onChange={(e) => setData('philosophy_description', e.target.value)}
                            />
                            <InputError message={errors.philosophy_description} />
                        </div>
                    </section>

                    <div className="flex items-center gap-3">
                        <Button type="submit" disabled={processing}>
                            {processing ? 'Menyimpan…' : 'Simpan Pengaturan'}
                        </Button>
                        {recentlySuccessful ? <span className="text-muted-foreground text-sm">Tersimpan.</span> : null}
                    </div>
                </form>
            </div>
        </>
    );
}

AdminSettings.layout = { breadcrumbs };
