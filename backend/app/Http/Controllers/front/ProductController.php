<?php

namespace App\Http\Controllers\front;

use App\Http\Controllers\admin\BaseController;
use App\Http\Controllers\Controller;
use App\Models\Brand;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\Request;

class ProductController extends BaseController
{
    public function getProducts(Request $request) {
        $products = Product::orderBy('created_at','DESC')
                    ->where('status',1);
        
        // Filter Products by Category
        if(!empty($request->category)) {
            $catArray = explode(',',$request->category);
            $products = $products->whereIn('category_id',$catArray);
        }

        // Filter Products by Brand
        if(!empty($request->brand)) {
            $brandArray = explode(',',$request->brand);
            $products = $products->whereIn('brand_id',$brandArray);
        }
                   
        $products = $products->get();

        return $this->success('Product Data Fetched',$products);
    }

    public function latestProduct() {
        $products = Product::orderBy('created_at','DESC')->where('status',1)->limit(8)->get();
        return $this->success('Latest Product Data Fetched',$products);
    }

    public function featuredProduct() {
        $featuredProducts = Product::orderBy('created_at','DESC')->where('is_featured','yes')->limit(8)->get();
        return $this->success('Featured Product Data Fetched',$featuredProducts);
    }

    public function getCategories() {
        $categories = Category::orderBy('name','ASC')
                      ->where('status',1)
                      ->get();
        return $this->success('Category Data Fetched',$categories);
    }

    public function getBrands() {
        $brands = Brand::orderBy('name','ASC')
                  ->where('status',1)
                  ->get();
        return $this->success('Brand Data Fetched',$brands);
    }

    public function getproduct($id) {
        $product = Product::with('product_images','product_sizes.size')->where('id',$id)->first();
        if(is_null($product)) {
            return $this->error('Product Not Found!');
        }
        return $this->success('Product Data Fetched',$product);
    }

}
