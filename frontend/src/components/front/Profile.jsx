import React, { useState } from 'react'
import Layout from '../common/Layout'
import { Link } from 'react-router';
import UserSidebar from '../common/UserSidebar';
import { useForm } from 'react-hook-form';
import { apiUrl, userToken } from '../common/http';
import { toast } from 'react-toastify';
import Loader from '../common/loader';
const Profile = () => {

    const [loading, setLoading] = useState(true);

    const {
        register,
        reset,
        setError,
        handleSubmit,
        formState:{errors},
    } = useForm({
        defaultValues: async () => {
            fetch(`${apiUrl}/get-profile-details`,{
                method:'get',
                headers:{
                    'Content-Type' : 'application/json',
                    'Accept' : 'application/json',
                    'Authorization' : `Bearer ${userToken()}`
                }
            }).then(response => response.json())
              .then(data => {
                setLoading(false);
                reset({
                    name : data.data.name,
                    email : data.data.email,
                    mobile : data.data.mobile,
                    address : data.data.address,
                    state : data.data.state,
                    city : data.data.city,
                    zip : data.data.zip
                })
              })
        }
    });
    

    const UpdateAccount = async (data) => {
         fetch(`${apiUrl}/update-profile`,{
            method:'post',
            headers:{
                'Content-Type' : 'appliaction/json',
                'Accept' : 'application/json',
                'Authorization' : `Bearer ${userToken()}`
            },
            body:JSON.stringify(data)
         }).then(response => response.json())
           .then(data => {
              if(data.status == true) {
                toast.success(data.message);
              }else{
                toast.error('Something went wrong');
              }
           }) 
    }

  return (
    <Layout>
        <div className="container">
            <div className="row custom-margin">
                <div className="d-flex justify-content-between mt-5 pb-3">
                    <h4 className="h4 pb-0 mb-0">
                    Account/Profile
                    </h4>
                    <Link to='/' className='btn btn-primary'>Back</Link>
                </div>
                <div className="col-md-3">
                    <UserSidebar />
                </div>
                <div className="col-md-9">
                    {
                        loading == true && <Loader/>
                    }
                    {
                        loading == false && 
                        <form onSubmit={handleSubmit(UpdateAccount)}>
                        <div className="card shadow">
                            <div className="card-body p-4">
                                <div className="row">
                                    <div className="col-md-6 mb-3">
                                        <label htmlFor="name" className='form-label'>Name</label>
                                        <input {...register('name',{
                                            required: 'Name field is required'
                                        })} type="text" id="name" placeholder='Enter Name' className={`form-control ${errors.name && 'is-invalid' }`} />
                                        {errors.name && <p className='text-danger'>{errors.name?.message}</p>}
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label htmlFor="email" className='form-label'>Email</label>
                                        <input {...register('email',{
                                            required: 'Email field is required',
                                           pattern: {
                                                value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                                                message: "Invalid email format"
                                            }
                                        })} type="text" id="email" placeholder='Enter Email' className={`form-control ${errors.email && 'is-invalid' }`} />
                                        {errors.email && <p className='text-danger'>{errors.email?.message}</p>}
                                    </div>
                                </div>

                                <div className="row">
                                    <div className="col-md-12 mb-3">
                                        <label htmlFor="address" className='form-label'>Address</label>
                                        <textarea {...register('address',{
                                            required:'Address field is required'
                                        })} type="text" placeholder='Address' className={`form-control ${errors.address && 'is-invalid' }`} ></textarea>
                                        {errors.address && <p className='text-danger'>{errors.address?.message}</p>}
                                    </div>
                                </div>

                                <div className="row">
                                <div className="col-md-6 mb-3">
                                        <label htmlFor="mobile" className='form-label'>Mobile</label>
                                        <input {...register('mobile',{
                                            required:'Mobile field is required'
                                        })} type="text" id="mobile" placeholder='Enter Mobile' className={`form-control ${errors.mobile && 'is-invalid' }`} />
                                        {errors.mobile && <p className='text-danger'>{errors.mobile?.message}</p>}
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label htmlFor="city" className='form-label'>City</label>
                                        <input {...register('city',{
                                            required:'City field is required'
                                        })} type="text" id="city" placeholder='Enter City' className={`form-control ${errors.city && 'is-invalid' }`} />
                                        {errors.city && <p className='text-danger'>{errors.city?.message}</p>}
                                    </div>
                                </div>
                                
                                <div className="row">
                                <div className="col-md-6 mb-3">
                                        <label htmlFor="state" className='form-label'>State</label>
                                        <input {...register('state',{
                                            required:'State field is required'
                                        })} type="text" id="state" placeholder='Enter State' className={`form-control ${errors.state && 'is-invalid' }`} />
                                        {errors.state && <p className='text-danger'>{errors.state?.message}</p>}
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label htmlFor="zip" className='form-label'>Zip</label>
                                        <input {...register('zip',{
                                            required:'Zip field is required'
                                        })} type="text" id="zip" placeholder='Enter Zip' className={`form-control ${errors.zip && 'is-invalid' }`} />
                                        {errors.zip && <p className='text-danger'>{errors.zip?.message}</p>}
                                    </div>
                                </div>
                            
                            </div>
                        </div>
                        <button className='btn btn-primary mt-4 mb-5'>Update</button>
                    </form>
                    }
                    
                </div>
            </div>
        </div>
    </Layout>
  )
}

export default Profile
