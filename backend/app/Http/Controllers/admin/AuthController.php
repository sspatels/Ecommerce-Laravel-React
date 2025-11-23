<?php

namespace App\Http\Controllers\admin;

use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;

class AuthController extends BaseController
{
    public function authenicate(Request $request) {
        $validator = Validator::make($request->all(),[
            'email' => 'required|email',
            'password' => 'required'
        ]);

        if($validator->fails()) {
            return response()->json([
                'status' => false,
                'message' => $validator->errors()
            ]);
        }

        if(Auth::attempt(['email' => $request->email , 'password' => $request->password])) {

            $user = User::findOrFail(Auth::user()->id)->first();

            if($user->role == 'admin') {

                $token = $user->createToken('Token')->plainTextToken;

                return response()->json([
                'status' => true,
                'user_id' => $user->id,
                'name'    => $user->name,
                'token' => $token,
                'message' => 'User Logged In Successfully!!'
                ]);
            }else{
                return response()->json([
                'status' => false,
                'message' => 'You Are Not Authorized To Access Admin Panel'
                ]);
            }

        }else{
            return response()->json([
                'status' => false,
                'message' => 'Either Email/Password Is Incorrect!!'
            ]);
        }

    }

    public function getAllusers(Request $request) {
        $users = User::all();

        if(is_null($users)) {
            return $this->error('User Not Found');
        }

        return $this->success('Users Data Fetched',$users);

    }
}
