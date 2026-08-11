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
        Schema::create('page_views', function (Blueprint $table) {
            $table->id();
            $table->string('path');
            $table->string('type')->default('other'); // home | blog_index | blog_post | other
            $table->foreignId('blog_post_id')->nullable()->constrained()->nullOnDelete();

            // One-way hash of ip + user agent — enough to approximate unique
            // visitors without storing raw IP addresses.
            $table->string('visitor_hash', 64)->nullable();

            $table->timestamps();

            $table->index('created_at');
            $table->index('type');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('page_views');
    }
};
