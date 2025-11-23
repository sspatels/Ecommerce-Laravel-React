import React, { useEffect, useState } from 'react'
import ProductImg from '../../assets/images/eight.jpg'
import { apiUrl } from './http'
import { Link } from 'react-router';

const LatestProduct = () => {

  const [products, setProducts] = useState([]);

  const  latestProducts = async () => {
    await fetch(apiUrl+'/get-latest-product',{
      method:'get',
      headers:{
        'Content-Type' : 'application/json',
        'Accept' : 'application/json'
      }
    }).then(response => response.json())
      .then(data => {
        setProducts(data.data);
      })
  }

  useEffect(() => {
    latestProducts();
  },[]);

  return (
    <section className="section-2 pt-5">
       <div className="container">
         <div className="row mt-3 custom-margin">
            <h2>New Arrivals</h2>
            {
              products && products.length > 0 && products.map((product) => {
                return (
                  <div className="col-md-3 col-6">
                    <div className="product card border-0">
                      <div className="card-img">
                        <Link to={`/product/${product.id}`}>
                        <img src={product.image_url} alt="" />
                        </Link>
                      </div>
                      <div className="card-body pt-3">
                        <Link to={`/product/${product.id}`}>{product.title}</Link>
                        <div className="price">
                            ${product.price} &nbsp; {
                              product.compare_price && <span className='text-decoration-line-through'>${product.compare_price}</span>
                            } 
                        </div>
                      </div>
                    </div>
                </div>
                );
              })
            }
          
         </div>
       </div>
    </section>
  )
}

export default LatestProduct
