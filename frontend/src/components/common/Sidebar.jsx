import React, { useContext } from 'react'
import { AdminAuthContext } from '../context/AdminAuth'
import { Link } from 'react-router'

const Sidebar = () => {
    const {logout} = useContext(AdminAuthContext)
  return (
    <div className="card shadow mb-5 sidebar">
                <div className="card-body p-4">
                  <ul>
                    <li>
                      <Link to="/admin/dashboard" >DashBoard</Link>
                    </li>
                    <li>
                      <Link to="/admin/category" >Categories</Link>
                    </li>
                    <li>
                      <Link to="/admin/brand" >Brands</Link>
                    </li>
                    <li>
                      <Link to="/admin/product" >Product</Link>
                    </li>
                    <li>
                      <Link to="/admin/orders">Orders</Link>
                    </li>
                    <li>
                      <a href="/admin/users">Users</a>
                    </li>
                    <li>
                      <a href="/admin/shipping">Shipping</a>
                    </li>
                    <li>
                      <a href="">Change Password</a>
                    </li>
                    <li>
                      <a href="#" onClick={logout}>Logout</a>
                    </li>
                  </ul>
                </div>
    </div>
  )
}

export default Sidebar
