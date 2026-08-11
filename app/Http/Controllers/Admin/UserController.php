<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Password;
use Inertia\Inertia;
use Inertia\Response;

class UserController extends Controller
{
    public function index(Request $request): Response
    {
        return Inertia::render('admin/users/index', [
            'users' => User::query()
                ->orderBy('name')
                ->get(['id', 'name', 'email', 'email_verified_at', 'created_at']),
            'currentUserId' => $request->user()->id,
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('admin/users/form', [
            'editedUser' => null,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'email', 'max:255', Rule::unique('users', 'email')],
            'password' => ['required', 'confirmed', Password::defaults()],
        ]);

        User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
            // Created directly by an admin, who is vouching for this
            // person — skip the email-verification round trip.
            'email_verified_at' => now(),
        ]);

        return to_route('admin.users.index')->with('toast', [
            'type' => 'success',
            'message' => 'Pengguna baru berhasil ditambahkan.',
        ]);
    }

    public function edit(User $editedUser): Response
    {
        return Inertia::render('admin/users/form', [
            'editedUser' => $editedUser->only(['id', 'name', 'email', 'email_verified_at']),
        ]);
    }

    public function update(Request $request, User $editedUser): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'email', 'max:255', Rule::unique('users', 'email')->ignore($editedUser->id)],
            'password' => ['nullable', 'confirmed', Password::defaults()],
            'email_verified' => ['nullable', 'boolean'],
        ]);

        $editedUser->name = $validated['name'];
        $editedUser->email = $validated['email'];

        if (! empty($validated['password'])) {
            $editedUser->password = Hash::make($validated['password']);
        }

        $editedUser->email_verified_at = ($validated['email_verified'] ?? false) ? ($editedUser->email_verified_at ?? now()) : null;

        $editedUser->save();

        return to_route('admin.users.index')->with('toast', [
            'type' => 'success',
            'message' => 'Pengguna berhasil diperbarui.',
        ]);
    }

    public function destroy(Request $request, User $editedUser): RedirectResponse
    {
        if ($editedUser->id === $request->user()->id) {
            return back()->with('toast', [
                'type' => 'error',
                'message' => 'Anda tidak dapat menghapus akun Anda sendiri.',
            ]);
        }

        if (User::count() <= 1) {
            return back()->with('toast', [
                'type' => 'error',
                'message' => 'Tidak dapat menghapus pengguna terakhir yang tersisa.',
            ]);
        }

        $editedUser->delete();

        return back()->with('toast', [
            'type' => 'success',
            'message' => 'Pengguna berhasil dihapus.',
        ]);
    }
}
