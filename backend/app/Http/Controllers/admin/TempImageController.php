<?php

namespace App\Http\Controllers\admin;

use App\Models\TempImage;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Intervention\Image\ImageManager;
use Intervention\Image\Drivers\Gd\Driver;

class TempImageController extends BaseController
{
    public function store(Request $request) {

        $validator = Validator::make($request->all(),[
            'image' => 'required|image|mimes:png,jpg,gif,jpeg'
        ]);

        if($validator->fails()) {
            return $this->error($validator->errors());
        }

        $tempImage = new TempImage();
        $image = $request->file('image');
        $imageName = time().'.'.$image->extension();
        $image->move(public_path('uploads/temp'),$imageName);
        $tempImage->name = $imageName;
        $tempImage->save();

        $manager = new ImageManager(Driver::class);
        $img = $manager->read(public_path('uploads/temp/'.$imageName));
        $img->coverDown(400, 450);
        $img->save(public_path('uploads/temp/thumb/'.$imageName));

        return $this->success('Temp Image Inserted Successfully',$tempImage);


    }
    
}
