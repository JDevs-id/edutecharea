import { DynamicIcon } from '@/components/ea/dynamic-icon';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ICON_NAMES } from '@/lib/icons';
import InputError from '@/components/input-error';

export function IconPicker({
    value,
    onChange,
    error,
    label = 'Ikon',
}: {
    value: string;
    onChange: (value: string) => void;
    error?: string;
    label?: string;
}) {
    return (
        <div className="grid gap-2">
            <Label htmlFor="icon">{label}</Label>
            <div className="flex items-center gap-3">
                <div className="border-input bg-muted/40 flex h-9 w-9 shrink-0 items-center justify-center rounded-md border">
                    <DynamicIcon name={value} className="text-foreground h-4.5 w-4.5" />
                </div>
                <Select value={value} onValueChange={onChange}>
                    <SelectTrigger id="icon" className="w-full">
                        <SelectValue placeholder="Pilih ikon" />
                    </SelectTrigger>
                    <SelectContent className="max-h-72">
                        {ICON_NAMES.map((name) => (
                            <SelectItem key={name} value={name}>
                                <span className="flex items-center gap-2">
                                    <DynamicIcon name={name} className="h-4 w-4" />
                                    {name}
                                </span>
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
            <InputError message={error} />
        </div>
    );
}
