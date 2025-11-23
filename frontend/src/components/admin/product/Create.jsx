import React, { useEffect, useState, useRef, useMemo  } from 'react'
import { Link, useNavigate } from 'react-router'
import Sidebar from '../../common/Sidebar'
import Layout from '../../common/Layout'
import { useForm } from "react-hook-form"
import { adminToken, apiUrl } from '../../common/http'
import { toast } from 'react-toastify'
import JoditEditor from "jodit-pro-react";


const Create = ({ placeholder }) => {

   const navigate = useNavigate();

    const [disabled, setDisabled] = useState(false);

    const [categories, setCategories] = useState([]);

    const [brands, setBrands] = useState([]);

    const [sizes, setSizes] = useState([]);

    const [sizesChecked, setSizesChecked] = useState([]);

    const [gallery, setGallery] = useState([]);

    const [galleryImages, setGalleryImages] = useState([]);

    const editor = useRef(null);
	const [content, setContent] = useState('');

	const config = useMemo(() => ({
			readonly: false, 
			placeholder: placeholder || ''
		}),
		[placeholder]
	);

    const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm()

  const fetchCategories = async () => {
     const result = await fetch(`${apiUrl}/admin/categories`,{
        method:'get',
        headers:{
            'Content-type' : 'application/json',
            'Accept' : 'application/json',
            'Authorization' : `Bearer ${adminToken()}`
        }
     }).then(response => response.json())
       .then(data => {
          setCategories(data.data);
       }).catch(error => {
        console.error(error);
       })
  }

  const fetchBrands = async () => {
    const response = await fetch(`${apiUrl}/admin/brand`,{
        method:'get',
        headers:{
            'Content-Type' : 'application/json',
            'Accept' : 'application/json',
            'Authorization' : `Bearer ${adminToken()}`
        }
    }).then(response => response.json())
      .then(data => {
         setBrands(data.data);
      }).catch(error => {
        console.error(error)
      })
  }

  const fetchSizes = async () => {
        const size = await fetch(`${apiUrl}/admin/sizes`,{
            method:'get',
            headers:{
                'Accept' : 'application/json',
                'Authorization' : `Bearer ${adminToken()}`
            }
        }).then(response => response.json())
        .then(data => {
                setSizes(data.data);
        }).catch(error => {
            console.error(error);
        })
    }

  const handleFile = async (e) => {
    setDisabled(true);
    const formData = new FormData();
    const file = e.target.files[0];
    formData.append('image',file);

    const formHandle = await fetch(`${apiUrl}/admin/temp-images`,{
        method:'post',
        headers:{
            'Accept' : 'application/json',
            'Authorization' : `Bearer ${adminToken()}`
        },
        body:formData
    }).then(response => response.json())
      .then(data => {
       gallery.push(data.data.id);
       setGallery(gallery);
       galleryImages.push(data.data.image_url);
       setGalleryImages(galleryImages);
       setDisabled(false);
       e.target.value = '';
      })

  }

  const deleteImage = (image) => {
    const newGallery = galleryImages.filter(gallery => gallery != image);
    setGalleryImages(newGallery);
  }


    const createProduct = async (data) => {
      const formData = {...data, "gallery" : gallery, "description" : content}
        setDisabled(true);
      const r = await fetch(`${apiUrl}/admin/product`,{
        method:'post',
        headers:{
            'Content-Type' : 'application/json',
            'Accept' : 'application/json',
            'Authorization' : `Bearer ${adminToken()}`
        },
        body:JSON.stringify(formData)
      }).then(response => response.json())
        .then(data => {
            setDisabled(false);
            if(data.status == true) {
                navigate('/admin/product');
                toast.success(data.message);
            }else{
                toast.error('Something went wrong');
            }
        });
    }

    useEffect(() => {
      fetchCategories();
      fetchBrands();
      fetchSizes()
    },[]);

  return (
    <div>
      <Layout>
        <div className="container">
            <div className="row custom-margin">
                <div className="d-flex justify-content-between mt-5 pb-3">
                    <h4 className="h4 pb-0 mb-0">
                    Products/Create
                    </h4>
                    <Link to='/admin/product' className='btn btn-primary'>Back</Link>
                </div>
                <div className="col-md-3">
                    <Sidebar />
                </div>
                <div className="col-md-9">
                    <form onSubmit={handleSubmit(createProduct)}>
                        <div className="card shadow">
                            <div className="card-body p-4">
                            <div className="mb-3">
                                        <label htmlFor="" className='form-label'>Title</label>
                                        <input {...register('title',{
                                            required:'title field is required'
                                        })} type="text" className={`form-control ${errors.title && `is-invalid`}`} placeholder='title' />
                                        {
                                            errors.title && <p className="text-danger invalid-feedback">{errors.title?.message}</p>
                                        }
                                    </div>
                            <div className="row">
                                <div className="col-md-6">
                                    <div className="mb-3">
                                        <label htmlFor="" className='form-label'>Category</label>
                                        <select { ...register('category_id',{
                                            required: 'please select category'
                                        }) } className={`form-control ${errors.category_id && `is-invalid`}`}>
                                          <option value="">Select a Category</option>
                                          {
                                             categories && categories.length > 0 &&
                                             categories.map((category) => {
                                                return (
                                                    <option key={category.id} value={category.id}>{category.name}</option>
                                                )
                                             })
                                          }
                                          {
                                            errors.category_id && <p className="text-danger invalid-feedback">{errors.category_id?.message}</p>
                                          }
                                        </select>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="mb-3">
                                        <label htmlFor="" className='form-label'>Brand</label>
                                        <select {...register('brand_id')} className='form-control'>
                                          <option value="">Select a Brand</option>
                                          {
                                            brands && brands.length > 0 && 
                                            brands.map((brand) => {
                                                return (
                                                    <option key={brand.id} value={brand.id}>{brand.name}</option>
                                                )
                                            })
                                          }
                                        </select>
                                    </div>
                                </div>
                            </div>
                            <div className="mb-3">
                                <label htmlFor="" className='form-label'>Short Description</label>
                                <textarea {...register('short_description')} className='form-control' placeholder='Short Description' rows={3}></textarea>
                            </div>
                            <div className="mb-3">
                               <label htmlFor="" className='form-label'>Description</label>
                               <JoditEditor
                                    ref={editor}
                                    value={content}
                                    config={config}
                                    tabIndex={1} // tabIndex of textarea
                                    onBlur={newContent => setContent(newContent)} // preferred to use only this option to update the content for performance reasons
                                    onChange={newContent => {}}
                                />
                            </div>

                            <h3 className='py-3 border-bottom mb-3'>Pricing</h3>

                            <div className="row">
                                <div className="col-md-6">
                                    <div className="mb-3">
                                        <label htmlFor="" className='form-label'>Price</label>
                                        <input {...register('price',{
                                            required:'price field is required'
                                        })} type="text" className={`form-control ${errors.price && `is-invalid`}`} placeholder='Price' />
                                        {
                                            errors.price && <p className="text-danger invalid-feedback">{errors.price?.message}</p>
                                        }
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="mb-3">
                                        <label htmlFor="" className='form-label'>Discounted Price</label>
                                        <input {...register('compare_price')} type="text" className='form-control' placeholder='Discounted Price' />
                                    </div>
                                </div>
                            </div>

                            <h3 className='py-3 border-bottom mb-3'>Inventory</h3>

                            <div className="row">
                                <div className="col-md-6">
                                    <div className="mb-3">
                                        <label htmlFor="" className='form-label'>Sku</label>
                                        <input {...register('sku',{
                                            required:'sku field is required'
                                        })} type="text" className={`form-control ${errors.sku && `is-invalid`}`} placeholder='Sku' />
                                        {
                                            errors.sku && <p className="text-danger invalid-feedback">{errors.sku?.message}</p>
                                        }
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="mb-3">
                                        <label htmlFor="" className='form-label'>Barcode</label>
                                        <input {...register('barcode')} type="text" className='form-control' placeholder='Barcode' />
                                    </div>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col-md-6">
                                    <div className="mb-3">
                                        <label htmlFor="" className='form-label'>Qty</label>
                                        <input {...register('qty')} type="text" className='form-control' placeholder='Qty'/>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="mb-3">
                                            <label htmlFor="" className='form-label'>Status</label>
                                            <select { ...register('status',{
                                                required: 'please select status'
                                            }) } className={`form-control ${errors.status && `is-invalid`}`}>
                                                <option value="">Select Status</option>
                                                <option value="1">Active</option>
                                                <option value="0">Block</option>
                                            </select>
                                            {errors.status && <p className='text-danger invalid-feedback'>{errors.status?.message}</p>}
                                    </div>
                                </div>
                            </div>

                            <div className="mb-3">
                                    <label htmlFor="" className='form-label'>Featured</label>
                                    <select { ...register('is_featured',{
                                        required: 'please select featured'
                                    }) } className={`form-control ${errors.is_featured && `is-invalid`}`}>
                                        <option value="">Select Featured</option>
                                        <option value="yes">Yes</option>
                                        <option value="no">No</option>
                                    </select>
                                    {errors.is_featured && <p className='text-danger invalid-feedback'>{errors.is_featured?.message}</p>}
                            </div>

                            <h3 className='py-3 border-bottom mb-3'>Sizes</h3>

                            <div className="mb-3">
                                
                                {
                                    sizes && sizes.length > 0 &&
                                    sizes.map((size) => {
                                        return (
                                             <div className="form-check-inline ps-2" key={`size-${size.id}`}>
                                                <input {
                                                    ...register('size')
                                                } 
                                                checked={sizesChecked.includes(size.id)}
                                                onChange={(e) => {
                                                    if(e.target.checked) {
                                                       setSizesChecked([...sizesChecked,size.id])
                                                    }else{
                                                       setSizesChecked(sizesChecked.filter(sid => size.id != sid))
                                                    }
                                                }}
                                                className="form-check-input" type="checkbox" value={size.id} id={`size-${size.id}`} />
                                                <label className="form-check-label ps-2" htmlFor={`size-${size.id}`}>
                                                   {size.name}
                                                </label>
                                            </div>
                                           )
                                    })
                                }    
                            </div>

                            <h3 className='py-3 border-bottom mb-3'>Gallery</h3>

                            <div className="mb-3">
                                <label htmlFor="" className='form-label'>Image</label>
                                <input type="file" onChange={handleFile} className='form-control' />
                            </div>
                            <div className="mb-3">
                                <div className="row">
                                    {
                                        galleryImages && galleryImages.map((image,index) => {
                                            return (
                                              <div className="col-md-3" key={index}>
                                                <div className="card shadow">
                                                    <img src={image} alt="" className='w-100' />
                                                </div>
                                                <button type="button" className='btn btn-danger mt-3 w-100' onClick={() => deleteImage(image)}>Delete</button>
                                              </div>
                                            );
                                        }) 
                                    }
                                </div>
                            </div>
                            </div>
                        </div>
                        <button type='submit' disabled={disabled} className='btn btn-primary mt-3 mb-3'>Create</button>
                    </form>
                </div>
            </div>
        </div>
    </Layout>
    </div>
  )
}

export default Create
