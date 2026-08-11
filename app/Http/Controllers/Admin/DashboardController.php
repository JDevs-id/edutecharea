<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\BlogPost;
use App\Models\Feature;
use App\Models\FocusArea;
use App\Models\Partner;
use App\Models\Project;
use App\Models\Service;
use App\Models\Testimonial;
use App\Models\User;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('admin/index', [
            'counts' => [
                'features' => Feature::count(),
                'focusAreas' => FocusArea::count(),
                'services' => Service::count(),
                'testimonials' => Testimonial::count(),
                'partners' => Partner::count(),
                'projects' => Project::count(),
                'blogPublished' => BlogPost::where('status', 'published')->count(),
                'blogDraft' => BlogPost::where('status', 'draft')->count(),
                'users' => User::count(),
            ],
        ]);
    }
}
