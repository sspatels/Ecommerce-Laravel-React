<?php

use App\Http\Controllers\admin\AuthController;
use App\Http\Controllers\admin\BrandController;
use App\Http\Controllers\admin\CategoryController;
use App\Http\Controllers\admin\OrderController as AdminOrderController;
use App\Http\Controllers\admin\ProductController;
use App\Http\Controllers\admin\ShippingController;
use App\Http\Controllers\admin\SizeController;
use App\Http\Controllers\admin\TempImageController;
use App\Http\Controllers\front\AccountController;
use App\Http\Controllers\front\OrderController;
use App\Http\Controllers\front\ProductController as FrontProductController;
use App\Http\Controllers\front\ShippingController as FrontShippingController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::post('admin/login',[AuthController::class,'authenicate']);
Route::get('get-latest-product',[FrontProductController::class,'latestProduct']);
Route::get('get-featured-product',[FrontProductController::class,'featuredProduct']);
Route::get('get-category',[FrontProductController::class,'getCategories']);
Route::get('get-brand',[FrontProductController::class,'getBrands']);
Route::get('get-products',[FrontProductController::class,'getProducts']);
Route::get('get-product/{id}',[FrontProductController::class,'getProduct']);
Route::post('register',[AccountController::class,'register']);
Route::post('login',[AccountController::class,'authenicate']);
Route::get('get-shipping-front',[FrontShippingController::class,'getShipping']);

Route::group(['middleware' => 'auth:sanctum','checkUserRole'],function() {
   Route::post('save-order',[OrderController::class,'saveOrder']);
   Route::get('get-order-details/{id}',[AccountController::class,'getOrderDetails']);
   Route::get('get-orders',[AccountController::class,'getOrders']);
   Route::post('update-profile',[AccountController::class,'updateProfile']);
   Route::get('get-profile-details',[AccountController::class,'getAccountDetails']);
   Route::post('create-payment-intent',[OrderController::class,'createPaymentIntent']);
});

Route::group(['middleware' => 'auth:sanctum','checkAdminRole'],function() {
   Route::prefix('admin')->group(function() {
      Route::resource('categories',CategoryController::class);
      Route::resource('brand',BrandController::class);
      Route::get('sizes',[SizeController::class,'index']);
      Route::resource('product',ProductController::class);
      Route::post('temp-images',[TempImageController::class,'store']);
      Route::post('save-product-images',[ProductController::class,'saveProductImage']);
      Route::get('change-product-default-image',[ProductController::class,'updateDefaultImage']);
      Route::delete('delete-product-image/{id}',[ProductController::class,'deleteProductImage']);

      Route::get('orders',[AdminOrderController::class,'index']);
      Route::get('order/{id}',[AdminOrderController::class,'detail']);
      Route::post('update-order/{id}',[AdminOrderController::class,'updateOrder']);

      Route::get('users',[AuthController::class,'getAllusers']);

      Route::get('get-shipping',[ShippingController::class,'getShipping']);
      Route::post('save-shipping',[ShippingController::class,'updateShipping']);

   });
});