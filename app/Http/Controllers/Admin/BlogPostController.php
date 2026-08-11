<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Admin\Concerns\HandlesImageUploads;
use App\Http\Controllers\Controller;
use App\Models\BlogPost;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class BlogPostController extends Controller
{
    use HandlesImageUploads;

    public function index(): Response
    {
        return Inertia::render('admin/blog/index', [
            'posts' => BlogPost::query()
                ->orderByDesc('created_at')
                ->get(['id', 'title', 'slug', 'status', 'published_at', 'created_at']),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('admin/blog/form', [
            'post' => null,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $this->validated($request);
        $validated['cover_image_path'] = $this->resolveImagePath($request, 'cover_image', 'blog', null);

        // Blank slug is intentional here — the model fills it in from the
        // title automatically when it's empty.
        if (blank($validated['slug'] ?? null)) {
            unset($validated['slug']);
        }

        $post = BlogPost::create($validated);

        return to_route('admin.blog.edit', $post)->with('toast', [
            'type' => 'success',
            'message' => 'Artikel berhasil dibuat.',
        ]);
    }

    public function edit(BlogPost $post): Response
    {
        return Inertia::render('admin/blog/form', [
            'post' => $post,
        ]);
    }

    public function update(Request $request, BlogPost $post): RedirectResponse
    {
        $validated = $this->validated($request, $post->id);
        $validated['cover_image_path'] = $this->resolveImagePath($request, 'cover_image', 'blog', $post->cover_image_path);

        if (blank($validated['slug'] ?? null)) {
            unset($validated['slug']);
        }

        $post->update($validated);

        return to_route('admin.blog.index')->with('toast', [
            'type' => 'success',
            'message' => 'Artikel berhasil diperbarui.',
        ]);
    }

    public function destroy(BlogPost $post): RedirectResponse
    {
        if ($post->cover_image_path) {
            Storage::disk('public')->delete($post->cover_image_path);
        }

        $post->delete();

        return back()->with('toast', [
            'type' => 'success',
            'message' => 'Artikel berhasil dihapus.',
        ]);
    }

    private function validated(Request $request, ?int $ignoreId = null): array
    {
        return $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'slug' => [
                'nullable',
                'string',
                'max:255',
                'regex:/^[a-z0-9]+(?:-[a-z0-9]+)*$/',
                Rule::unique('blog_posts', 'slug')->ignore($ignoreId),
            ],
            'excerpt' => ['nullable', 'string', 'max:500'],
            'content' => ['required', 'string'],
            'author_name' => ['nullable', 'string', 'max:255'],
            'status' => ['required', Rule::in(['draft', 'published'])],
            'published_at' => ['nullable', 'date'],
            'cover_image' => ['nullable', 'image', 'max:4096'],
        ]);
    }
}
