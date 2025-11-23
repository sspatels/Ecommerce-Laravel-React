<?php

namespace App\Http\Controllers\front;

use App\Http\Controllers\admin\BaseController;
use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\OrderItem;
use Illuminate\Http\Request;
use Stripe\Stripe;
use Stripe\PaymentIntent;

class OrderController extends BaseController
{
    public function saveOrder(Request $request) {

        if(!empty($request->cart)) {
           // save order
        $order = new Order();
        $order->name = $request->name;
        $order->email = $request->email;
        $order->address = $request->address;
        $order->mobile = $request->mobile;
        $order->state = $request->state;
        $order->zip = $request->zip;
        $order->city = $request->city;
        $order->grand_total = $request->grand_total;
        $order->sub_total = $request->sub_total;
        $order->discount = $request->discount;
        $order->shipping = $request->shipping;
        $order->payment_status = $request->payment_status;
        $order->payment_method = $request->payment_method;
        $order->status = $request->status;
        $order->user_id = $request->user()->id;
        $order->save();

        // save order items
        foreach($request->cart as $item) {
            $orderItem = new OrderItem();
            $orderItem->price      = $item['qty'] * $item['price'];
            $orderItem->order_id   = $order->id;
            $orderItem->unit_price = $item['price'];
            $orderItem->qty        = $item['qty'];
            $orderItem->product_id = $item['product_id'];
            $orderItem->size       = $item['size'];
            $orderItem->name       = $item['title'];
            $orderItem->save();
        }

        return $this->success('You have successfully placed your order',$order->id);

        }else{
            return $this->error('Your Cart is empty!');
        }

    }

    public function createPaymentIntent(Request $request)
    {
        try {

            if ($request->amount > 0) {

                \Stripe\Stripe::setApiKey(env('STRIPE_SECRET_KEY'));

                $paymentIntent = \Stripe\PaymentIntent::create([
                    'amount' => $request->amount,
                    'currency' => 'inr', // use INR
                    'payment_method_types' => ['card'], // FIXED!!
                ]);

                return response()->json([
                    'status' => true,
                    'clientSecret' => $paymentIntent->client_secret, // FIXED!!
                ]);

            } else {
                return response()->json([
                    'status' => false,
                    'message' => 'Amount must be greater than 0'
                ], 400);
            }

        } catch (\Exception $e) {

            \Log::error("STRIPE ERROR: " . $e->getMessage());

            return response()->json([
                'status' => false,
                'error' => $e->getMessage()
            ], 500);
        }
    }


}
