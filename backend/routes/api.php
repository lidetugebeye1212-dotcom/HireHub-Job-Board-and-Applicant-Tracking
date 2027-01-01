<?php

use App\\Http\\Controllers\\Api\\V1\\AuthenticatedUserController;
use Illuminate\\Support\\Facades\\Route;

Route::prefix('v1')->group(function (): void {
    Route::get('/user', AuthenticatedUserController::class)
        ->middleware('auth:sanctum');
});
