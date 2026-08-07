import type {
    AnchorHTMLAttributes,
    ElementType,
    ReactNode,
} from 'react';
import { useEffect, useRef, useState } from 'react';

/* ------------------------------------------------------------------ */
/*  useInView — small IntersectionObserver hook                       */
/* ------------------------------------------------------------------ */

export function useInView<T extends HTMLElement>(
    options?: IntersectionObserverInit & { once?: boolean },
) {
    const ref = useRef<T | null>(null);
    const [inView, setInView] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const once = options?.once ?? true;

        if (typeof IntersectionObserver === 'undefined') {
            setInView(true);
            return;
        }

        const obs = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setInView(true);
                    if (once) obs.disconnect();
                } else if (!once) {
                    setInView(false);
                }
            },
            { threshold: 0.2, rootMargin: '0px 0px -60px 0px', ...options },
        );

        obs.observe(el);
        return () => obs.disconnect();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return [ref, inView] as const;
}

/* ------------------------------------------------------------------ */
/*  ScrollReveal — fade + rise into view                              */
/* ------------------------------------------------------------------ */

export function ScrollReveal({
    children,
    className = '',
    delay = 0,
}: {
    children: ReactNode;
    className?: string;
    delay?: number;
}) {
    const [ref, inView] = useInView<HTMLDivElement>();
    return (
        <div
            ref={ref}
            className={`transition-all duration-700 ease-out ${
                inView ? 'translate-y-0 opacity-100' : 'translate-y-7 opacity-0'
            } ${className}`}
            style={{ transitionDelay: `${delay}ms` }}
        >
            {children}
        </div>
    );
}

/* ------------------------------------------------------------------ */
/*  BlurText — words blur + fade in, staggered                        */
/* ------------------------------------------------------------------ */

export function BlurText({
    text,
    className = '',
    delay = 0,
    as = 'span',
}: {
    text: string;
    className?: string;
    delay?: number;
    as?: ElementType;
}) {
    const [ref, inView] = useInView<HTMLSpanElement>();
    const words = text.split(' ');
    const Tag = as;

    return (
        <Tag ref={ref} className={className}>
            {words.map((w, i) => (
                <span
                    key={`${w}-${i}`}
                    // NOTE: `className` is repeated here on purpose. When it carries
                    // `bg-clip-text text-transparent` (gradient headings), the browser
                    // clips the background to *this* box's own text — it does not
                    // reach through into a nested `inline-block` child. Only applying
                    // the gradient classes to the wrapping <Tag> above left every word
                    // with `color: transparent` and nothing behind it, so the text was
                    // literally invisible. Re-applying className per word — with
                    // `display` pinned via inline style so a `block` in className can't
                    // knock words onto their own line — fixes that while keeping the
                    // stagger animation intact.
                    className={`${className} inline-block transition-all duration-700 ease-out will-change-[filter,transform,opacity]`}
                    style={{
                        display: 'inline-block',
                        filter: inView ? 'blur(0px)' : 'blur(10px)',
                        opacity: inView ? 1 : 0,
                        transform: inView ? 'translateY(0)' : 'translateY(12px)',
                        transitionDelay: `${delay + i * 45}ms`,
                    }}
                >
                    {w}
                    {i < words.length - 1 ? '\u00A0' : ''}
                </span>
            ))}
        </Tag>
    );
}

/* ------------------------------------------------------------------ */
/*  CountUp — animated number, triggered on view                      */
/* ------------------------------------------------------------------ */

export function CountUp({
    target,
    suffix = '',
    prefix = '',
    duration = 1200,
    decimals = 0,
    className = '',
}: {
    target: number;
    suffix?: string;
    prefix?: string;
    duration?: number;
    decimals?: number;
    className?: string;
}) {
    const [ref, inView] = useInView<HTMLSpanElement>();
    const [val, setVal] = useState(0);

    useEffect(() => {
        if (!inView) return;
        let start: number | null = null;
        let raf = 0;

        const step = (t: number) => {
            if (start === null) start = t;
            const progress = Math.min((t - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setVal(target * eased);
            if (progress < 1) raf = requestAnimationFrame(step);
        };

        raf = requestAnimationFrame(step);
        return () => cancelAnimationFrame(raf);
    }, [inView, target, duration]);

    return (
        <span ref={ref} className={className}>
            {prefix}
            {val.toFixed(decimals)}
            {suffix}
        </span>
    );
}

/* ------------------------------------------------------------------ */
/*  SpotlightCard — glass card with a cursor-tracking glow            */
/* ------------------------------------------------------------------ */

export function SpotlightCard({
    children,
    className = '',
}: {
    children: ReactNode;
    className?: string;
}) {
    const ref = useRef<HTMLDivElement | null>(null);

    const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const el = ref.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        el.style.setProperty('--sx', `${e.clientX - rect.left}px`);
        el.style.setProperty('--sy', `${e.clientY - rect.top}px`);
    };

    // Layout classes (flex/grid/alignment/gap) passed in via `className` are
    // meant to control how the card's *content* lays out (e.g. an icon next
    // to a line of text). But content renders inside a separate inner div —
    // without forwarding these classes there, a caller's `flex items-center
    // gap-3` on the outer card does nothing to the children, they stack as
    // plain blocks, and text can overflow past the card's edge into
    // whatever sits next to or behind it. Forward just the layout-affecting
    // classes (any responsive/dark: prefix included) to the inner wrapper.
    const layoutClassRe =
        /^(?:[\w-]+:)*(flex|inline-flex|grid|inline-grid|flex-row|flex-row-reverse|flex-col|flex-col-reverse|flex-wrap|flex-nowrap|flex-1|items-\S+|justify-\S+|content-\S+|gap-\S+|gap-x-\S+|gap-y-\S+)$/;
    const layoutClasses = className
        .split(/\s+/)
        .filter((c) => layoutClassRe.test(c))
        .join(' ');

    return (
        <div
            ref={ref}
            onMouseMove={onMove}
            className={`ea-spotlight relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white/70 shadow-[0_1px_2px_rgba(15,23,42,0.04)] backdrop-blur-xl transition-colors duration-300 hover:border-blue-300/70 dark:border-white/10 dark:bg-white/[0.035] dark:shadow-none dark:hover:border-white/20 ${className}`}
        >
            <span className="ea-spotlight-glow pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300" />
            <div className={`relative z-10 h-full w-full ${layoutClasses}`}>
                {children}
            </div>
        </div>
    );
}

/* ------------------------------------------------------------------ */
/*  ShinyButton — CTA with a light sweep on hover                     */
/* ------------------------------------------------------------------ */

export function ShinyButton({
    children,
    className = '',
    ...props
}: AnchorHTMLAttributes<HTMLAnchorElement>) {
    return (
        <a {...props} className={`ea-shiny group relative isolate inline-flex items-center justify-center overflow-hidden ${className}`}>
            <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
            <span className="ea-shiny-sweep pointer-events-none absolute inset-0 z-0" aria-hidden="true" />
        </a>
    );
}
