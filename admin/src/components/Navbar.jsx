import React, { useContext } from 'react'
import { AdminContext } from '../context/AdminContext'
import {assets} from '../assets/assets'
import {useNavigate}  from 'react-router-dom'

const Navbar = () => {

    const {aToken , setAToken } = useContext(AdminContext)
    const navigate = useNavigate()

    const logout = () => {
      navigate('/')
      aToken && setAToken('')
      aToken && localStorage.removeItem('aToken')
    }
  return (
    <div className='header_navbar'>
      <div className='inline-info'>
        <img className='box_navbar' src={assets.admin_logo} alt="" />
        <p className='admin_here'>{aToken ? 'Admin' : "Doctor"}</p>
      </div>
      <button onClick={logout} className='your-class-here'>Logout</button>
    </div>
  )
}


export default Navbar
