import React, { useContext } from 'react'
import Login from './pages/Login'
import { ToastContainer} from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";
import {AdminContext} from './context/AdminContext';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import { Route, Routes } from 'react-router-dom';
import AllAppointments from './pages/Admin/AllAppointments';
import AddDoctor from './pages/Admin/AddDoctor';
import DoctorList from './pages/Admin/DoctorList';
const App = () => {

  const {aToken} = useContext(AdminContext)

  // console.log("✅ aToken from context:", aToken);
// console.log("✅ localStorage token:", localStorage.getItem("aToken"));


  return aToken ? (
    <div className='like'>
       
      <ToastContainer/>
      <Navbar/>
      <div className='flex items-start'>
        <Sidebar/>
        <Routes>
          <Route path='/' element = {<></>} />
          
          <Route path='/all-appointments' element = {<AllAppointments/>} />
          <Route path='/add-doctor' element = {<AddDoctor/>} />
          <Route path='/doctor-list' element = {<DoctorList/>} />
        </Routes>
      </div>
    </div>
  ) : (
    <>
    <Login/>

    <ToastContainer/>
    </>
  )
  
}

export default App
