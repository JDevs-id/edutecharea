<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('site_settings', function (Blueprint $table) {
            $table->id();

            // Profile / contact
            $table->string('site_name')->default('EdutechArea');
            $table->string('tagline')->nullable();
            $table->string('contact_email')->nullable();
            $table->string('whatsapp_number')->nullable(); // digits only, e.g. 6289997116000 — used for wa.me links
            $table->string('whatsapp_display')->nullable(); // human-readable, e.g. 08 999 711 600
            $table->string('website_domain')->nullable(); // e.g. edutecharea.com

            // Philosophy block (single quote + supporting paragraph shown on the landing page)
            $table->text('philosophy_quote')->nullable();
            $table->text('philosophy_description')->nullable();

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('site_settings');
    }
};
