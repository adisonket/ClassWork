import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './component/Header'
import Home from './component/Home'
import About from './component/About'
import Contact from './component/Contact'
import Service from './component/Service'
import Logo from './assets/react.svg'

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Header/>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/about" element={<About img={Logo} title="React"/>} />
          <Route path="/contact" element={<Contact/>} />
          <Route path="/service" element={<Service/>} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App;