import { useEffect, useRef, useState } from 'react';
import { ImageOff, Upload, X } from 'lucide-react';

import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';

export function ImageField({
    label,
    existingUrl,
    file,
    onFileChange,
    remove,
    onRemoveChange,
    error,
    hint,
    aspect = 'aspect-video',
}: {
    label: string;
    existingUrl: string | null;
    file: File | null;
    onFileChange: (file: File | null) => void;
    remove: boolean;
    onRemoveChange: (remove: boolean) => void;
    error?: string;
    hint?: string;
    aspect?: string;
}) {
    const inputRef = useRef<HTMLInputElement>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);

    useEffect(() => {
        if (!file) {
            setPreviewUrl(null);
            return;
        }
        const url = URL.createObjectURL(file);
        setPreviewUrl(url);
        return () => URL.revokeObjectURL(url);
    }, [file]);

    const showExisting = !file && !remove && existingUrl;
    const showPreview = !!previewUrl;

    return (
        <div className="grid gap-2">
            <Label>{label}</Label>

            <div className="flex items-start gap-4">
                <div
                    className={`border-input bg-muted/30 relative flex w-32 shrink-0 items-center justify-center overflow-hidden rounded-lg border ${aspect}`}
                >
                    {showPreview ? (
                        <img src={previewUrl!} alt="Pratinjau" className="h-full w-full object-cover" />
                    ) : showExisting ? (
                        <img src={existingUrl!} alt={label} className="h-full w-full object-cover" />
                    ) : (
                        <ImageOff className="text-muted-foreground h-6 w-6" />
                    )}
                </div>

                <div className="flex-1 space-y-2">
                    <input
                        ref={inputRef}
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                            const f = e.target.files?.[0] ?? null;
                            onFileChange(f);
                            if (f) onRemoveChange(false);
                        }}
                    />
                    <div className="flex flex-wrap items-center gap-2">
                        <Button type="button" variant="outline" size="sm" onClick={() => inputRef.current?.click()}>
                            <Upload className="h-3.5 w-3.5" />
                            {existingUrl || file ? 'Ganti Gambar' : 'Unggah Gambar'}
                        </Button>
                        {file ? (
                            <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                onClick={() => {
                                    onFileChange(null);
                                    if (inputRef.current) inputRef.current.value = '';
                                }}
                            >
                                <X className="h-3.5 w-3.5" />
                                Batalkan
                            </Button>
                        ) : null}
                    </div>

                    {existingUrl && !file ? (
                        <label className="flex items-center gap-2 text-sm">
                            <Checkbox checked={remove} onCheckedChange={(checked) => onRemoveChange(checked === true)} />
                            <span className="text-muted-foreground">Hapus gambar saat ini</span>
                        </label>
                    ) : null}

                    {hint ? <p className="text-muted-foreground text-xs">{hint}</p> : null}
                </div>
            </div>

            <InputError message={error} />
        </div>
    );
}
