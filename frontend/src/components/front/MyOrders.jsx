import React, { useEffect, useState } from 'react'
import Layout from '../common/Layout'
import { Link } from 'react-router'
import UserSidebar from '../common/UserSidebar'
import { apiUrl, userToken } from '../common/http'
import Loader from '../common/loader'
import Nostate from '../common/Nostate'

const MyOrders = () => {

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchOrders = async () => {
          setLoading(true);
          const res = await fetch(`${apiUrl}/get-orders`,{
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
                  setOrders(data.data);
              }
            })
      }
  
      useEffect(() => {
         fetchOrders();
      },[]);

  return (
    <Layout>
        <div className="container">
            <div className="row custom-margin">
                <div className="d-flex justify-content-between mt-5 pb-3">
                    <h4 className="h4 pb-0 mb-0">
                    My Orders
                    </h4>
                    {/* <Link to='/' className='btn btn-primary'>Back</Link> */}
                </div>
                <div className="col-md-3">
                    <UserSidebar />
                </div>
                <div className="col-md-9">
                 <div className="card shadow">
            <div className="card-body p-4">
              {
                  loading == true && <Loader />
              }
              {
                  loading == false &&  orders.length == 0 && <Nostate />
              }
              {
                  loading == false && orders && orders.length > 0 &&

                  <table className='table table-striped'>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Customer</th>
                    <th>Email</th>
                    <th>Amount</th>
                    <th>Date</th>
                    <th>Payment</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {
                    orders && orders.map(item => {
                      return (
                          <tr key={item.id}>
                            <td>
                              <Link to ={`/order/detail/${item.id}`}>{item.id}</Link>
                            </td>
                            <td>{item.name}</td>
                            <td>{item.email}</td>
                            <td>{item.grand_total}</td>
                            <td>{item.created_at}</td>
                            <td>
                              {
                                item.payment_status == 'paid' ? <span className="badge bg-success">Paid</span> : <span className="badge bg-danger">Not Paid</span>
                              }
                            </td>
                            <td>
                              {
                                item.status == 'pending' && <span className="badge bg-warning">Pending</span>
                              }
                              {
                                item.status == 'shipped' && <span className="badge bg-primary">Shipped</span>
                              }
                              {
                                item.status == 'cancelled' && <span className="badge bg-danger">Cancelled</span>
                              }
                              {
                                item.status == 'delivered' && <span className="badge bg-success">Delivered</span>
                              }
                            </td>
                        </tr>
                      )
                    })
                  }
                  
                </tbody>
              </table>
              }
              
            </div>
           </div>   
                </div>
            </div>
        </div>
    </Layout>
  )
}

export default MyOrders
