import { Star } from 'lucide-react';

export function RatingStars({ rating, size = 'h-3.5 w-3.5' }: { rating: number; size?: string }) {
    return (
        <div className="flex gap-0.5">
            {Array.from({ length: 5 }).map((_, idx) => (
                <Star
                    key={idx}
                    className={`${size} ${idx < rating ? 'fill-amber-400 text-amber-400' : 'text-muted-foreground/25'}`}
                />
            ))}
        </div>
    );
}
