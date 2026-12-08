import React from 'react'
import Navbar from "./components/Navbar"
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'
import Login from './pages/Login'
import Counter from './components/Counter'
import UserInput from './components/UserInput'
import DashBoard from './pages/DashBoard'
import About from './components/About'
import Students from './components/Students'
import Settings from './components/Settings'
import {Routes,Route} from 'react-router-dom'
import Crash from './pages/Crash'
import Register from './pages/Register'



const App = () => {
  
  return (
    <>
    <Navbar/>
    <div className="flex">
      <Sidebar/>
      
      <Routes>
        <Route path="/" element={<DashBoard/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/student" element={<Students/>}/>
        <Route path="/setting" element={<Settings/>}/>
        <Route path="/crash" element={<Crash/>}/>
        <Route path="/login" element={<Login/>}/> 
        <Route path="/register" element={<Register/>}/>
      </Routes>
    
      {/* <Counter/> */}
    </div>
    <Footer/>
    {/* <Login/> */}
    {/* <UserInput/> */}
    </>
  )
}

export default App