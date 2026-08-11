<?php

namespace Database\Seeders;

use App\Models\Project;
use Illuminate\Database\Seeder;

/**
 * Placeholder showcase entries so the section and admin screen aren't
 * empty on first run. Replace with real project photos and details via
 * /admin/projects.
 */
class ProjectSeeder extends Seeder
{
    public function run(): void
    {
        $items = [
            [
                'title' => 'Sistem Informasi Akademik Terintegrasi',
                'category' => 'Sistem Informasi Akademik',
                'description' => 'Implementasi sistem akademik yang menghubungkan proses KRS, nilai, dan pelaporan dalam satu ekosistem digital.',
                'is_featured' => true,
            ],
            [
                'title' => 'Learning Management System Kampus',
                'category' => 'LMS',
                'description' => 'Platform pembelajaran daring untuk mendukung perkuliahan hybrid, lengkap dengan bank soal dan penilaian otomatis.',
                'is_featured' => false,
            ],
            [
                'title' => 'Dashboard Monitoring & Pelaporan Institusi',
                'category' => 'Dashboard & Pelaporan',
                'description' => 'Dashboard real-time bagi pimpinan institusi untuk memantau capaian akademik dan operasional secara terukur.',
                'is_featured' => false,
            ],
        ];

        foreach ($items as $i => $item) {
            Project::query()->updateOrCreate(
                ['title' => $item['title']],
                $item + ['sort_order' => $i]
            );
        }
    }
}
