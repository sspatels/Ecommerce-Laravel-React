import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { useForm } from "react-hook-form"
import { apiUrl, userToken } from './common/http'
import { CartContext } from './context/Cart'
import { toast } from 'react-toastify'
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js';



const CheckoutForm = () => {

    const [paymentMethod, setPaymentMethod] = useState('cod');
    const {cartData,grandTotal,subTotal,shipping} = useContext(CartContext);
    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);
    const stripe = useStripe();
    const elements = useElements();
    const [paymentStatus, setPaymentStatus] = useState("");

    const {
        register,
        handleSubmit,
        reset,
        watch,
        formState: { errors },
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
      })

    const handlePaymentMethod = (e) => {
        setPaymentMethod(e.target.value);
    }

    const processOrder = async (data) => {
        setLoading(true);
        setPaymentStatus('');
        if(paymentMethod == 'cod') {
            saveOrder(data,'not paid');
        }else{
            // Fetch the client secret from the server
            const response = await fetch(`${apiUrl}/create-payment-intent`, {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'Authorization' : `Bearer ${userToken()}`
                    },
                    body: JSON.stringify({ amount: grandTotal()*100 }), 
            });

            const result = await response.json();

            if (!result.clientSecret) {
                setPaymentStatus("Unable to process payment. Please try again.");
                setLoading(false);
                return;
            }

            // Ensure Stripe and Elements are loaded
            if (!stripe || !elements) {
                setPaymentStatus("Stripe is not ready. Please try again later.");
                setLoading(false);
                return;
            }

            const clientSecret = result.clientSecret;
            const cardElement = elements.getElement(CardElement);

            const paymentResult = await stripe.confirmCardPayment(clientSecret, {
                payment_method: {
                    card: cardElement,
                    billing_details: {
                        name: data.name,
                        email: data.email,
                        address: {
                            line1: data.address,
                            city: data.city,
                            state: data.state,
                            postal_code: data.zip,
                        },
                    },
                },
            });

            if (paymentResult.error) {
                setPaymentStatus(`Payment failed: ${paymentResult.error.message}`);
            } else if (paymentResult.paymentIntent.status === "succeeded") {
                saveOrder(data,'paid');
                setPaymentStatus("Payment successful!");
            }

        }
    }

    const saveOrder = (formData, paymentStatus) => {
    const newFormData = {
        ...formData,
        grand_total: grandTotal(),
        sub_total: subTotal(),
        shipping: shipping(),
        discount: 0,
        payment_status: paymentStatus,
        payment_method: paymentMethod,
        status: 'pending',
        cart: cartData   
    };

    fetch(`${apiUrl}/save-order`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization': `Bearer ${userToken()}`
        },
        body: JSON.stringify(newFormData)  
    })
    .then(res => res.json())
    .then(data => {
        setLoading(false)
       if(data.status == true) {
        localStorage.removeItem('cart');
        navigate(`/order/confirmation/${data.data}`)
       }else{
        toast.error(data.message);
       }
    })
    .catch(err => console.error(err));
};

  return (
    <div className="container pb-5">
            <div className="row">
                <div className="col-md-12">
                   <nav aria-label="breadcrumb" className='py-4'>
                        <ol className="breadcrumb custom-margin">
                        <li className="breadcrumb-item"><Link to="/">Home</Link></li>
                        <li className="breadcrumb-item active" aria-current="page">Checkout</li>
                        </ol>
                    </nav>
                </div>
            </div>
            <form onSubmit={handleSubmit(processOrder)}>
                <div className="row custom-margin">
                    
                        <div className="col-md-7">
                            <h3 className='border-bottom pb-3 pt-3'><strong>Billing Details</strong></h3>
                            
                                <div className="row">
                                    <div className="col-md-6">
                                        <div className='mb-3'>
                                        <input {
                                            ...register('name',{
                                                required : "Name field is required"
                                            })
                                        } type="text" className={`form-control ${errors.name && 'is-invalid'}`} placeholder='Name' />
                                        {
                                            errors.name && <p className="invalid-feedback">{errors.name?.message}</p>
                                        }
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="mb-3">
                                            <input {
                                            ...register('email',{
                                                required : "Email field is required",
                                                pattern: {
                                                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                                    message: "Invalid email address"
                                                } 
                                            })
                                        }   type="text" className={`form-control ${errors.email && 'is-invalid'}`} placeholder='Email' />
                                            {
                                            errors.email && <p className="invalid-feedback">{errors.email?.message}</p>
                                        }
                                        </div>
                                    </div>
                                    <div className="mb-3">
                                        <textarea
                                            {...register('address')}
                                            className={`form-control ${errors.address ? 'is-invalid' : ''}`}
                                            rows={3}
                                            placeholder="Address"
                                        ></textarea>

                                        {errors.address && (
                                            <p className="invalid-feedback">{errors.address.message}</p>
                                        )}

                                    </div>
                                    <div className="col-md-6">
                                        <div className='mb-3'>
                                        <input {
                                            ...register('city',{
                                                required : "City field is required" 
                                            })
                                        } type="text" className={`form-control ${errors.city && 'is-invalid'}`} placeholder='City' />
                                        {
                                            errors.city && <p className="invalid-feedback">{errors.city?.message}</p>
                                        }
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="mb-3">
                                            <input {
                                            ...register('state',{
                                                required : "State field is required" 
                                            })
                                        } type="text" className={`form-control ${errors.state && 'is-invalid'}`} placeholder='State' />
                                        {
                                            errors.state && <p className="invalid-feedback">{errors.state?.message}</p>
                                        }
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className='mb-3'>
                                        <input {
                                            ...register('zip',{
                                                required : "Zip field is required" 
                                            })
                                        } type="text" className={`form-control ${errors.zip && 'is-invalid'}`} placeholder='Zip' />
                                        {
                                            errors.zip && <p className="invalid-feedback">{errors.zip?.message}</p>
                                        }
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="mb-3">
                                            <input {
                                            ...register('mobile',{
                                                required : "Mobile field is required" 
                                            })
                                        } type="text" className={`form-control ${errors.mobile && 'is-invalid'}`} placeholder='Mobile' />
                                        {
                                            errors.mobile && <p className="invalid-feedback">{errors.mobile?.message}</p>
                                        }
                                        </div>
                                    </div>
                                </div>

                        </div>
                        <div className="col-md-5">
                            <h3 className='border-bottom pb-3 pt-3'><strong>Items</strong></h3>
                            <table className="table">
                                <tbody>
                                    {
                                        cartData && cartData.map(item => {
                                            return (
                                                <tr key={item.id}>
                                                    <td width={100}>
                                                        <img src={item.image_url} alt="" width={80} />
                                                    </td>
                                                    <td>
                                                        <h4>{item.title}</h4>
                                                        <div className="d-flex align-items-center pt-3">
                                                            <span>${item.price}</span>
                                                            <div className='ps-3'>
                                                                {
                                                                    item.size && <button className="btn btn-size ">{item.size}</button>
                                                                }
                                                            </div>
                                                            <div className="ps-5">X {item.qty}</div>
                                                        </div>
                                                    </td>
                                                </tr>
                                                
                                            );
                                        })
                                    }
                                
                                </tbody>
                            </table>
                            
                                <div className="col-md-12">
                                    <div className="d-flex justify-content-between border-bottom pb-2">
                                        <div>SubTotal</div>
                                        <div>${subTotal()}</div>
                                    </div>
                                    <div className="d-flex justify-content-between border-bottom py-2">
                                        <div>Shipping</div>
                                        <div>${shipping()}</div>
                                    </div>
                                    <div className="d-flex justify-content-between border-bottom py-2">
                                        <div><strong>Grand Total</strong></div>
                                        <div>${grandTotal()}</div>
                                    </div>
                                </div>
                                <h3 className='border-bottom pb-3 pt-4'><strong>Payment Method</strong></h3>
                                <div className='pt-2'>
                                    <input type="radio" onClick={handlePaymentMethod} defaultChecked={paymentMethod == 'stripe'} value={'stripe'} />
                                    <label htmlFor="" className='form-label ps-2'>Stripe</label>
                                    <input type="radio" onClick={handlePaymentMethod} defaultChecked={paymentMethod == 'cod'} value={'cod'} className='ms-3' />
                                    <label htmlFor="" className='form-label ps-2'>Cod</label>
                                </div>
                                {
                                    paymentMethod == "stripe" && <div className='border p-3'>
                                                                    <CardElement />
                                                                </div>
                                }
                                <div className="d-flex py-3">
                                        <button disabled={loading} className='btn btn-primary'>
                                            {
                                                loading ? 'Please wait...' : 'Pay Now' 
                                            }
                                        </button>
                                </div>

                                {paymentStatus && <p className='alert alert-info mt-3'>{paymentStatus}</p>}
                                
                        </div>
                    
                </div>
            </form>

        </div>
  )
}

export default CheckoutForm
