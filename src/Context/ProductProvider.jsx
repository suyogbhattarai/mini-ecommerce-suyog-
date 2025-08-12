import axios from 'axios';
import React, { createContext, useEffect, useState } from 'react'

export const ProductContext=createContext();

function ProductProvider({children}) {
    const [products,SetProducts]=useState([]);
    const [loading,setLoading]=useState(false);
    const[error,setError]=useState(null);

    useEffect(()=>{
       setLoading(true);
       axios.get('https://api.escuelajs.co/api/v1/products')
       .then((res)=>SetProducts(res.data || []))
       .catch((error)=>setError(error.message || "Failed to fetch product"))
       .finally(()=>setLoading(false));
    },[])

    const getProductById=(id)=>{
        return products.find((product)=>product.id===Number(id));
    }
  return (
    <>
    <ProductContext.Provider value={{products,loading,error,getProductById}}>
        {children}
    </ProductContext.Provider>
    </>
  )
}

export default ProductProvider