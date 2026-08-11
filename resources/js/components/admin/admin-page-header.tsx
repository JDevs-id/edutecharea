import { Link } from '@inertiajs/react';
import type { ReactNode } from 'react';
import { Plus } from 'lucide-react';

import { Button } from '@/components/ui/button';

export function AdminPageHeader({
    title,
    description,
    createHref,
    createLabel = 'Tambah Baru',
    children,
}: {
    title: string;
    description?: string;
    createHref?: string;
    createLabel?: string;
    children?: ReactNode;
}) {
    return (
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
                <h1 className="text-xl font-semibold tracking-tight">{title}</h1>
                {description ? <p className="text-muted-foreground mt-1 text-sm">{description}</p> : null}
            </div>
            <div className="flex items-center gap-2">
                {children}
                {createHref ? (
                    <Button asChild>
                        <Link href={createHref}>
                            <Plus className="h-4 w-4" />
                            {createLabel}
                        </Link>
                    </Button>
                ) : null}
            </div>
        </div>
    );
}
