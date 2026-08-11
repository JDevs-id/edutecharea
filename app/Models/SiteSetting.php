<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SiteSetting extends Model
{
    protected $fillable = [
        'site_name',
        'tagline',
        'contact_email',
        'whatsapp_number',
        'whatsapp_display',
        'website_domain',
        'philosophy_quote',
        'philosophy_description',
    ];

    /**
     * There is only ever one settings row. Fetch it, creating a blank
     * one on first access so every caller can rely on it existing.
     */
    public static function current(): self
    {
        return static::query()->firstOrCreate(['id' => 1]);
    }
}
