import React, { useContext } from 'react'
import { AuthContext } from '../context/Auth'
import { Link } from 'react-router';

const UserSidebar = () => {
    const {logout} = useContext(AuthContext);
  return (
    <div className="card shadow mb-5 sidebar">
        <div className="card-body p-4">
            <ul>
            <li>
                <Link to="/account" >Account</Link>
            </li>
            <li>
                <Link to="/orders" >Orders</Link>
            </li>
            <li>
                <Link to="/admin/brand" >Change Password</Link>
            </li>
            <li>
                <a href="#" onClick={logout}>Logout</a>
            </li>
            </ul>
        </div>
    </div>
  )
}

export default UserSidebar
