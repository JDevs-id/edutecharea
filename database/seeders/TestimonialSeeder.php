<?php

namespace Database\Seeders;

use App\Models\Testimonial;
use Illuminate\Database\Seeder;

/**
 * No real testimonials existed yet, so this seeds clearly-placeholder
 * sample content purely so the section and admin screen aren't empty
 * on first run. Replace these via /admin/testimonials.
 */
class TestimonialSeeder extends Seeder
{
    public function run(): void
    {
        $items = [
            [
                'name' => 'Nama Narasumber',
                'role' => 'Kepala UPT TIK, Contoh Universitas',
                'quote' => 'Sejak menggunakan sistem dari EdutechArea, proses akademik kami jauh lebih rapi dan tim IT tidak lagi kewalahan menangani laporan manual setiap semester.',
                'rating' => 5,
            ],
            [
                'name' => 'Nama Narasumber',
                'role' => 'Wakil Rektor Bidang Akademik, Contoh Institut',
                'quote' => 'Pendampingan yang diberikan benar-benar berkelanjutan, bukan hanya sampai sistem selesai dibangun. Ini yang membedakan EdutechArea dari vendor lain.',
                'rating' => 5,
            ],
            [
                'name' => 'Nama Narasumber',
                'role' => 'Ketua Program Studi, Contoh Sekolah Tinggi',
                'quote' => 'Integrasi antara portal dosen, mahasiswa, dan sistem administrasi membuat pekerjaan kami jauh lebih efisien dibanding sebelumnya.',
                'rating' => 4,
            ],
        ];

        foreach ($items as $i => $item) {
            Testimonial::query()->updateOrCreate(
                ['name' => $item['name'], 'role' => $item['role']],
                $item + ['sort_order' => $i]
            );
        }
    }
}
