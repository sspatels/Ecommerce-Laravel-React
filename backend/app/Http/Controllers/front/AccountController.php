<?php

namespace App\Http\Controllers\front;

use App\Http\Controllers\admin\BaseController;
use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;

class AccountController extends BaseController
{
    public function register (Request $request) {
        $validator = Validator::make($request->all(),[
            'name' => 'required',
            'email' => 'required|email|unique:users',
            'password' => 'required'
        ]);

        if($validator->fails()) {
            return $this->error($validator->errors());
        }

        $user = new User();
        $user->name = $request->name;
        $user->email = $request->email;
        $user->password = Hash::make($request->password);
        $user->role = 'customer';
        $user->save();

        return $this->success('User Registeration Successfull',$user);

    }

    public function authenicate(Request $request) {
        $validator = Validator::make($request->all(),[
            'email' => 'required',
            'password' => 'required'
        ]);

        if($validator->fails()) {
           return $this->error($validator->errors());
        }

        if(Auth::attempt(['email' => $request->email, 'password' => $request->password])) {
            $user = User::find(Auth::user()->id);
            $token = $user->createToken('token')->plainTextToken;
            
            return response()->json([
                'status' => true,
                'token'  => $token,
                'id'     => $user->id,
                'name'   => $user->name
            ]);

        }else{
            return $this->error('Either email/password is incorrect');
        }

    }

    public function getOrderDetails(Request $request, $id) {
        $order = Order::with('items','items.product')->where(['user_id'=> $request->user()->id, 'id' => $id])->first();

        if(is_null($order)) {
            return $this->error('Order Not Found');
        }

        return $this->success('Order Data Fetched',$order);

    }

    public function getOrders(Request $request) {

        $orders = Order::where('user_id',$request->user()->id)->orderBy('created_at','DESC')->get();

        return $this->success('Order list fetched',$orders);
    }

    public function updateProfile(Request $request) {

        $user = User::find($request->user()->id);

        if(is_null($user)) {
            return $this->error('User Not Found');
        }

        $validator = Validator::make($request->all(),[
            'name' => 'required',
            'email' => 'required|email|unique:users,email,'.$request->user()->id.',id',
            'city' => 'required',
            'state' => 'required',
            'zip'   => 'required',
            'mobile' => 'required',
            'address' => 'required'
        ]);

        if($validator->fails()) {
            return $this->error($validator->errors());
        }

        $user->name = $request->name;
        $user->email = $request->email;
        $user->city = $request->city;
        $user->state = $request->state;
        $user->zip = $request->zip;
        $user->mobile = $request->mobile;
        $user->address = $request->address;
        $user->save();

        return $this->success('User Profile update successfully',$user);

    }

    public function getAccountDetails(Request $request) {
        $user = User::find($request->user()->id);

        if(is_null($user)) {
            return $this->error('User Not Found');
        }

        return $this->success('User Detail Fetched',$user);

    }


}
