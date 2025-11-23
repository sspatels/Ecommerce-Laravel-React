import React, { useContext } from 'react'
import Layout from './common/Layout'
import { useForm } from "react-hook-form"
import { useNavigate } from 'react-router'
import { apiUrl } from './common/http'
import { toast } from 'react-toastify'
import { AuthContext } from './context/Auth'

const Login = () => {

    const {login} = useContext(AuthContext)

    const {
            register,
            handleSubmit,
            watch,
            formState: { errors },
        } = useForm();
    
        const navigate = useNavigate();
    
        const formSubmit = async (data) => {
            
            const res = await fetch(`${apiUrl}/login`,{
              method:'post',
              headers:{
                'Content-type' : 'application/json'
              },
              body:JSON.stringify(data)
            }).then(response => response.json())
            .then(data => {
              if(data.status == true) {
                 const userInfo = {
                  token : data.token,
                  id    : data.id,
                  name  : data.name
                 }
        
                 localStorage.setItem('userInfo',JSON.stringify(userInfo));
                 login(userInfo);
                 navigate('/account');
        
              }else{
                Object.keys(data.error).forEach((key) => {
                  toast.error(data.error[key][0]);
                });
              }
            })
        
          }

  return (
    <Layout>
        <div className="container d-flex justify-content-center py-5">
            <div className="card shadow border-0 login">
                <form onSubmit={handleSubmit(formSubmit)}>
                    <div className="card-body p-4">
                    <h3 className='border-bottom pb-2 mb-3'>Login</h3>
                    <div className="mb-3">
                        <label htmlFor="" className='form-label'>Email</label>
                        <input {...register('email',{
                        required:"email field is required",
                        pattern: {
                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                            message: "Invalid email address"
                        } 
                        })} type="text" className={`form-control ${errors.email && 'is-invalid'}` } placeholder='Email' />
                        {errors.email && <p className='invalid-feedback'>{errors.email?.message}</p>}
                    </div>
                    <div className="mb-3">
                        <label htmlFor="" className='form-label'>Password</label>
                        <input {...register('password',{
                        required:"password field is required"
                        })} type="password" className={`form-control ${errors.password && 'is-invalid'}`} placeholder='Password' />
                        {errors.password && <p className='invalid-feedback'>{errors.password?.message}</p>}
                    </div>
                    <button className="btn btn-secondary w-100">Login</button>
                    <div className="d-flex justify-content-center pt-4 pb-2">
                        Don't have an Account?&nbsp; <a href='/account/register'>Register</a>
                    </div>
                    </div>
                </form>
            </div>
        </div>
    </Layout>
  )
}

export default Login
