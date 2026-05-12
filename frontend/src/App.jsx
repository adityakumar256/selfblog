
import React from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './components/Home';
import Login from './components/Login';
import Signup from './components/Signup';
import Newblog from "./components/Newblog"
import Allblog from "./components/Allblog"
import About from "./components/About"
function App() {
  return (
    <>
     <BrowserRouter>
    <Routes>

      <Route path="/" element={<Home/>}/>
      <Route path="/login" element={<Login/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="/signup"element={<Signup/>}/>
<Route path="/newblog" element={<Newblog/>}/>
<Route path="/all" element={<Allblog/>}/>
    </Routes>
    </BrowserRouter>
    
    </>
  )
}

export default App