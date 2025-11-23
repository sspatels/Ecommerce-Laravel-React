<?php

namespace App\Http\Controllers\admin;

use App\Http\Controllers\Controller;
use App\Models\ShippingCharge;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ShippingController extends BaseController
{
    public function getShipping() {
        $shipping = ShippingCharge::first();
        return $this->success('Shipping Charge Data Fetched',$shipping);
    }

    public function updateShipping(Request $request) {

        $validator = Validator::make($request->all(),[
            'shipping_charge' => 'required|numeric'
        ]);

        if($validator->fails()) {
            return $this->error($validator->errors());
        }

        ShippingCharge::updateOrInsert([
          'id' => 1
        ],[
          'shipping_charge' => $request->shipping_charge
        ]);

        

        return $this->success('Shipping Saved Successfully');

    }

}
