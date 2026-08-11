<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Admin\Concerns\HandlesImageUploads;
use App\Http\Controllers\Controller;
use App\Models\Testimonial;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class TestimonialController extends Controller
{
    use HandlesImageUploads;

    public function index(): Response
    {
        return Inertia::render('admin/testimonials/index', [
            'testimonials' => Testimonial::ordered()->get(),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('admin/testimonials/form', [
            'testimonial' => null,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $this->validated($request);
        $validated['avatar_path'] = $this->resolveImagePath($request, 'avatar', 'testimonials', null);

        Testimonial::create($validated);

        return to_route('admin.testimonials.index')->with('toast', [
            'type' => 'success',
            'message' => 'Testimoni baru berhasil ditambahkan.',
        ]);
    }

    public function edit(Testimonial $testimonial): Response
    {
        return Inertia::render('admin/testimonials/form', [
            'testimonial' => $testimonial,
        ]);
    }

    public function update(Request $request, Testimonial $testimonial): RedirectResponse
    {
        $validated = $this->validated($request);
        $validated['avatar_path'] = $this->resolveImagePath($request, 'avatar', 'testimonials', $testimonial->avatar_path);

        $testimonial->update($validated);

        return to_route('admin.testimonials.index')->with('toast', [
            'type' => 'success',
            'message' => 'Testimoni berhasil diperbarui.',
        ]);
    }

    public function destroy(Testimonial $testimonial): RedirectResponse
    {
        if ($testimonial->avatar_path) {
            \Illuminate\Support\Facades\Storage::disk('public')->delete($testimonial->avatar_path);
        }

        $testimonial->delete();

        return back()->with('toast', [
            'type' => 'success',
            'message' => 'Testimoni berhasil dihapus.',
        ]);
    }

    private function validated(Request $request): array
    {
        return $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'role' => ['nullable', 'string', 'max:255'],
            'quote' => ['required', 'string'],
            'rating' => ['nullable', 'integer', 'min:1', 'max:5'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
            'avatar' => ['nullable', 'image', 'max:2048'],
        ]);
    }
}
