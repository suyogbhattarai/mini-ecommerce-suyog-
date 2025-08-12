import React, { useContext } from 'react'
import { BsFillCartPlusFill } from "react-icons/bs";
import { CartContext } from '../../Context/CartProvider';


function Product({product}) {
const {addToCart}=useContext(CartContext)
const {id,title,images,category,price}=product;
console.log("product 777",product);
  return (
    <> 
    <div className='border-1 border-gray-400 p-4 rounded-sm group cursor-pointer relative overflow-hidden'>
          <div className="bg-black/3 backdrop-blur-2xl rounded-lg overflow-hidden relative group h-[300px] mb-4 transition duration-300 ">
<div className='w-full h-full flex justify-center items-center'>
  <div className='w-[200px] flex justify-center items-center'> 
    <img className='max-h-[160px] group-hover:scale-110 transition duration-300' src={images} alt="" />
  </div>
</div>
<div className="absolute top-0 -right-10 bg-[#2D336B] p-2 rounded-lb-md cursor-pointer group-hover:right-0 transition-all duration-300">
<BsFillCartPlusFill onClick={()=>addToCart(product,id)} color='white' size={20}/>

</div>

          </div>
          <div className="absolute  left-0 -bottom-20 flex justify-center bg-[#2D336B] w-full text-white p-2 group-hover:bottom-0 transition-all duration-300 cursor-pointer ">
  Buy Now
</div> 
<div className='flex flex-col gap-2'>
  <p className='text-sm font-light'>{category.name}</p>

  <p>{title}</p>
  <p>$ {price}</p>
</div>
    </div>
    </>
  )
}

export default Product