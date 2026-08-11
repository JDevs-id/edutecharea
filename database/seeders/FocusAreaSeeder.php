<?php

namespace Database\Seeders;

use App\Models\FocusArea;
use Illuminate\Database\Seeder;

class FocusAreaSeeder extends Seeder
{
    public function run(): void
    {
        $items = [
            [
                'icon' => 'Target',
                'title' => 'Berorientasi pada Tujuan',
                'description' => 'Setiap solusi dirancang berdasarkan kebutuhan, visi, dan arah pengembangan institusi.',
            ],
            [
                'icon' => 'Settings2',
                'title' => 'Fleksibel & Skalabel',
                'description' => 'Sistem dikembangkan agar mudah disesuaikan dengan perubahan kebutuhan serta mampu mendukung pertumbuhan organisasi di masa depan.',
            ],
            [
                'icon' => 'FileBarChart',
                'title' => 'Transparan & Terukur',
                'description' => 'Seluruh proses pengembangan dilakukan secara terbuka dengan target, indikator keberhasilan, dan hasil yang dapat diukur.',
            ],
        ];

        foreach ($items as $i => $item) {
            FocusArea::query()->updateOrCreate(
                ['title' => $item['title']],
                $item + ['sort_order' => $i]
            );
        }
    }
}
