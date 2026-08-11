<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Feature;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class FeatureController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('admin/features/index', [
            'features' => Feature::ordered()->get(),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('admin/features/form', [
            'feature' => null,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $this->validated($request);

        Feature::create($validated);

        return to_route('admin.features.index')->with('toast', [
            'type' => 'success',
            'message' => 'Keunggulan baru berhasil ditambahkan.',
        ]);
    }

    public function edit(Feature $feature): Response
    {
        return Inertia::render('admin/features/form', [
            'feature' => $feature,
        ]);
    }

    public function update(Request $request, Feature $feature): RedirectResponse
    {
        $validated = $this->validated($request);

        $feature->update($validated);

        return to_route('admin.features.index')->with('toast', [
            'type' => 'success',
            'message' => 'Keunggulan berhasil diperbarui.',
        ]);
    }

    public function destroy(Feature $feature): RedirectResponse
    {
        $feature->delete();

        return back()->with('toast', [
            'type' => 'success',
            'message' => 'Keunggulan berhasil dihapus.',
        ]);
    }

    private function validated(Request $request): array
    {
        return $request->validate([
            'icon' => ['required', 'string', 'max:64'],
            'title' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
        ]);
    }
}
