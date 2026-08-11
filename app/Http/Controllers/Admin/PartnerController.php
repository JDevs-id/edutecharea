<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Admin\Concerns\HandlesImageUploads;
use App\Http\Controllers\Controller;
use App\Models\Partner;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class PartnerController extends Controller
{
    use HandlesImageUploads;

    public function index(): Response
    {
        return Inertia::render('admin/partners/index', [
            'partners' => Partner::ordered()->get(),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('admin/partners/form', [
            'partner' => null,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $this->validated($request);
        $validated['logo_path'] = $this->resolveImagePath($request, 'logo', 'partners', null);

        Partner::create($validated);

        return to_route('admin.partners.index')->with('toast', [
            'type' => 'success',
            'message' => 'Mitra baru berhasil ditambahkan.',
        ]);
    }

    public function edit(Partner $partner): Response
    {
        return Inertia::render('admin/partners/form', [
            'partner' => $partner,
        ]);
    }

    public function update(Request $request, Partner $partner): RedirectResponse
    {
        $validated = $this->validated($request);
        $validated['logo_path'] = $this->resolveImagePath($request, 'logo', 'partners', $partner->logo_path);

        $partner->update($validated);

        return to_route('admin.partners.index')->with('toast', [
            'type' => 'success',
            'message' => 'Mitra berhasil diperbarui.',
        ]);
    }

    public function destroy(Partner $partner): RedirectResponse
    {
        if ($partner->logo_path) {
            Storage::disk('public')->delete($partner->logo_path);
        }

        $partner->delete();

        return back()->with('toast', [
            'type' => 'success',
            'message' => 'Mitra berhasil dihapus.',
        ]);
    }

    private function validated(Request $request): array
    {
        return $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'website_url' => ['nullable', 'url', 'max:255'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
            'logo' => ['nullable', 'image', 'max:2048'],
        ]);
    }
}
