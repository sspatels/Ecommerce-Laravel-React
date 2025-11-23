import React, { useEffect, useState } from 'react'
import Layout from './common/Layout'
import { apiUrl, userToken } from './common/http';
import { Link, useParams } from 'react-router';
import { toast } from 'react-toastify';

const Confirmation = () => {

    const [order, setOrder] = useState([]);
    const [loading, setLoading] = useState(true);
    const params = useParams();

    const fetchOrder = () => {
        fetch(`${apiUrl}/get-order-details/${params.id}`,{
            method:'get',
            headers:{
                'Content-Type' : 'application/json',
                'Accept' : 'application/json',
                'Authorization' : `Bearer ${userToken()}` 
            }
        }).then(response => response.json())
          .then(data => {
            setLoading(false);
            if(data.status == true) {
                setOrder(data.data);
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
        <div className="container py-5">
            {
                loading == true && <div className="text-center py-5">
                    <div className="spinner-border" role="status">
                        <span className="visually-hidden">
                            Loading...
                        </span>
                    </div>
                </div>
            }
            { 
              loading == false && order &&
              <div>
                <div className="row">
                    <h1 className='text-center fw-bold text-success'>Thank you!</h1>
                    <p className='text-muted text-center'>Your order has been successfully placed</p>
                </div>
                <div className="card-shadow">
                    <div className="card-body custom-margin">
                        <h3 className="fw-bold">Order Summary</h3>
                        <hr />
                        <div className="row ">
                            <div className="col-6">
                                <p><strong>Order ID: </strong> #{order.id}</p>
                                <p><strong>Date: </strong>{order.created_at}</p>
                                <p><strong>Status: </strong>
                                {
                                    order.status == 'pending' && <span className='badge bg-warning'>Pending</span>
                                }
                                {
                                    order.status == 'shipped' && <span className='badge bg-primary'>Shipped</span>
                                }
                                {
                                    order.status == 'delivered' && <span className='badge bg-success'>Delivered</span>
                                }
                                {
                                    order.status == 'cancelled' && <span className='badge bg-danger'>Cancelled</span>
                                }
                                </p>
                                <p><strong>Payment Method: </strong> 
                                    {
                                        order.payment_method == 'stripe' ? <span className='badge bg-success'>Stripe</span> : <span className='badge bg-warning'>COD</span>
                                    }
                                </p>
                            </div>
                            <div className="col-6">
                                <p><strong>Customer: </strong> {order.name}</p>
                                <p><strong>Address: </strong> {order.address}, {order.city}, {order.state}, {order.zip}</p>
                                <p><strong>Contact: </strong> {order.mobile}</p>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-12">
                                <table className='table-stripped table-bordered table'>
                                <thead className='table-light'>
                                    <tr>
                                        <td>Item</td>
                                        <td>Quantity</td>
                                        <td width={150}>Price</td>
                                        <td width={150}>Total</td>
                                    </tr>
                                    </thead>
                                    <tbody>
                                        {
                                            order.items && order.items.map(item => {
                                                return (
                                                <tr>
                                                        <td>{item.name}</td>
                                                        <td>{item.qty}</td>
                                                        <td>${item.price}</td>
                                                        <td>${item.unit_price}</td>
                                                    </tr>
                                                )
                                            })
                                        }
                                    
                                    </tbody>
                                    <tfoot>
                                        <tr>
                                        <td className='text-end' colSpan={3}>Subtotal</td>
                                        <td>${order.sub_total}</td>
                                        </tr>
                                        <tr>
                                        <td className='text-end' colSpan={3}>Shipping</td>
                                        <td>${order.shipping}</td>
                                        </tr>
                                        <tr>
                                        <td className='text-end' colSpan={3}>Grand Total</td>
                                        <td>${order.grand_total}</td>
                                        </tr> 
                                    </tfoot>
                                </table>
                            </div>
                            <div className="text-center">
                                <button className='btn btn-primary'>View Order Details</button>
                                <Link to={'/'} className='btn btn-outline-secondary ms-2'>Continue Shopping</Link>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
            }
            {
                loading == false && !order &&
                <div className="row">
                    <h1 className='text-center fw-bold text-muted'>Order Not Found</h1>
                </div>
            }
            
        </div>
    </Layout>
  )
}

export default Confirmation
