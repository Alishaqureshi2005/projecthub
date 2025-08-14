import React from 'react'
import { BrowserRouter } from 'react-router-dom'
import Header from './component/header'
import Navigator from './config/Navigator'
import Navbar from './component/navbar'
import Footer from './component/footer'

const App = () => {
  return (
    <BrowserRouter>
   <Header/> 
   <Navbar/>
       <Navigator/> 
      
       <Footer/>
    </BrowserRouter>
  )
}

export default App