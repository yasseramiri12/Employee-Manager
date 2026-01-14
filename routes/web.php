<?php

use Illuminate\Support\Facades\Route;

// Web routes - minimal for API-first application
// All API logic handled in api.php

Route::get('/', function () {
    return view('welcome');
});