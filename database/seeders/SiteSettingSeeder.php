<?php

namespace Database\Seeders;

use App\Models\SiteSetting;
use Illuminate\Database\Seeder;

class SiteSettingSeeder extends Seeder
{
    public function run(): void
    {
        SiteSetting::query()->updateOrCreate(
            ['id' => 1],
            [
                'site_name' => 'EdutechArea',
                'tagline' => 'Investasi Sistem. Kerja Sama Jangka Panjang.',
                'contact_email' => 'hello@edutecharea.com',
                'whatsapp_number' => '6289997116000',
                'whatsapp_display' => '08 999 711 600',
                'website_domain' => 'edutecharea.com',
                'philosophy_quote' => 'Teknologi terbaik bukanlah teknologi yang paling rumit, melainkan teknologi yang mampu mempermudah pekerjaan, meningkatkan kualitas layanan, dan memberikan dampak nyata bagi dunia pendidikan.',
                'philosophy_description' => 'EdutechArea berkomitmen menjadi mitra yang membantu institusi membangun fondasi digital yang kuat, berkelanjutan, dan siap menghadapi tantangan masa depan.',
            ]
        );
    }
}
