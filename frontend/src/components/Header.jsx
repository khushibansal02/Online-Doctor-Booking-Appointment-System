import React from 'react'
import { assets } from '../assets/assets'

export const Header = () => {
  return (
    <div className="header" >
        {/* left side */}
        <div className='my-box'> 
            <p className='my-para'>
                Book Appointment <br /> With Trusted Doctors

             </p>
             <div className='my-group'>
                <img  className = 'chotu' src={assets.group_profiles}  />
                <p>Simply browse through our extensive list of thrusted doctors,<br className='img-hidden' />
                    schedule your appointment hassle- free
                </p>
             </div>
             <a href="#speciality" className='arrow '> 
                Book Appointment <img className = "arrow_left" src={assets.arrow_icon}  />
             </a>
             </div>

        {/* Right side */}

        <div className='tape'>

            <img className='header_image' src={assets.header_img}  />

        </div>

    </div>
  )
}

export default Header
