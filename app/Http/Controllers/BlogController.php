<?php

namespace App\Http\Controllers;

use App\Models\BlogPost;
use Inertia\Inertia;
use Inertia\Response;

class BlogController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('blog/index', [
            'posts' => BlogPost::published()
                ->latestFirst()
                ->paginate(9)
                ->withQueryString()
                ->through(fn (BlogPost $post) => [
                    'id' => $post->id,
                    'title' => $post->title,
                    'slug' => $post->slug,
                    'excerpt' => $post->excerpt,
                    'cover_image_path' => $post->cover_image_path,
                    'author_name' => $post->author_name,
                    'published_at' => $post->published_at,
                ]),
        ]);
    }

    public function show(BlogPost $post): Response
    {
        abort_unless(
            $post->status === 'published' && $post->published_at?->isPast(),
            404
        );

        $related = BlogPost::published()
            ->latestFirst()
            ->where('id', '!=', $post->id)
            ->take(3)
            ->get(['id', 'title', 'slug', 'excerpt', 'cover_image_path', 'published_at']);

        return Inertia::render('blog/show', [
            'post' => $post,
            'related' => $related,
        ]);
    }
}
