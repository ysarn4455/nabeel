import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";



import React from 'react'
import Navbar from "./Components/Navbar";

const App = () => {
  return (
    <BrowserRouter>
    
      <Routes>
        <Route path="/" element={<Home />} />


      </Routes>



    </BrowserRouter>


  )
}

export default App
