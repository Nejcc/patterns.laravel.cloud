<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome');
})->name('home');

Route::get('dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

// Public pages
Route::get('patterns', function () {
    return Inertia::render('Patterns/Index');
})->name('patterns.index');

Route::get('examples', function () {
    return Inertia::render('Examples/Index');
})->name('examples.index');

Route::get('learn', function () {
    return Inertia::render('Learn/Index');
})->name('learn.index');

Route::get('about', function () {
    return Inertia::render('About/Index');
})->name('about.index');

Route::get('achievements', function () {
    return Inertia::render('Achievements/Index');
})->name('achievements.index');

Route::get('cookies/policy', function () {
    return Inertia::render('Cookies/Policy');
})->name('cookies.policy');

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
