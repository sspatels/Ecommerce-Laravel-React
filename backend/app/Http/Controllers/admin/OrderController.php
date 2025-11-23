<?php

namespace App\Http\Controllers\admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Http\Request;

class OrderController extends BaseController
{
    public function index() {
        $orders = Order::orderBy('created_at','DESC')->get();

        return $this->success('Order Details Fetched',$orders);
    }

    public function detail($id) {
        $order = Order::with('items','items.product')->find($id);

        if(is_null($order)) {
            return $this->error('Order Not Found');
        }

        return $this->success('Order Data Fetched',$order);
    }

    public function updateOrder(Request $request, $id) {
        $order = Order::find($id);

        if(is_null($order)) {
            return $this->error('Order Not Found');
        }

        $order->status = $request->status;
        $order->payment_status = $request->payment_status;
        $order->save();

        return $this->success('Order Updated Successfully',$order);

    }

}
