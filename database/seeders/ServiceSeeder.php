<?php

namespace Database\Seeders;

use App\Models\Service;
use Illuminate\Database\Seeder;

class ServiceSeeder extends Seeder
{
    public function run(): void
    {
        $items = [
            ['icon' => 'GraduationCap', 'title' => 'Sistem Informasi Akademik'],
            ['icon' => 'BookOpen', 'title' => 'Learning Management System (LMS)'],
            ['icon' => 'Users', 'title' => 'Portal Mahasiswa dan Dosen'],
            ['icon' => 'FileText', 'title' => 'Sistem Administrasi Digital'],
            ['icon' => 'LayoutDashboard', 'title' => 'Dashboard Monitoring dan Pelaporan'],
            ['icon' => 'Share2', 'title' => 'Integrasi Google Workspace for Education'],
            ['icon' => 'ClipboardCheck', 'title' => 'Digital Assessment & Computer Based Test (CBT)'],
            ['icon' => 'BarChart3', 'title' => 'Sistem Pendukung Keputusan'],
            ['icon' => 'Building2', 'title' => 'Smart Campus'],
            ['icon' => 'BrainCircuit', 'title' => 'Artificial Intelligence untuk Pendidikan'],
            ['icon' => 'Globe', 'title' => 'Pengembangan Website Institusi'],
            ['icon' => 'Smartphone', 'title' => 'Pengembangan Aplikasi Web dan Mobile'],
            ['icon' => 'Workflow', 'title' => 'Integrasi API dan Otomasi Proses Bisnis'],
            ['icon' => 'Compass', 'title' => 'Konsultasi Transformasi Digital'],
        ];

        foreach ($items as $i => $item) {
            Service::query()->updateOrCreate(
                ['title' => $item['title']],
                $item + ['sort_order' => $i]
            );
        }
    }
}
