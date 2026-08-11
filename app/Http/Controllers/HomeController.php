<?php

namespace App\Http\Controllers;

use App\Models\BlogPost;
use App\Models\Feature;
use App\Models\FocusArea;
use App\Models\Partner;
use App\Models\Project;
use App\Models\Service;
use App\Models\SiteSetting;
use App\Models\Testimonial;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('welcome', [
            'settings' => SiteSetting::current(),
            'features' => Feature::ordered()->get(),
            'focusAreas' => FocusArea::ordered()->get(),
            'services' => Service::ordered()->get(),
            'testimonials' => Testimonial::ordered()->get(),
            'partners' => Partner::ordered()->get(),
            'projects' => Project::ordered()->get(),
            'latestPosts' => BlogPost::published()->latestFirst()->take(3)->get([
                'id', 'title', 'slug', 'excerpt', 'cover_image_path', 'published_at',
            ]),
        ]);
    }
}
