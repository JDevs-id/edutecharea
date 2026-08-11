import { Head, Link, useForm } from '@inertiajs/react';
import type { FormEventHandler } from 'react';
import { ArrowLeft } from 'lucide-react';

import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Admin', href: '/admin' },
    { title: 'Pengguna', href: '/admin/users' },
    { title: 'Form', href: '#' },
];

interface UserItem {
    id: number;
    name: string;
    email: string;
    email_verified_at: string | null;
}

interface FormData {
    name: string;
    email: string;
    password: string;
    password_confirmation: string;
    email_verified: boolean;
    [key: string]: string | boolean;
}

export default function UsersForm({ editedUser }: { editedUser: UserItem | null }) {
    const isEditing = !!editedUser;

    const { data, setData, post, put, processing, errors } = useForm<FormData>({
        name: editedUser?.name ?? '',
        email: editedUser?.email ?? '',
        password: '',
        password_confirmation: '',
        email_verified: editedUser ? !!editedUser.email_verified_at : true,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        if (isEditing) {
            put(`/admin/users/${editedUser.id}`);
        } else {
            post('/admin/users');
        }
    };

    return (
        <>
            <Head title={editedUser ? 'Ubah Pengguna' : 'Tambah Pengguna'} />
            <div className="max-w-2xl p-4 md:p-6 space-y-6">
                <div className="flex items-center gap-3">
                    <Button asChild variant="ghost" size="icon">
                        <Link href="/admin/users">
                            <ArrowLeft className="h-4 w-4" />
                        </Link>
                    </Button>
                    <h1 className="text-xl font-semibold tracking-tight">
                        {editedUser ? 'Ubah Pengguna' : 'Tambah Pengguna'}
                    </h1>
                </div>

                <form onSubmit={submit} className="space-y-5 rounded-xl border p-6">
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="grid gap-2">
                            <Label htmlFor="name">Nama</Label>
                            <Input
                                id="name"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                autoFocus
                                required
                            />
                            <InputError message={errors.name} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="email">Email</Label>
                            <Input
                                id="email"
                                type="email"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                required
                            />
                            <InputError message={errors.email} />
                        </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="grid gap-2">
                            <Label htmlFor="password">{isEditing ? 'Password Baru' : 'Password'}</Label>
                            <PasswordInput
                                id="password"
                                value={data.password}
                                onChange={(e) => setData('password', e.target.value)}
                                required={!isEditing}
                                placeholder={isEditing ? 'Kosongkan jika tidak diubah' : undefined}
                                autoComplete="new-password"
                            />
                            <InputError message={errors.password} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="password_confirmation">Konfirmasi Password</Label>
                            <PasswordInput
                                id="password_confirmation"
                                value={data.password_confirmation}
                                onChange={(e) => setData('password_confirmation', e.target.value)}
                                required={!isEditing && !!data.password}
                                autoComplete="new-password"
                            />
                            <InputError message={errors.password_confirmation} />
                        </div>
                    </div>

                    {isEditing ? (
                        <label className="flex items-center gap-2 text-sm">
                            <Checkbox
                                checked={data.email_verified}
                                onCheckedChange={(checked) => setData('email_verified', checked === true)}
                            />
                            <span className="text-muted-foreground">Email terverifikasi (dapat login)</span>
                        </label>
                    ) : (
                        <p className="text-muted-foreground text-xs">
                            Akun akan otomatis diverifikasi dan dapat langsung login.
                        </p>
                    )}

                    <div className="flex items-center gap-3 pt-2">
                        <Button type="submit" disabled={processing}>
                            {processing ? 'Menyimpan…' : isEditing ? 'Simpan Perubahan' : 'Tambah Pengguna'}
                        </Button>
                        <Button asChild type="button" variant="outline">
                            <Link href="/admin/users">Batal</Link>
                        </Button>
                    </div>
                </form>
            </div>
        </>
    );
}

UsersForm.layout = { breadcrumbs };
