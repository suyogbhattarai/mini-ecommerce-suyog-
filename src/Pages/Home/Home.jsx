import React, { useContext } from 'react'
import { ProductContext } from '../../Context/ProductProvider';
import Slider from "../../Component/Hero Section/Slider"
import Product from '../../Component/Product/Product';

function Home() {
      const {loading,error,products,getProductByID}=useContext(ProductContext)
      
      console.log("products ff",products)
   if (loading) {
    return <p className="mt-40 text-center mt-10">Loading...</p>;
  }

  // Show error state
  if (error) {
    return <p className=" mt-40 text-center mt-10 text-red-500">Error: {error}</p>;
  }
const clothes = products.filter(
  (product) => product.category?.name === "Shoes" 
);
  return (
<>
<main className=' mx-10 my-10 mt-30'>
<Slider/>
<section id="clothing" className='my-10'>
  <div className="flex items-center gap-3">
    <div className="bg-[#2D336B] w-3 h-7 rounded-sm"></div>
     <h1 className='text-2xl '>Shoes</h1>
  </div>
 
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-[30px] mt-10">
{clothes.map((product)=>{return <Product product={product} key={product.id}/>})}
</div>
</section>
</main>
</>  )
}

export default Home