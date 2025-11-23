import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import { ToastContainer, toast } from 'react-toastify';
import Home from './components/Home'
import Shop from './components/Shop'
import Product from './components/Product'
import Cart from './components/Cart'
import Checkout from './components/Checkout'
import Login from './components/admin/Login'
import Dashboard from './components/admin/Dashboard';
import { AdminRequireAuth } from './components/admin/AdminRequireAuth';
import {default as ShowCategories} from './components/admin/category/Show';
import {default as CreateCategories} from './components/admin/category/Create';
import {default as EditCategories} from './components/admin/category/Edit';
import {default as ShowBrand} from './components/admin/brand/Show';
import {default as CreateBrand} from './components/admin/brand/Create';
import {default as EditBrand} from './components/admin/brand/Edit';
import {default as  ShowProduct} from './components/admin/product/Show';
import {default as  CreateProduct} from './components/admin/product/Create';
import {default as EditProduct} from './components/admin/product/Edit';
import Register from './components/Register';
import {default as UserLogin} from './components/Login';
import { RequireAuth } from './components/RequireAuth';
import Confirmation from './components/Confirmation';
import ShowOrders from './components/admin/orders/ShowOrders';
import OrderDetail from './components/admin/orders/OrderDetail';
import MyOrders from './components/front/MyOrders';
import {default as UserOderDetail} from './components/front/OderDetail';
import Profile from './components/front/Profile';
import ShowUser from './components/admin/user/ShowUser';
import Shipping from './components/admin/shipping/Shipping';

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:id" element={<Product />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/account/register" element={<Register />} />
          <Route path="/account/login" element={<UserLogin />} />
          <Route path="/account" element={
            <RequireAuth>
               <Profile />
            </RequireAuth>
            } />
             <Route path="/checkout" element={
              <RequireAuth>
                <Checkout />
              </RequireAuth>
              } />
              <Route path="/order/confirmation/:id" element={
              <RequireAuth>
                <Confirmation />
              </RequireAuth>
              } /> 

              <Route path="/orders" element={
              <RequireAuth>
                <MyOrders />
              </RequireAuth>
              } /> 

              <Route path="/order/detail/:id" element={
              <RequireAuth>
                <UserOderDetail />
              </RequireAuth>
              } /> 

          <Route path="/admin/login" element={<Login />} />
          
          <Route
              path="/admin/dashboard"
              element={
                <AdminRequireAuth>
                  <Dashboard />
                </AdminRequireAuth>
              }
            />

            <Route
              path="/admin/category"
              element={
                <AdminRequireAuth>
                  <ShowCategories />
                </AdminRequireAuth>
              }
            />

            <Route
              path="/admin/category/create"
              element={
                <AdminRequireAuth>
                  <CreateCategories />
                </AdminRequireAuth>
              }
            />

            <Route
              path="/admin/category/edit/:id"
              element={
                <AdminRequireAuth>
                  <EditCategories />
                </AdminRequireAuth>
              }
            />

            <Route
              path="/admin/brand"
              element={
                <AdminRequireAuth>
                  <ShowBrand />
                </AdminRequireAuth>
              }
            />

            <Route
              path="/admin/brand/create"
              element={
                <AdminRequireAuth>
                  <CreateBrand />
                </AdminRequireAuth>
              }
            />

            <Route
              path="/admin/brand/edit/:id"
              element={
                <AdminRequireAuth>
                  <EditBrand />
                </AdminRequireAuth>
              }
            />

            <Route path="/admin/product" element={
              <AdminRequireAuth>
                <ShowProduct />
              </AdminRequireAuth>
            } />

            <Route path="/admin/product/create" element={
              <AdminRequireAuth>
                <CreateProduct />
              </AdminRequireAuth>
            } />

            <Route path="/admin/product/edit/:id" element={
              <AdminRequireAuth>
                <EditProduct />
              </AdminRequireAuth>
            } />

            <Route path="/admin/orders" element={
              <AdminRequireAuth>
                <ShowOrders />
              </AdminRequireAuth>
            } />

            <Route path="/admin/order/:id" element={
              <AdminRequireAuth>
                <OrderDetail />
              </AdminRequireAuth>
            } />

            <Route path="/admin/users" element={
              <AdminRequireAuth>
                <ShowUser />
              </AdminRequireAuth>
            } />

            <Route path="/admin/shipping" element={
              <AdminRequireAuth>
                <Shipping />
              </AdminRequireAuth>
            } />


        </Routes>
      </BrowserRouter>
      <ToastContainer />
    </>
  )
}

export default App
