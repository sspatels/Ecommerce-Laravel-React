<?php

namespace App\Http\Controllers\admin;

use App\Http\Controllers\Controller;
use App\Models\Category;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class CategoryController extends BaseController
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $categories = Category::orderBy('created_at','DESC')->get();
        return $this->success('Category Data fetched',$categories);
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

        Category::create([
            'name' => $request->name,
            'status' => $request->status
        ]);

        return $this->success('Category Added Successfully');
    }

    /**
     * Display the specified resource.
     */
    public function edit(string $id)
    {
        $category = Category::where('id',$id)->first();
        if(is_null($category)) {
           return $this->error('Category Not Found');
        }

        return $this->success('Edit Category Data',$category);

    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {

         $category = Category::where('id',$id)->first();
        if(is_null($category)) {
            return $this->error('Category Not Found');
        }

        $validator = Validator::make($request->all(),[
            'name' => 'required',
            'status' => 'required'
        ]);

        if($validator->fails()) {
            return $this->error($validator->errors());
        }

        $category->name   = $request->name;
        $category->status = $request->status;
        $category->save();

        return $this->success('Category Updated Successfully');

    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $category = Category::where('id',$id)->first();
        if(is_null($category)) {
            return $this->error('Category Not Found');
        }
        $category->delete();

        return $this->success('Category Deleted Succesfully');

    }
}
