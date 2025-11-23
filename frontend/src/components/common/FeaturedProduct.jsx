import React, { useEffect, useState } from 'react'
import ProductImg from '../../assets/images/five.jpg'
import { apiUrl } from './http'
import { Link } from 'react-router';

const FeaturedProduct = () => {

  const [featureProducts,setFetaureproduct] = useState([]);

  const featuredProducts = () => {
    fetch(apiUrl+'/get-featured-product',{
      method:'get',
      headers:{
        'Content-Type' : 'application/json',
        'Accept' : 'appliaction/json'
      }
    }).then(response => response.json())
      .then(data => {
        setFetaureproduct(data.data);
      })
  }

  useEffect(() => {
     featuredProducts();
  },[])

  return (
    <div>
      <section className="section-2 py-5">
             <div className="container">
               <div className="row mt-3 custom-margin">
                  <h2>Featured Products</h2>
                  {
                    featureProducts && featureProducts.length > 0 && featureProducts.map((product) => {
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
    </div>
  )
}

export default FeaturedProduct
