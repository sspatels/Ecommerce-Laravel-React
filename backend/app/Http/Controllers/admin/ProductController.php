<?php

namespace App\Http\Controllers\admin;

use App\Models\Product;
use App\Models\ProductImage;
use App\Models\ProductSize;
use App\Models\TempImage;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Intervention\Image\ImageManager;
use Intervention\Image\Drivers\Gd\Driver;
use Illuminate\Support\Facades\File;

class ProductController extends BaseController
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $products = Product::orderBy('created_at','DESC')->with(['product_images','product_sizes'])->get();
        return $this->success('product Data Fetched',$products);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(),[
            'title'       => 'required',
            'price'       => 'required',
            'category_id' => 'required',
            'sku'         => 'required',
            'status'      => 'required',
            'is_featured' => 'required'
        ]);

        if($validator->fails()) {
            return $this->error($validator->errors());
        }

        $product = Product::create([
            'title' => $request->title,
            'price' => $request->price,
            'compare_price' => $request->compare_price,
            'description'  => $request->description,
            'short_description' => $request->short_description,
            'image' => $request->image,
            'category_id' => $request->category_id,
            'brand_id' => $request->brand_id,
            'qty' => $request->qty,
            'sku' => $request->sku,
            'barcode' => $request->barcode,
            'status' => $request->status,
            'is_featured' => $request->is_featured
        ]);

        if(!empty($request->size)) {
            foreach($request->size as $sizeId) {
                $productSize = new ProductSize();
                $productSize->product_id = $product->id;
                $productSize->size_id = $sizeId;
                $productSize->save();
            }
        }



        // save the product images

        if(!empty($request->gallery)) {
            foreach($request->gallery as $key => $tempImageId) {
                $tempImage = TempImage::where('id', $tempImageId)->first();


                // Large Thumbnail
                $extArray = explode('.',$tempImage->name);
                $ext = end($extArray);
                $rand = rand(1000,10000);

                $imageName = $product->id.'-'.$rand.time().'.'.$ext;
                $manager = new ImageManager(Driver::class);
                $img = $manager->read(public_path('uploads/temp/'.$tempImage->name));
                $img->scaleDown(1200);
                $img->save(public_path('uploads/products/large/'.$imageName));

                // Small Thumbnail

                $manager = new ImageManager(Driver::class);
                $img = $manager->read(public_path('uploads/temp/'.$tempImage->name));
                $img->coverDown(400,460);
                $img->save(public_path('uploads/products/small/'.$imageName));

                $productImage = new ProductImage();
                $productImage->image = $imageName;
                $productImage->product_id = $product->id;
                $productImage->save();

                if($key == 0) {
                    $product->image = $imageName;
                    $product->save();
                }

            }
        }


        return $this->success('Product Inserted Successfully');

    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $product = Product::where('id',$id)->with(['product_images','product_sizes'])->first();

        $productSizes = $product->product_sizes()->pluck('size_id');

        if(is_null($product)) {
           return $this->error('Product Not Found');
        }
        // return $this->success('product data',$product);
        return response()->json([
            'status' => true,
            'data' => $product,
            'productSizes' => $productSizes
        ]);

    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {

        $product = Product::where('id',$id)->first();
        if(is_null($product)) {
            return $this->error('Product Not Found');
        }

         $validator = Validator::make($request->all(),[
            'title'       => 'required',
            'price'       => 'required',
            'category_id' => 'required',
            // 'sku'         => 'required|unique:products,sku,'.$id,
            'sku'         => 'required',
            'status'      => 'required',
            'is_featured' => 'required'
        ]);

        if($validator->fails()) {
            return $this->error($validator->errors());
        }

        
        $product->title = $request->title;
        $product->price = $request->price;
        $product->compare_price = $request->compare_price;
        $product->description = $request->description;
        $product->short_description = $request->short_description;
        $product->image = $request->image;
        $product->category_id = $request->category_id;
        $product->brand_id = $request->brand_id;
        $product->qty = $request->qty;
        $product->sku = $request->sku;
        $product->barcode = $request->barcode;
        $product->status = $request->status;
        $product->is_featured = $request->is_featured;
        $product->save();

        if(!empty($request->size)) {
            ProductSize::where('product_id',$product->id)->delete();
            foreach($request->size as $sizeId) {
                $productSize = new ProductSize();
                $productSize->product_id = $product->id;
                $productSize->size_id = $sizeId;
                $productSize->save();
            }
        }

        return $this->success('Product Upadetd Successfully');

    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $product = Product::with('product_images')->where('id',$id)->first();
        if(is_null($product)) {
            return $this->error('Product Not Found');
        }
        $product->delete();

        if($product->product_images()) {
            foreach($product->product_images() as $productImage) {
                File::delete(public_path('uploads/products/large/'.$productImage->image));
                File::delete(public_path('uploads/products/small/'.$productImage->image));
            }
        }

        return $this->success('Product Deleted Successfully');
    }

    public function saveProductImage(Request $request) {

        $validator = Validator::make($request->all(),[
            'image' => 'required|image|mimes:png,jpg,gif,jpeg'
        ]);

        if($validator->fails()) {
            return $this->error($validator->errors());
        }

        $image = $request->file('image');
        $imageName = ($request->product_id ?? 'temp').'-'.time().'.'.$image->extension();
        $tempPath = public_path('uploads/temp/'.$imageName);
        $image->move(public_path('uploads/temp'),$imageName);

        // Large Thumbnail
        $manager = new ImageManager(new Driver());
        $img = $manager->read($tempPath);
        $img->scaleDown(1200);
        $img->save(public_path('uploads/products/large/'.$imageName));

        // Small Thumbnail
        $manager = new ImageManager(new Driver());
        $img = $manager->read($tempPath);
        $img->coverDown(400,460);
        $img->save(public_path('uploads/products/small/'.$imageName));

        // Insert a record in product_images table
        $productImage = new ProductImage();
        $productImage->image = $imageName;
        $productImage->product_id = $request->product_id;
        $productImage->save();

        return $this->success('Temp Image Inserted Successfully',$productImage);

    }

    public function updateDefaultImage(Request $request) {

        $product = Product::where('id',$request->product_id)->first();
        $product->image = $request->image;
        $product->save();

        return $this->success('Product Default Image Changed Successfully');

    }

    public function deleteProductImage($id) {
        $productImage = ProductImage::find($id);
        
        if(is_null($productImage)) {
            return $this->error('Image Not Found');
        }

        File::delete(public_path('uploads/products/large/'.$productImage->image));
        File::delete(public_path('uploads/products/small/'.$productImage->image));

        $productImage->delete();

        return $this->success('Product Image Deleted Successfully');

    }

    


}
