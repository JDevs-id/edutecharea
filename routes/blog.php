<?php

use App\Http\Controllers\BlogController;
use App\Http\Middleware\TrackPageView;
use Illuminate\Support\Facades\Route;

Route::prefix('blog')->name('blog.')->middleware(TrackPageView::class)->group(function () {
    Route::get('/', [BlogController::class, 'index'])->name('index');
    Route::get('/{post:slug}', [BlogController::class, 'show'])->name('show');
});
