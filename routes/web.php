<?php

use Illuminate\Support\Facades\Route;


// Route::get('send-whatsapp-msg', function(){
//     sendWhatsappMessage('8801312808289', 'this is test message');
// });

Route::get('{any}', function () {
    return view('welcome');
})->where('any', '.*');
