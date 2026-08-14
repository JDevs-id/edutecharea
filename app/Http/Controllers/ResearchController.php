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
            'indonesianManuscriptPdfUrl' => '/documents/Mushlihuun_Publication_Manuscript_Indonesia.pdf',
            'englishManuscriptPdfUrl' => '/documents/Mushlihuun_Publication_Manuscript_English.pdf',
        ]);
    }
}
