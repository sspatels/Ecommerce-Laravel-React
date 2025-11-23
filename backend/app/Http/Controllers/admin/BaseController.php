<?php

namespace App\Http\Controllers\admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class BaseController extends Controller
{
    public function success($message,$data=null) {
       return response()->json([
        'status' => true,
        'message' => $message,
        'data'  => $data
       ]);
    }

    public function error($error) {
        return response()->json([
            'status' => false,
            'error'  => $error
        ]);
    }

}
