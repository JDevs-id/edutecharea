<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\FocusArea;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class FocusAreaController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('admin/focus-areas/index', [
            'focusAreas' => FocusArea::ordered()->get(),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('admin/focus-areas/form', [
            'focusArea' => null,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        FocusArea::create($this->validated($request));

        return to_route('admin.focus-areas.index')->with('toast', [
            'type' => 'success',
            'message' => 'Fokus baru berhasil ditambahkan.',
        ]);
    }

    public function edit(FocusArea $focusArea): Response
    {
        return Inertia::render('admin/focus-areas/form', [
            'focusArea' => $focusArea,
        ]);
    }

    public function update(Request $request, FocusArea $focusArea): RedirectResponse
    {
        $focusArea->update($this->validated($request));

        return to_route('admin.focus-areas.index')->with('toast', [
            'type' => 'success',
            'message' => 'Fokus berhasil diperbarui.',
        ]);
    }

    public function destroy(FocusArea $focusArea): RedirectResponse
    {
        $focusArea->delete();

        return back()->with('toast', [
            'type' => 'success',
            'message' => 'Fokus berhasil dihapus.',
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
