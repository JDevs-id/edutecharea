<?php

use App\Http\Controllers\DashboardController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\ResearchController;
use App\Http\Middleware\TrackPageView;
use Illuminate\Support\Facades\Route;

Route::get('/', [HomeController::class, 'index'])
    ->middleware(TrackPageView::class)
    ->name('home');

Route::get('/research/mushlihuun', [ResearchController::class, 'mushlihuun'])
    ->middleware(TrackPageView::class)
    ->name('research.mushlihuun');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', [DashboardController::class, 'index'])->name('dashboard');
});

require __DIR__.'/settings.php';
require __DIR__.'/blog.php';
require __DIR__.'/admin.php';
