<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Service;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ServiceController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('admin/services/index', [
            'services' => Service::ordered()->get(),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('admin/services/form', [
            'service' => null,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        Service::create($this->validated($request));

        return to_route('admin.services.index')->with('toast', [
            'type' => 'success',
            'message' => 'Layanan baru berhasil ditambahkan.',
        ]);
    }

    public function edit(Service $service): Response
    {
        return Inertia::render('admin/services/form', [
            'service' => $service,
        ]);
    }

    public function update(Request $request, Service $service): RedirectResponse
    {
        $service->update($this->validated($request));

        return to_route('admin.services.index')->with('toast', [
            'type' => 'success',
            'message' => 'Layanan berhasil diperbarui.',
        ]);
    }

    public function destroy(Service $service): RedirectResponse
    {
        $service->delete();

        return back()->with('toast', [
            'type' => 'success',
            'message' => 'Layanan berhasil dihapus.',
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
