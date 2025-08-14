import React from 'react'
import { Route, Routes } from 'react-router-dom'
import { Cart, Home, Productdetail, Productl2, Productlist } from '../page'

const Navigator = () => {
  return (
    
    <Routes>
      
        <Route path="/" element={<Home/>} />
         <Route path="/Productdetail" element={<Productdetail/>} />
          <Route path="/Productlist" element={<Productlist/>} />
          <Route path="/Productl2" element={<Productl2/>} />
           <Route path="/Cart" element={<Cart/>} />
           

    </Routes>
  )
}

export default Navigator