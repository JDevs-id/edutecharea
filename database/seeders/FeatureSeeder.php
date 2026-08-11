<?php

namespace Database\Seeders;

use App\Models\Feature;
use Illuminate\Database\Seeder;

class FeatureSeeder extends Seeder
{
    public function run(): void
    {
        $items = [
            [
                'icon' => 'Puzzle',
                'title' => 'Sistem Terintegrasi',
                'description' => 'Kami mengembangkan solusi yang menghubungkan proses akademik, administrasi, dan manajemen dalam satu ekosistem digital yang efisien.',
            ],
            [
                'icon' => 'ShieldCheck',
                'title' => 'Aman & Andal',
                'description' => 'Keamanan data menjadi prioritas utama. Sistem dirancang dengan pendekatan yang mengutamakan stabilitas, keandalan, dan perlindungan informasi institusi.',
            ],
            [
                'icon' => 'TrendingUp',
                'title' => 'Efisien & Produktif',
                'description' => 'Digitalisasi proses kerja membantu mengurangi pekerjaan manual, meningkatkan produktivitas, mempercepat layanan, serta menghasilkan data yang lebih akurat.',
            ],
            [
                'icon' => 'Users',
                'title' => 'Pendampingan Berkelanjutan',
                'description' => 'Kami tidak berhenti setelah implementasi. EdutechArea mendampingi institusi melalui pengembangan, pemeliharaan, evaluasi, dan peningkatan sistem.',
            ],
        ];

        foreach ($items as $i => $item) {
            Feature::query()->updateOrCreate(
                ['title' => $item['title']],
                $item + ['sort_order' => $i]
            );
        }
    }
}
