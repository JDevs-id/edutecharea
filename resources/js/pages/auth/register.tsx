import { Head } from '@inertiajs/react';
import { UserX } from 'lucide-react';

import TextLink from '@/components/text-link';
import { login } from '@/routes';

export default function Register() {
    return (
        <>
            <Head title="Registrasi Ditutup" />

            <div className="flex flex-col items-center gap-4 text-center">
                <div className="bg-muted flex h-12 w-12 items-center justify-center rounded-full">
                    <UserX className="text-muted-foreground h-5 w-5" />
                </div>
                <p className="text-muted-foreground text-sm">
                    Aplikasi ini bersifat internal. Akun baru hanya dapat dibuat oleh admin melalui panel pengelolaan
                    pengguna — silakan hubungi admin Anda jika membutuhkan akses.
                </p>
                <TextLink href={login()}>Kembali ke halaman login</TextLink>
            </div>
        </>
    );
}

Register.layout = {
    title: 'Registrasi Ditutup',
    description: 'Aplikasi ini bersifat internal',
};
