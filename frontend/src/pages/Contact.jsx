import React from 'react'
import { assets } from '../assets/assets'

const Contact = () => {
  return (
    <div>
      <div className='contact-style'>
        <p>CONTACT <span className='contact-us'>US</span></p>
      </div>

      <div className='section-contact'>

        <img className='responsive-contact' src={assets.contact_image} alt="" />

        <div className='flex-box-contact'>
          <p className='contact'>Our OFFICE</p>
          <p className='call'>54709 Willms Station <br />Suite 350, Washington, USA</p>
          {/* <p>54709 Willms Station <br />Suite 350, Washington, USA</p> */}
          <p className='call'>Tel: (415) 555‑0132 <br />Email:khushi@gmail.com</p>
          <p className='contact'>Careers at PRESCRIPTO</p>
          <p className='call'>Learn more about our teams and job openings</p>
          <button className='button-contact'>Explore Jobs</button>
        </div>
      </div>
      
    </div>
  )
}

export default Contact
