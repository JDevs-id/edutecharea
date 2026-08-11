import type { ReactNode } from 'react';

/**
 * A deliberately small, dependency-free markdown renderer for blog post
 * content. It supports the handful of things a company blog post
 * actually needs — paragraphs, ## headings, **bold**, *italic*, and
 * [links](url) — and renders directly to React elements (never
 * dangerouslySetInnerHTML), so there's no HTML-injection surface even
 * though the content comes from the admin panel.
 */

function renderInline(text: string, keyPrefix: string): ReactNode[] {
    const nodes: ReactNode[] = [];
    // bold, italic, or link — first match wins, processed left to right.
    const pattern = /\*\*(.+?)\*\*|\*(.+?)\*|\[(.+?)\]\((https?:\/\/[^\s)]+)\)/g;
    let lastIndex = 0;
    let match: RegExpExecArray | null;
    let i = 0;

    while ((match = pattern.exec(text)) !== null) {
        if (match.index > lastIndex) {
            nodes.push(text.slice(lastIndex, match.index));
        }

        if (match[1] !== undefined) {
            nodes.push(<strong key={`${keyPrefix}-${i++}`}>{match[1]}</strong>);
        } else if (match[2] !== undefined) {
            nodes.push(<em key={`${keyPrefix}-${i++}`}>{match[2]}</em>);
        } else if (match[3] !== undefined && match[4] !== undefined) {
            nodes.push(
                <a
                    key={`${keyPrefix}-${i++}`}
                    href={match[4]}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="underline underline-offset-2"
                >
                    {match[3]}
                </a>,
            );
        }

        lastIndex = pattern.lastIndex;
    }

    if (lastIndex < text.length) {
        nodes.push(text.slice(lastIndex));
    }

    return nodes;
}

export function renderMarkdown(source: string): ReactNode[] {
    const blocks = source.replace(/\r\n/g, '\n').split(/\n{2,}/);

    return blocks
        .map((block) => block.trim())
        .filter(Boolean)
        .map((block, blockIndex) => {
            const key = `b-${blockIndex}`;
            const headingMatch = block.match(/^(#{2,3})\s+(.*)$/);

            if (headingMatch) {
                const level = headingMatch[1].length;
                const content = renderInline(headingMatch[2], key);
                return level === 2 ? (
                    <h2 key={key} className="mt-8 mb-3 text-xl font-semibold tracking-tight first:mt-0">
                        {content}
                    </h2>
                ) : (
                    <h3 key={key} className="mt-6 mb-2 text-lg font-semibold tracking-tight first:mt-0">
                        {content}
                    </h3>
                );
            }

            const lines = block.split('\n');
            const paragraphNodes: ReactNode[] = [];
            lines.forEach((line, lineIndex) => {
                if (lineIndex > 0) paragraphNodes.push(<br key={`${key}-br-${lineIndex}`} />);
                paragraphNodes.push(...renderInline(line, `${key}-${lineIndex}`));
            });

            return (
                <p key={key} className="mb-5 leading-relaxed last:mb-0">
                    {paragraphNodes}
                </p>
            );
        });
}
