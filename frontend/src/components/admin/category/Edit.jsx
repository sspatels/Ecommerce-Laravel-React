import React, { useState } from 'react'
import Layout from '../../common/Layout'
import Sidebar from '../../common/Sidebar'
import { useForm } from "react-hook-form"
import { Link, useNavigate, useParams } from 'react-router'
import { adminToken, apiUrl } from '../../common/http'
import { toast } from 'react-toastify'

const Edit = () => {

    const [disabled,setDisabled] = useState(false);
    const navigate = useNavigate();
    const param = useParams();

    const {
            register,
            handleSubmit,
            watch,
            reset,
            formState: { errors },
        } = useForm({
                   defaultValues: async () => {
                   const res = await fetch(`${apiUrl}/admin/categories/${param.id}/edit`,{
                         method:'get',
                         headers:{
                            'Content-type' : 'application/json',
                            'Accept' : 'application/json',
                            'Authorization' : `Bearer ${adminToken()}`
                         }
                   }).then(response => response.json())
                   .then(data => {
                     reset({
                        name : data.data.name,
                        status : data.data.status
                     })
                   })
                }
            })

        const updateCategory = async (data) => {
            setDisabled(true);
            await fetch(`${apiUrl}/admin/categories/${param.id}`,{
                method:'put',
                headers:{
                    'Content-type' : 'application/json',
                    'Accept' : 'application/json',
                    'Authorization' : `Bearer ${adminToken()}`
                },
                body:JSON.stringify(data)
            }).then(response => response.json())
            .then(data => {
                  setDisabled(false);
                if(data.status == true) {
                    navigate('/admin/category')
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
                    Categories/Edit
                    </h4>
                    <Link to='/admin/category' className='btn btn-primary'>Back</Link>
                </div>
                <div className="col-md-3">
                   <Sidebar />
                </div>
                <div className="col-md-9">
                    <form onSubmit={handleSubmit(updateCategory)}>
                        <div className="card shadow">
                            <div className="card-body p-4">
                            <div className="mb-3">
                                    <label htmlFor="" className='form-label'>Name</label>
                                    <input { ...register('name',{
                                        required: 'name field is required'
                                    }) } type="text" className={`form-control ${errors.name && `is-invalid`}`} placeholder='Name' />
                                    {errors.name && <p className='text-danger invalid-feedback'>{errors.name?.message}</p>}
                            </div>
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
                        <button type='submit' disabled={disabled} className='btn btn-primary mt-3'>Update</button>
                    </form>
                </div>
            </div>
        </div>
    </Layout>
  )
}

export default Edit
