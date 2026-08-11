<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\SiteSetting;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class SiteSettingController extends Controller
{
    public function edit(): Response
    {
        return Inertia::render('admin/settings', [
            'settings' => SiteSetting::current(),
        ]);
    }

    public function update(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'site_name' => ['required', 'string', 'max:255'],
            'tagline' => ['nullable', 'string', 'max:255'],
            'contact_email' => ['nullable', 'email', 'max:255'],
            'whatsapp_number' => ['nullable', 'string', 'max:32'],
            'whatsapp_display' => ['nullable', 'string', 'max:32'],
            'website_domain' => ['nullable', 'string', 'max:255'],
            'philosophy_quote' => ['nullable', 'string'],
            'philosophy_description' => ['nullable', 'string'],
        ]);

        SiteSetting::current()->update($validated);

        return back()->with('toast', [
            'type' => 'success',
            'message' => 'Pengaturan situs berhasil disimpan.',
        ]);
    }
}
