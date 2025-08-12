import React, { useContext, useState } from 'react'
import { FaArrowRight } from "react-icons/fa";
import { CartContext } from '../../Context/CartProvider';
import { RxCross2 } from "react-icons/rx";

function Cart({isCart,setIsCart}) {
    const [arrowClick,setArrowClick]=useState(false)
    const {cart,removeFromCart}=useContext(CartContext)
    console
  return (
    <>
    <div className={`h-full overflow-scroll bg-[#eae6dd]/20 backdrop-blur-md w-[300px] transition-all border-l-1 border-gray-400 duration-300 ${isCart ? "right-0" : "-right-100"} text-black  fixed z-20 top-0 p-7 `}>
        <div className="flex justify-between items-center">
            <p>My cart(0)</p>
<FaArrowRight className='cursor-pointer' onClick={()=>setIsCart(false)} />

        </div>

        {cart.map((item)=>(<>
        <div className='relative'>
                    <div className='flex justify-between items-center w-40 my-5'>
             <img className='h-20' src={item.images} alt="" />
        </div>
       <div className="flex relative flex-col gap-2">
                <p>{item.title}</p>
       <p> Qty: {item.amount}</p> 

<hr />
       </div>
       <p className='absolute top-0 right-0 cursor-pointer' onClick={()=>removeFromCart(item.id)}><RxCross2 />
</p>
        </div>


        </>))}

    </div>
    </>
  )
}

export default Cart