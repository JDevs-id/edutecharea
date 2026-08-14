<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Inertia\Response;

class ResearchController extends Controller
{
    public function mushlihuun(): Response
    {
        return Inertia::render('research/mushlihuun', [
            'thesisPdfUrl' => '/documents/mushlihuun-bachelor-thesis.pdf',
        ]);
    }
}
