import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route,Routes } from 'react-router-dom'
import Home from './Pages/Home/Home'
import Header from './Component/Header/Header'
import Login from './Pages/login/Login'
import AllProduct from './Pages/AllProduct/AllProduct'

function App() {


  return (
    <>
  <Header/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/products' element={<AllProduct/>}/>
    </Routes>
    </>
  )
}

export default App
