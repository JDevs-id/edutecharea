<?php

namespace Database\Seeders;

use App\Models\BlogPost;
use Illuminate\Database\Seeder;

/**
 * Placeholder posts so /blog and /admin/blog aren't empty on first run.
 * Edit or delete these via /admin/blog.
 *
 * DatabaseSeeder uses WithoutModelEvents, which disables BlogPost's
 * `saving` hook (the one that normally fills in `slug` and
 * `published_at` automatically) for the whole seeding run. So this
 * seeder sets both explicitly instead of relying on that hook — and
 * only for genuinely new records, so re-running `db:seed` doesn't drift
 * an existing post's slug on every run.
 */
class BlogPostSeeder extends Seeder
{
    public function run(): void
    {
        $items = [
            [
                'title' => 'Selamat Datang di Blog EdutechArea',
                'excerpt' => 'Ruang berbagi wawasan seputar transformasi digital pendidikan, dari sistem informasi akademik hingga penerapan AI di kampus.',
                'content' => "Blog ini adalah tempat kami berbagi wawasan, studi kasus, dan pembaruan produk seputar transformasi digital pendidikan.\n\nKe depan, tim EdutechArea akan mengisi ruang ini dengan artikel tentang sistem informasi akademik, Learning Management System, smart campus, hingga penerapan kecerdasan buatan untuk institusi pendidikan.\n\nTerima kasih sudah mampir — kembali lagi untuk artikel-artikel berikutnya.",
                'author_name' => 'Tim EdutechArea',
                'status' => 'published',
                'published_at' => now()->subDays(2),
            ],
            [
                'title' => '5 Tanda Institusi Anda Siap Bertransformasi Digital',
                'excerpt' => 'Sebelum berinvestasi pada sebuah sistem, ada baiknya mengenali tanda-tanda bahwa institusi Anda benar-benar siap untuk bertransformasi.',
                'content' => "Transformasi digital bukan sekadar mengganti proses manual dengan aplikasi. Berikut beberapa tanda umum yang menunjukkan sebuah institusi pendidikan sudah siap melangkah lebih jauh:\n\n1. Proses administrasi masih bergantung pada dokumen fisik atau spreadsheet yang tersebar.\n2. Data akademik dan keuangan sulit disatukan untuk pengambilan keputusan.\n3. Pimpinan kesulitan mendapatkan laporan real-time tentang kondisi institusi.\n4. Layanan kepada mahasiswa dan dosen masih memakan waktu lama.\n5. Ada dorongan kuat dari pimpinan untuk berubah, bukan hanya dari tim IT.\n\nJika beberapa hal di atas terasa familiar, itu artinya sudah saatnya mendiskusikan roadmap digitalisasi yang sesuai dengan kebutuhan institusi Anda.",
                'author_name' => 'Tim EdutechArea',
                'status' => 'published',
                'published_at' => now()->subDay(),
            ],
        ];

        foreach ($items as $item) {
            $existing = BlogPost::query()->where('title', $item['title'])->first();

            if ($existing) {
                // Refresh content on re-seed, but never touch slug/published_at
                // on a record that already has them.
                $existing->update(collect($item)->except(['published_at'])->all());

                continue;
            }

            $item['slug'] = BlogPost::uniqueSlugFor($item['title']);

            BlogPost::create($item);
        }
    }
}
