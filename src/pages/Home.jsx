import React, { Suspense, useEffect } from 'react'
import { useUser } from '../UserContext'; 
import { useState } from 'react';

const Home = () => {
  const [data, setdata] = useState([]);
     
     const {products,setProducts}=useUser();
    useEffect(()=>{
      console.log("Products in Home");
     console.log(products);
 
     products&&setdata(products.slice(0,10))
     console.log(data);
    },[products])    
   return (
     
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-4 md:w-[90vw]">
       {data.map((item) => (
         <div key={item.id} className="bg-white shadow-md rounded-lg overflow-hidden" loading="lazy">
             <Suspense fallback={<div>Loading Image...</div>}><img src={item.thumbnail} alt={item.title} className="w-full h-48 object-contain" loading="lazy" /></Suspense>
           <div className="p-4">
             <h2 className="text-lg font-semibold">{item.title}</h2>
             <p className="text-sm text-gray-600">{item.description}</p>
             <div className="mt-2 flex justify-between items-center">
               <span className="text-green-600 font-bold">${item.price}</span>
               <span className="text-yellow-500 text-sm">⭐ {item.rating}</span>
             </div>
             <div className="mt-2 text-xs text-gray-500">
               <p><strong>Brand:</strong> {item.brand}</p>
               <p><strong>Stock:</strong> {item.stock}</p>
               <p><strong>Category:</strong> {item.category}</p>
             </div>
             <div className="mt-2 flex flex-wrap gap-1">
               {item.tags.map((tag, idx) => (
                 <span key={idx} className="bg-gray-200 text-xs px-2 py-1 rounded-full">{tag}</span>
               ))}
             </div>
           </div>
         </div>
       ))}
     </div>
 
     
 
   )
}

export default Home