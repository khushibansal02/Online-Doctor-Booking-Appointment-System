import React from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'

const Banner = () => {

    const navigate = useNavigate()
  return (
    <div className='banner-left'>
      {/* left side */}
      <div className='banner-div'>
        <div className='banner-text'>
            <p>Book Appointment</p>
           <p className='ban'>With 100+ Trusted Doctors</p>
        </div>
        <button onClick={()=>{navigate('/login') ;scrollTo(0,0)}} className='banner-btn'>Create Button</button>
      </div>
      <div className='banner-right'>
        <img  className = 'banner-image' src={assets.appointment_img} alt="" />
      </div>
    </div>
  )
}

export default Banner
