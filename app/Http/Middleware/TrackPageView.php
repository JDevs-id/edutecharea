<?php

namespace App\Http\Middleware;

use App\Models\PageView;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/**
 * Attach this to specific public routes (home, blog index, blog show) —
 * never globally, so admin/auth traffic is never counted. Recording
 * happens after the response is built so it never blocks the page.
 */
class TrackPageView
{
    /**
     * User-agent substrings that mark automated/crawler traffic. Not
     * exhaustive — good enough to keep obvious bot noise out of the
     * dashboard numbers, not a full bot-detection system.
     */
    private const BOT_SIGNATURES = [
        'bot', 'crawl', 'spider', 'slurp', 'facebookexternalhit',
        'preview', 'headless', 'curl', 'wget', 'python-requests',
        'go-http-client', 'axios', 'postmanruntime', 'ahrefs', 'semrush',
    ];

    public function handle(Request $request, Closure $next): Response
    {
        $response = $next($request);

        if ($this->shouldRecord($request, $response)) {
            $this->record($request);
        }

        return $response;
    }

    private function shouldRecord(Request $request, Response $response): bool
    {
        if (! $request->isMethod('GET')) {
            return false;
        }

        if ($response->getStatusCode() >= 400) {
            return false;
        }

        return ! $this->looksLikeBot($request->userAgent() ?? '');
    }

    private function looksLikeBot(string $userAgent): bool
    {
        $userAgent = strtolower($userAgent);

        if ($userAgent === '') {
            return true;
        }

        foreach (self::BOT_SIGNATURES as $needle) {
            if (str_contains($userAgent, $needle)) {
                return true;
            }
        }

        return false;
    }

    private function record(Request $request): void
    {
        $route = $request->route();
        $routeName = $route?->getName();

        $type = match (true) {
            $routeName === 'home' => 'home',
            $routeName === 'blog.index' => 'blog_index',
            $routeName === 'blog.show' => 'blog_post',
            default => 'other',
        };

        $blogPostId = null;
        if ($type === 'blog_post') {
            $post = $route->parameter('post');
            $blogPostId = is_object($post) ? $post->getKey() : null;
        }

        PageView::create([
            'path' => '/'.ltrim($request->path(), '/'),
            'type' => $type,
            'blog_post_id' => $blogPostId,
            'visitor_hash' => hash('sha256', $request->ip().'|'.$request->userAgent()),
        ]);
    }
}
