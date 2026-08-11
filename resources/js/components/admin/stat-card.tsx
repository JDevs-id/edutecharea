import type { LucideIcon } from 'lucide-react';
import { Minus, TrendingDown, TrendingUp } from 'lucide-react';

import { Card, CardContent } from '@/components/ui/card';

export function StatCard({
    title,
    value,
    suffix,
    icon: Icon,
    trend,
    trendLabel,
}: {
    title: string;
    value: string | number;
    suffix?: string;
    icon: LucideIcon;
    trend?: number | null;
    trendLabel?: string;
}) {
    const hasTrend = typeof trend === 'number';
    const isUp = hasTrend && trend > 0;
    const isDown = hasTrend && trend < 0;

    return (
        <Card className="py-5">
            <CardContent className="px-5">
                <div className="flex items-start justify-between">
                    <div>
                        <p className="text-muted-foreground text-xs font-medium">{title}</p>
                        <p className="mt-1.5 text-2xl font-semibold tracking-tight">
                            {value}
                            {suffix ? <span className="text-muted-foreground ml-0.5 text-base font-normal">{suffix}</span> : null}
                        </p>
                    </div>
                    <div className="bg-muted flex h-9 w-9 shrink-0 items-center justify-center rounded-lg">
                        <Icon className="h-4 w-4" />
                    </div>
                </div>

                {hasTrend ? (
                    <div className="mt-3 flex items-center gap-1 text-xs">
                        {isUp ? (
                            <TrendingUp className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                        ) : isDown ? (
                            <TrendingDown className="h-3.5 w-3.5 text-red-600 dark:text-red-400" />
                        ) : (
                            <Minus className="text-muted-foreground h-3.5 w-3.5" />
                        )}
                        <span
                            className={
                                isUp
                                    ? 'font-medium text-emerald-600 dark:text-emerald-400'
                                    : isDown
                                      ? 'font-medium text-red-600 dark:text-red-400'
                                      : 'text-muted-foreground font-medium'
                            }
                        >
                            {trend > 0 ? '+' : ''}
                            {trend}%
                        </span>
                        {trendLabel ? <span className="text-muted-foreground">{trendLabel}</span> : null}
                    </div>
                ) : null}
            </CardContent>
        </Card>
    );
}
