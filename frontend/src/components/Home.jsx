import React from 'react'
import Layout from './common/Layout';
import Slider from './common/Slider'
import LatestProduct from './common/LatestProduct';
import FeaturedProduct from './common/FeaturedProduct';


const Home = () => {
  return (
   <>

    <Layout>

        <Slider />

        <LatestProduct />
        
        <FeaturedProduct />

    </Layout> 
      

   </>
  )
}

export default Home
