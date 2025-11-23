import React, { useEffect, useState } from 'react'
import Layout from '../../common/Layout'
import { Link, useParams } from 'react-router'
import Sidebar from '../../common/Sidebar'
import { adminToken, apiUrl } from '../../common/http'
import Loader from '../../common/loader'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'

const OrderDetail = () => {

    const [order, setOrder] = useState([]);
    const [loading, setLoading] = useState(false);
    const [items, setItems] = useState([]);
    const params = useParams();

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm();

    const fetchOrder = async () => {
            setLoading(true);
            const res = await fetch(`${apiUrl}/admin/order/${params.id}`,{
                method:'get',
                headers:{
                    'Content-Type' : 'application/json',
                    'Accept' : 'application/json',
                    'Authorization' : `Bearer ${adminToken()}`
                }
            }).then(response => response.json())
              .then(data => {
                 setLoading(false);
                if(data.status == true) {
                    setOrder(data.data);
                    setItems(data.data.items);
                    reset({
                        status: data.data.status,
                        payment_status: data.data.payment_status
                    })
                }
              })
    }

    const updateOrder = async (data) => {
         setLoading(true);
         const result = await fetch(`${apiUrl}/admin/update-order/${params.id}`,{
                method:'post',
                headers:{
                    'Content-Type' : 'application/json',
                    'Accept' : 'application/json',
                    'Authorization' : `Bearer ${adminToken()}`
                },
                body:JSON.stringify(data)
            }).then(response => response.json())
              .then(data => {
                 setLoading(false);
                if(data.status == true) {
                    toast.success(data.message);
                }else{
                    toast.error(data.message);
                }
              })
    }

    useEffect(() => {
      fetchOrder();
    },[]);

  return (
    <Layout>
        <div className="container">
            <div className="row custom-margin">
                <div className="d-flex justify-content-between mt-5 pb-3">
                    <h4 className="h4 pb-0 mb-0">
                    Order Details
                    </h4>
                    <Link to='/admin/orders' className='btn btn-primary'>Back</Link>
                </div>
                <div className="col-md-3">
                    <Sidebar />
                </div>
                <div className="col-md-9">
                    <div className="row">
                        <div className="col-md-9">
                            <div className="card shadow mb-5">
                                <div className="card-body p-4">
                                    {
                                        loading == true && <Loader />
                                    }
                                    {
                                        loading == false && 
                                     <div>
                                          <div className="row">
                                        <div className="col-md-4">
                                            <h4>Order ID: #{order.id}</h4>
                                             {
                                                order.status == 'pending' && <span className="badge bg-warning">Pending</span>
                                            }
                                            {
                                                order.status == 'shipped' && <span className="badge bg-primary">Shipped</span>
                                            }
                                            {
                                                order.status == 'cancelled' && <span className="badge bg-danger">Cancelled</span>
                                            }
                                            {
                                                order.status == 'delivered' && <span className="badge bg-success">Delivered</span>
                                            }
                                        </div>
                                        <div className="col-md-4">
                                            <div className="text-secondary">Date</div>
                                            <h4 className='pt-2'>{order.created_at}</h4>
                                        </div>
                                        <div className="col-md-4">
                                            <div className="text-secondary">Payment Status</div>
                                            <h4 className='pt-2'>{
                                                order.payment_status == 'paid' ? <span className="badge bg-success">Paid</span> : <span className="badge bg-danger">Not Paid</span>
                                            }</h4>
                                        </div>
                                    </div>
                                    <div className="row">
                                        <div className="col-md-4">
                                            <div className='py-5'>
                                               <strong>{order.name}</strong>
                                                <div>{order.email}</div>
                                                <div>{order.mobile}</div>
                                                <div>{order.address} {order.city} {order.state} {order.zip}</div>
                                            </div>
                                        </div>
                                        <div className="col-md-4">
                                            <div className="text-secondary pt-5">Payment Method</div>
                                            <p>
                                                {
                                                    order.payment_method == 'stripe' ? <span className='badge bg-success'>Stripe</span> : <span className='badge bg-warning'>COD</span>
                                                }
                                            </p>
                                        </div>
                                        
                                    </div>
                                    <div className="row pt-5">
                                    <h3 className="pb-2 "><strong>Items</strong></h3>
                                    {
                                        items && items.map(item => {
                                            return (
                                                <div key={item.id} className="row justify-content-end">
                                                    <div className="col-lg-12">
                                                        <div className="d-flex justify-content-between border-bottom pb-2 mb-2">
                                                            <div className="d-flex">
                                                                {
                                                                    item.product.image &&  <img width="70" className="me-3" src={`${item.product.image_url}`} alt="" />
                                                                }
                                                           
                                                            <div className="d-flex flex-column">
                                                                <div className="mb-2"><span>{item.name}</span></div>
                                                                <div><button className="btn btn-size">{item.size}</button></div>
                                                            </div>
                                                            </div>
                                                            <div className="d-flex">
                                                            <div>X {item.qty}</div>
                                                            <div className="ps-3">${item.price}</div>
                                                    </div>
                                                            </div>
                                                            </div>
                                                        </div>
                                            );
                                        })
                                    }
                                    
                                            <div className="row justify-content-end">
                                                <div className="col-lg-12">
                                                    <div className="d-flex  justify-content-between border-bottom pb-2 mb-2">
                                                        <div>Subtotal</div>
                                                        <div>${order.sub_total}</div>
                                                    </div>
                                                    <div className="d-flex  justify-content-between border-bottom pb-2 mb-2">
                                                        <div>Shipping</div>
                                                        <div>${order.shipping}</div>
                                                    </div>
                                                    <div className="d-flex  justify-content-between border-bottom pb-2 mb-2">
                                                        <div><strong>Grand Total</strong></div>
                                                        <div>${order.grand_total}</div>
                                                    </div>
                                                </div>
                                            </div>

                                    </div>
                                     </div>
                                    
                                     }
                                </div>
                            </div>
                        </div>
                        <div className="col-md-3">
                            <div className="card shadow">
                                <div className="card-body p-4">
                                    <form onSubmit={handleSubmit(updateOrder)}>
                                       <div className="mb-3">
                                        <label className='form-label' htmlFor="status">Status</label>
                                        <select {
                                            ...register('status',{
                                                required:true
                                            })
                                        } id="status" className='form-control'>
                                            <option value="pending">Pending</option>
                                            <option value="shipped">Shipped</option>
                                            <option value="cancelled">Canceled</option>
                                            <option value="delivered">Delivered</option>
                                        </select>
                                       </div>
                                       <div className="mb-3">
                                        <label className='form-label' htmlFor="payment-status">Payment Status</label>
                                        <select {
                                            ...register('payment_status',{
                                                required:true
                                            })
                                        } id="payment_status" className='form-control'>
                                            <option value="paid">Paid</option>
                                            <option value="not paid">Not Paid</option>
                                        </select>
                                       </div>
                                       <button type="submit" className='btn btn-primary'>Update</button>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </Layout>
  )
}

export default OrderDetail
