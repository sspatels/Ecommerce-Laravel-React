import React, { useContext, useEffect, useState } from 'react'
import Layout from './common/Layout'
import { Link, useParams } from 'react-router'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Thumbs, FreeMode, Navigation  } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';
import ProductImgOne from '../assets/images/three.jpg';
import ProductImgTwo from '../assets/images/four.jpg';
import ProductImgThree from '../assets/images/five.jpg';
import { Rating } from 'react-simple-star-rating';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import { apiUrl } from './common/http';
import { CartContext } from './context/Cart';
import { toast } from 'react-toastify';

const Product = () => {
    const [thumbsSwiper, setThumbsSwiper] = useState(null);
    const [rating, setRating] = useState(4);
    const [product, setProduct] = useState([]);
    const [productImages, setProductImages] = useState([]);
    const [productSizes, setProductSizes] = useState([]);
    const [sizeSelected, setSizeSelected] = useState(null);
    const params = useParams();
    const {addToCart} = useContext(CartContext);

    const fetchProduct = async () => {
        const res = await fetch(`${apiUrl}/get-product/${params.id}`,{
            method:'get',
            headers: {
                'Content-Type' : 'application/json',
                'Accept' : 'application/json'
            }
        }).then(response => response.json())
          .then(data => {
            if(data.status == true) {
                setProduct(data.data);
                setProductImages(data.data.product_images);
                setProductSizes(data.data.product_sizes);
            }
          })
    }

    const handleAddTOCart = () => {
       if(productSizes.length > 0) {
        if(sizeSelected == null) {
            toast.error("Please select a size");
        } else {
           addToCart(product,sizeSelected);
           toast.success("Product Successfully added to cart");
        }
       }else{
           addToCart(product,null);
       }
    }

    useEffect(() => {
      fetchProduct();
    },[]);

  return (
    
      <Layout>
        <div className="container product-detail">
            <div className="row">
                <div className="col-md-12">
                    <nav aria-label="breadcrumb" className='py-4'>
                        <ol className="breadcrumb custom-margin">
                        <li className="breadcrumb-item"><Link to="/">Home</Link></li>
                        <li className="breadcrumb-item" aria-current="page"><Link to="/shop">Shop</Link></li>
                        <li className="breadcrumb-item active" aria-current="page">Dummy Product Title</li>
                        </ol>
                    </nav>
                </div>
            </div>
            <div className="row custom-margin mb-5">
                <div className="col-md-5">
                    <div className="row">
                        <div className="col-2">
                            <Swiper
                                style={{
                                    '--swiper-navigation-color': '#000',
                                    '--swiper-pagination-color': '#000',
                                    }}
                                    onSwiper={setThumbsSwiper}
                                    loop={true}
                                    direction={`vertical`}
                                    spaceBetween={10}
                                    slidesPerView={6}
                                    freeMode={true}
                                    watchSlidesProgress={true}
                                    modules={[FreeMode, Navigation, Thumbs]}
                                    className="mySwiper mt-2"
                                >
                                {
                                    productImages && productImages.map(images => {
                                        return (
                                            <SwiperSlide>
                                            <div className='content'>
                                                <img 
                                                    src={images.image_url} 
                                                    alt="" 
                                                    height={100}
                                                    className='w-100' />
                                            </div>                                                                      
                                        </SwiperSlide>
                                        );
                                    })
                                }   
                                
                            </Swiper>
                        </div>
                        <div className="col-10">
                            <Swiper
                                style={{
                                '--swiper-navigation-color': '#000',
                                '--swiper-pagination-color': '#000',
                                }}
                                loop={true}
                                spaceBetween={0}
                                navigation={true}
                                thumbs={thumbsSwiper ? { swiper: thumbsSwiper } : undefined}
                                modules={[FreeMode, Navigation, Thumbs]}
                                className="mySwiper2"
                            >
                                
                               {
                                    productImages && productImages.map(images => {
                                        return (
                                            <SwiperSlide>
                                            <div className='content'>
                                                <img 
                                                    src={images.image_url} 
                                                    alt="" 
                                                    className='w-100' 
                                                />
                                            </div>                                                                      
                                        </SwiperSlide>
                                        );
                                    })
                                } 
                            </Swiper>
                        </div>
                    </div>
                </div>
                <div className="col-md-7">
                     <h2>{product.title}</h2>
                     <div className="d-flex">
                       <Rating size={20} readonly
                        initialValue={rating}
                        />
                        <span className='pt-1 ps-2'>10 Reviews</span>
                     </div>
                     <div className="price h3 py-3">
                        ${
                           product.price 
                        } &nbsp; 
                        {
                            product.compare_price &&  <span className='text-decoration-line-through'>$ {product.compare_price}</span>
                        }
                      
                     </div>
                     <div>
                        {
                            product.short_description
                        }
                     </div>
                     <div className='pt-3'>
                        <strong>Select Size</strong>
                        <div className="sizes pt-2">
                            {
                                productSizes && productSizes.map(productsize => {
                                    return (
                                       <button onClick={() => setSizeSelected(productsize.size.name)} 
                                       className={`btn btn-size me-2 ${sizeSelected == productsize.size.name ? 'active' : ''}`}>
                                        {productsize.size.name}</button>
                                    );
                                })
                            }
                        
                        </div>
                     </div>
                     <div className="add-to-cart my-4">
                        <button onClick={() => handleAddTOCart()} className='btn btn-primary text-uppercase'>Add to Cart</button>
                     </div>
                     <hr />
                     <div>
                        <strong>SKU: </strong>
                        { product.sku }
                     </div>
                </div>
            </div>
            <div className="col-md-12">
            <Tabs
            defaultActiveKey="description"
            id="uncontrolled-tab-example"
            className="mb-3 custom-margin"
            >
            <Tab eventKey="description" title="Description" className='custom-margin'>
                <div dangerouslySetInnerHTML={{ __html:product.description }}></div>
            </Tab>
            <Tab eventKey="profile" title="Reviews (10)" className='custom-margin'>
                Tab content for Reviews
            </Tab>
            </Tabs>
            </div>
        </div>
      </Layout>
    
  )
}

export default Product
