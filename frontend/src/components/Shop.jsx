import React, { useEffect, useState } from 'react'
import Layout from './common/Layout'
import ProductImg from '../assets/images/eight.jpg'
import { Link, useSearchParams } from 'react-router'
import { apiUrl } from './common/http'

const Shop = () => {

  const [searchParams, setSearchParams] = useSearchParams([]);
  const [Categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [products, setProducts] = useState([]);
  const [catChecked, setCatChecked] = useState(() => {
    const category = searchParams.get('category');
    return category ? category.split(',') : [];
  });
  const [brandChecked, setBrandChecked] = useState(() => {
    const brand = searchParams.get('brand');
    return brand ? brand.split(',') : [];
  });
  

  const fetchCategories = async () => {
     const res = await fetch(`${apiUrl}/get-category`,{
     method  : 'get',
     headers : {
      'Content-Type' : 'application/json',
      'Accept' : 'application/json'
     }
     }).then(response => response.json())
       .then(data => {
        if(data.status == true) {
          setCategories(data.data);
        }
       })
  }

  const fetchBrands = async () => {
    const result = await fetch(`${apiUrl}/get-brand`,{
      method  : 'get',
      headers : {
       'Content-Type' : 'application/json',
       'Accept' : 'application/json'
      }
    }).then(response => response.json())
      .then(data => {
        if(data.status == true) {
          setBrands(data.data);
        }
      })
  }

  const fetchProducts = async () => {

    let search = [];
    let params = '';

    if(catChecked.length > 0) {
      search.push(['category',catChecked]);
    }

    if(brandChecked.length > 0) {
      search.push(['brand',brandChecked]);
    }

    if(search.length > 0) {
      params = new URLSearchParams(search);
      setSearchParams(params);
    }else{
      setSearchParams([]);
    }


    const rest = await fetch(`${apiUrl}/get-products?${params.toString()}`,{
      method  : 'get',
      headers : {
        'Content-Type' : 'application/json',
        'Accept' : 'application/json'
      }
    }).then(response => response.json())
      .then(data => {
        if(data.status == true) {
          setProducts(data.data);
        }
      })
  }

  const handleCategory = (e) => {
    const {checked, value} = e.target;
    if(checked) {
      setCatChecked(pre => [...pre, value]);
    }else{
      setCatChecked(catChecked.filter(id => id != value))
    }
  }

  const handleBrand = (e) => {
    const {checked, value} = e.target;
    if(checked) {
      setBrandChecked(pre => [...pre, value]);
    }else{
      setBrandChecked(brandChecked.filter(id => id != value))
    }
  }


   
  useEffect(() => {
    fetchCategories(),
    fetchBrands(),
    fetchProducts()
  },[catChecked,brandChecked])

  return (
    <>
     <Layout>
      <div className="container">
          <nav aria-label="breadcrumb" className='py-4'>
            <ol className="breadcrumb custom-margin">
              <li className="breadcrumb-item"><Link href="/">Home</Link></li>
              <li className="breadcrumb-item active" aria-current="page">Shop</li>
            </ol>
          </nav>
          <div className="row custom-margin">
            <div className="col-md-3">
              <div className='card shadow border-0 mb-3'>
                  <div className="card-body p-4">
                     <h3 className='mb-3'>Categories</h3>
                     <ul>
                      {
                        Categories && Categories.length > 0 &&
                        Categories.map(category => {
                          return (
                            <li key={category.id} className='mb-2'>
                            <input type="checkbox" 
                            defaultChecked={searchParams.get('category') ? searchParams.get('category').includes(category.id) : false}
                             value={category.id} onClick={handleCategory} />
                            <label htmlFor="" className='ps-2'>{category.name}</label>
                          </li>
                          )
                        })
                      }
                      
                     </ul>
                  </div>
              </div>
              <div className='card shadow border-0 mb-3'>
                  <div className="card-body p-4">
                     <h3 className='mb-3'>Brands</h3>
                     <ul>
                      {
                        brands && brands.length > 0 && 
                        brands.map(brand => {
                          return (
                             <li key={brand.id} className='mb-2'>
                              <input type="checkbox"
                              defaultChecked={searchParams.get('brand') ? searchParams.get('brand').includes(brand.id) : false}
                              value={brand.id} onClick={handleBrand} />
                              <label htmlFor="" className='ps-2'>{brand.name}</label>
                            </li>
                          )
                        })
                      }
                     </ul>
                  </div>
              </div>
            </div>
            
            <div className="col-md-9 pb-5">
              <div className="row">
                {
                  products && products.length > 0 &&
                  products.map(product => {
                    return (
                        <div key={product.id} className="col-md-4 col-6">
                          <div className="product card border-0">
                            <div className="card-img">
                              <Link to={`/product/${product.id}`}>
                                <img src={product.image_url} alt="" />
                              </Link>
                            </div>
                            <div className="card-body pt-3">
                              <Link to={`/product/${product.id}`}>{product.title}</Link>
                              <div className="price">
                                  ${product.price} &nbsp; 
                                  {
                                    product.compare_price && <span className='text-decoration-line-through'>${product.compare_price}</span>
                                  }
                                  
                              </div>
                            </div>
                          </div>
                      </div>
                    )
                  })
                }
                
              </div>
            </div>
          </div>
      </div>
     </Layout>
    </>
  )
}

export default Shop
