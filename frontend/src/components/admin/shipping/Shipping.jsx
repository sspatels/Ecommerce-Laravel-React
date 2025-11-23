import React from 'react'
import Layout from '../../common/Layout'
import { Link } from 'react-router'
import Sidebar from '../../common/Sidebar'
import { useForm } from 'react-hook-form'
import { adminToken, apiUrl } from '../../common/http'
import { toast } from 'react-toastify'

const Shipping = () => {

    const {
            register,
            handleSubmit,
            reset,
            watch,
            formState: { errors },
        } = useForm({
            defaultValues: async () => {
                fetch(`${apiUrl}/admin/get-shipping`,{
                    method:'get',
                    headers:{
                        'Content-Type' : 'application/json',
                        'Accept' : 'application/json',
                        'Authorization' : `Bearer ${adminToken()}`
                    }
                }).then(response => response.json())
                  .then(data => {
                    if(data.status == true) {
                      reset({
                        shipping_charge: data.data.shipping_charge
                    });
                    }
                  })
            }
        });

        const saveShippingCharge =  async (data) => {
            const res = await fetch(`${apiUrl}/admin/save-shipping`,{
                method:'post',
                headers:{
                    'Content-Type' : 'application/json',
                    'Accept' : 'application/json',
                    'Authorization' : `Bearer ${adminToken()}`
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
         <div className="conatiner">
            <div className="row custom-margin">
                <div className="d-flex justify-content-between mt-5 pb-3">
                    <h4 className="h4 pb-0 mb-0">
                    Shipping Charge
                    </h4>
                    {/* <Link to='/admin/category' className='btn btn-primary'>Back</Link> */}
                </div>
                <div className="col-md-3">
                    <Sidebar />
                </div>
                <div className="col-md-9">
                    <form onSubmit={handleSubmit(saveShippingCharge)}>
                        <div className="card shadow">
                            <div className="card-body p-4">
                                <div className="mb-3">
                                        <label htmlFor="" className='form-label'>Shipping Charge</label>
                                        <input { ...register('shipping_charge',{
                                            required: 'Shipping Charge field is required'
                                        }) } type="text" className={`form-control ${errors.shipping_charge && `is-invalid`}`} placeholder='Shipping Charge' />
                                        {errors.shipping_charge && <p className='text-danger invalid-feedback'>{errors.shipping_charge?.message}</p>}
                                </div>
                            </div>
                        </div>
                        <button type='submit' className='btn btn-primary mt-3'>Save</button>
                    </form>
                </div>
            </div>
         </div>
      </Layout>
  )
}

export default Shipping
