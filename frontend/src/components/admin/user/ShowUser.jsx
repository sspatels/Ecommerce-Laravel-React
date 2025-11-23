import React, { useEffect, useState } from 'react'
import Layout from '../../common/Layout'
import { Link } from 'react-router'
import Sidebar from '../../common/Sidebar'
import Loader from '../../common/loader'
import Nostate from '../../common/Nostate'
import { adminToken, apiUrl } from '../../common/http'

const ShowUser = () => {

    const [loader, setLoader] = useState(false);
    const [users, SetUsers] = useState([]);

    const fetchUsers = async () => {
        setLoader(true);
        const res = await fetch(`${apiUrl}/admin/users`,{
            method:'get',
            headers:{
                'Content-Type' : 'application/json',
                'Accept' : 'application/json',
                'Authorization' : `Bearer ${adminToken()}`
            }
        }).then(response => response.json())
          .then(data => {
            setLoader(false);
            if(data.status == true) {
                SetUsers(data.data);
            }
          })
    }

    useEffect(() => {
        fetchUsers()
    },[]);

  return (
    <div>
      <Layout>
        <div className="container">
            <div className="row custom-margin">
                <div className="d-flex justify-content-between mt-5 pb-3">
                    <h4 className="h4 pb-0 mb-0">
                    Products
                    </h4>
                    {/* <Link to='/admin/product/create' className='btn btn-primary'>Create</Link> */}
                </div>
                <div className="col-md-3">
                    <Sidebar />
                </div>
                <div className="col-md-9">
                    <div className="card shadow">
                        <div className="card-body p-4">
                         { loader == true && <Loader />  }
                         {
                            loader == false && users.length == 0 && <Nostate text={'Users'} />
                         }
                         {
                            users && users.length > 0 &&
                            <table className='table table-hover'>
                                <thead>
                                    <tr>
                                        <td>ID</td>
                                        <td>Name</td>
                                        <td>Role</td>
                                        <td>Email</td>
                                        <td>Mobile</td>
                                        <td>Address</td>
                                        <td>State</td>
                                        <td>City</td>
                                    </tr>
                                </thead>
                                <tbody>
                                 {
                                    users.map((user) => {
                                        return (
                                            <tr>
                                                <td>{user.id}</td>
                                                <td>{user.name}</td>
                                                <td>{user.role}</td>
                                                <td>{user.email}</td>
                                                <td>{user.mobile}</td>
                                                <td>{user.address}</td>
                                                <td>{user.state}</td>
                                                <td>{user.city}</td>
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
    </div>
  )
}

export default ShowUser
