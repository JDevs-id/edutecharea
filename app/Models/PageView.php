<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PageView extends Model
{
    protected $fillable = [
        'path',
        'type',
        'blog_post_id',
        'visitor_hash',
    ];

    public function blogPost()
    {
        return $this->belongsTo(BlogPost::class);
    }

    public function scopeSince($query, \DateTimeInterface $date)
    {
        return $query->where('created_at', '>=', $date);
    }
}
