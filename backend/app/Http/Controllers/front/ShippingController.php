<?php

namespace App\Http\Controllers\front;

use App\Http\Controllers\admin\BaseController;
use App\Http\Controllers\Controller;
use App\Models\ShippingCharge;
use Illuminate\Http\Request;

class ShippingController extends BaseController
{
    public function getShipping(){
        $shipping = ShippingCharge::first();
        return $this->success('Shipping Charges Data Fetched',$shipping);
    }
}
