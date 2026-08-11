<?php

namespace App\Http\Controllers;

use App\Models\BlogPost;
use App\Models\Feature;
use App\Models\FocusArea;
use App\Models\PageView;
use App\Models\Partner;
use App\Models\Project;
use App\Models\Service;
use App\Models\Testimonial;
use Illuminate\Support\Carbon;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    private const TREND_WINDOW_DAYS = 30;

    public function index(): Response
    {
        return Inertia::render('dashboard', [
            'stats' => $this->stats(),
            'visitSeries' => $this->visitSeries(),
            'topPosts' => $this->topPosts(),
            'ratingBreakdown' => $this->ratingBreakdown(),
            'recentTestimonials' => Testimonial::query()
                ->latest()
                ->take(4)
                ->get(['id', 'name', 'role', 'quote', 'rating', 'avatar_path']),
            'contentCounts' => [
                'features' => Feature::count(),
                'focusAreas' => FocusArea::count(),
                'services' => Service::count(),
                'projects' => Project::count(),
                'partners' => Partner::count(),
            ],
        ]);
    }

    private function stats(): array
    {
        $windowStart = Carbon::now()->subDays(self::TREND_WINDOW_DAYS - 1)->startOfDay();
        $previousStart = Carbon::now()->subDays((self::TREND_WINDOW_DAYS * 2) - 1)->startOfDay();

        $currentVisits = PageView::since($windowStart)->count();
        $previousVisits = PageView::query()
            ->whereBetween('created_at', [$previousStart, $windowStart])
            ->count();

        $visitsTrend = $previousVisits > 0
            ? (int) round((($currentVisits - $previousVisits) / $previousVisits) * 100)
            : null;

        $avgRating = Testimonial::whereNotNull('rating')->avg('rating');

        return [
            'totalVisits' => $currentVisits,
            'visitsTrend' => $visitsTrend,
            'uniqueVisitors' => (int) PageView::since($windowStart)
                ->selectRaw('COUNT(DISTINCT visitor_hash) as total')
                ->value('total'),
            'totalClients' => Partner::count(),
            'avgRating' => $avgRating ? round($avgRating, 1) : null,
            'testimonialCount' => Testimonial::count(),
            'publishedPosts' => BlogPost::where('status', 'published')->count(),
            'windowDays' => self::TREND_WINDOW_DAYS,
        ];
    }

    private function visitSeries(): array
    {
        $windowStart = Carbon::now()->subDays(self::TREND_WINDOW_DAYS - 1)->startOfDay();

        $raw = PageView::since($windowStart)
            ->selectRaw('DATE(created_at) as date, COUNT(*) as total')
            ->groupBy('date')
            ->pluck('total', 'date');

        $series = [];
        for ($i = self::TREND_WINDOW_DAYS - 1; $i >= 0; $i--) {
            $date = Carbon::now()->subDays($i)->format('Y-m-d');
            $series[] = [
                'date' => $date,
                'label' => Carbon::parse($date)->translatedFormat('d M'),
                'visits' => (int) ($raw[$date] ?? 0),
            ];
        }

        return $series;
    }

    private function topPosts(): array
    {
        return BlogPost::query()
            ->withCount('pageViews')
            ->orderByDesc('page_views_count')
            ->orderByDesc('published_at')
            ->take(8)
            ->get(['id', 'title', 'slug', 'status', 'published_at'])
            ->map(fn (BlogPost $post) => [
                'id' => $post->id,
                'title' => $post->title,
                'slug' => $post->slug,
                'status' => $post->status,
                'published_at' => $post->published_at,
                'views' => $post->page_views_count,
            ])
            ->all();
    }

    private function ratingBreakdown(): array
    {
        $counts = Testimonial::whereNotNull('rating')
            ->selectRaw('rating, COUNT(*) as total')
            ->groupBy('rating')
            ->pluck('total', 'rating');

        $breakdown = [];
        for ($star = 5; $star >= 1; $star--) {
            $breakdown[] = [
                'star' => $star,
                'count' => (int) ($counts[$star] ?? 0),
            ];
        }

        return $breakdown;
    }
}
