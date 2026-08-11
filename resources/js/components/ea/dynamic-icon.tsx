import { ICON_MAP, FALLBACK_ICON_NAME } from '@/lib/icons';
import type { LucideProps } from 'lucide-react';

export function DynamicIcon({ name, ...props }: { name: string } & LucideProps) {
    const Icon = ICON_MAP[name] ?? ICON_MAP[FALLBACK_ICON_NAME];
    return <Icon {...props} />;
}
