import React, { createContext, useState,useEffect } from 'react'
import axios from "axios"
export const CategoryContext=createContext();
function CategoryProvider({children}) {
    const [categories,setCategories]=useState([])
       const [loading,setLoading]=useState(false);
        const[error,setError]=useState(null);
    
     useEffect(()=>{
       setLoading(true);
       axios.get('https://api.escuelajs.co/api/v1/categories')
       .then((res)=>setCategories(res.data || []))
       .catch((error)=>setError(error.message || "Failed to fetch product"))
       .finally(()=>setLoading(false));
       console.log(categories)
    },[])
  return (
    <>
    <CategoryContext.Provider value={{loading,error,categories}}>
        {children}
    </CategoryContext.Provider>

    </>
  )
}

export default CategoryProvider