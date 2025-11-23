<?php

namespace App\Http\Controllers\admin;

use App\Http\Controllers\Controller;
use App\Models\Brand;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class BrandController extends BaseController
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $brands = Brand::orderBy('created_at','DESC')->get();
        return $this->success('Brand Data Fetched',$brands);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(),[
            'name' => 'required',
            'status' => 'required'
        ]);

        if($validator->fails()) {
            return $this->error($validator->errors());
        }

        Brand::create([
            'name' => $request->name,
            'status' => $request->status
        ]);

        return $this->success('Brands Added Successfully');

    }

    /**
     * Display the specified resource.
     */
    public function edit(string $id)
    {
        $brand = Brand::where('id',$id)->first();

        if(is_null($brand)) {
            return $this->error('Brand Not Found');
        }

        return  $this->success('Edit Brand Data',$brand);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $brand = Brand::where('id',$id)->first();
        if(is_null($brand)) {
            return $this->error('Brand Not Found');
        }
        
        $validator = Validator::make($request->all(),[
            'name' => 'required',
            'status' => 'required'
        ]);

        if($validator->fails()) {
            return $this->error($validator->errors());
        }

        $brand->name = $request->name;
        $brand->status = $request->status;
        $brand->save();
        return $this->success('Brand Updated Successfully');

    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $brand = Brand::where('id',$id)->first();
        if(is_null($brand)) {
            return $this->error('Brand Not Found');
        }
        $brand->delete();
        return $this->success('Brand Deleted Successfully');
    }
}
