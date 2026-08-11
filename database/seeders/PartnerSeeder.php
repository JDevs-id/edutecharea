<?php

namespace Database\Seeders;

use App\Models\Partner;
use Illuminate\Database\Seeder;

/**
 * Placeholder partner entries — no logo files are seeded (logo_path stays
 * null so the public section falls back to a text badge). Replace names
 * and upload real logos via /admin/partners.
 */
class PartnerSeeder extends Seeder
{
    public function run(): void
    {
        $items = [
            ['name' => 'Contoh Mitra Universitas A'],
            ['name' => 'Contoh Mitra Sekolah Tinggi B'],
            ['name' => 'Contoh Mitra Institut C'],
            ['name' => 'Contoh Mitra Politeknik D'],
        ];

        foreach ($items as $i => $item) {
            Partner::query()->updateOrCreate(
                ['name' => $item['name']],
                $item + ['sort_order' => $i]
            );
        }
    }
}
