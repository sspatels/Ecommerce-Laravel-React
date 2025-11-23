<?php

namespace App\Http\Controllers\admin;

use App\Http\Controllers\Controller;
use App\Models\Size;
use Illuminate\Http\Request;

class SizeController extends BaseController
{
    public function index(Request $request) {
        $sizes = Size::orderBy('id','ASC')->get();
        return $this->success('size Data Fetched',$sizes);
    }
}
