import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './Doctor_Appointment_App/pages/home'
import Doctors from './Doctor_Appointment_App/pages/Doctors'
import Login from './Doctor_Appointment_App/pages/Login'
import About from './Doctor_Appointment_App/pages/about'
import Contact from './Doctor_Appointment_App/pages/Contact'
import Myprofile from './Doctor_Appointment_App/pages/Myprofile'
import MyAppointment from './Doctor_Appointment_App/pages/MyAppointment'
import Appointment from './Doctor_Appointment_App/pages/Appointment'
import Navbar from './Doctor_Appointment_App/components/Navbar'
import Footer from './Doctor_Appointment_App/components/Footer'

const App = () => {
  return (
    <div className='mx-4 sm:mx-[10%]'>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/doctors' element={<Doctors />} />
        <Route path='/doctors/:speciality' element={<Doctors />} />
        <Route path='/login' element={<Login />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/my-profile' element={<Myprofile />} />
        <Route path='/my-appointment' element={<MyAppointment />} />
        <Route path='/appointment/:docId' element={<Appointment />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App
