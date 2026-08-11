/**
 * Files uploaded via the admin panel are stored on the public disk and
 * referenced in the database by their relative path only (e.g.
 * "testimonials/abc123.jpg"). This turns that into a browser-loadable URL,
 * assuming `php artisan storage:link` has been run.
 */
export function storageUrl(path: string | null | undefined): string | null {
    if (!path) return null;
    return `/storage/${path}`;
}
