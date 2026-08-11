<?php

namespace App\Http\Controllers\Admin\Concerns;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

trait HandlesImageUploads
{
    /**
     * Resolve the stored path for an optional image field:
     * - a new file was uploaded -> delete the old one (if any), store the new one
     * - a "remove_{field}" flag was sent truthy -> delete the old one, return null
     * - otherwise -> keep whatever path already existed
     */
    protected function resolveImagePath(
        Request $request,
        string $field,
        string $directory,
        ?string $existingPath
    ): ?string {
        if ($request->boolean("remove_{$field}")) {
            if ($existingPath) {
                Storage::disk('public')->delete($existingPath);
            }

            return null;
        }

        if ($request->hasFile($field)) {
            if ($existingPath) {
                Storage::disk('public')->delete($existingPath);
            }

            return $request->file($field)->store($directory, 'public');
        }

        return $existingPath;
    }
}
