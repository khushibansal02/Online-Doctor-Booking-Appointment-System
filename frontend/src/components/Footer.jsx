import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className='footer-margin'>
      <div className='footer-layout'>
        {/* left */}
        <div>
          <img className='footer-img'src={assets.logo} alt="" />

        </div>
        {/* center */}
        <div>
          <p className='footer-center'>COMPANY</p>
          <ul className='footer-flex'>
            <li>HOME</li>
            <li>ABOUT</li>
            <li>CONTACT US</li>
            <li>PRIVACY POLICY</li>
          </ul>

        </div>
        {/* right */}
        <div>
          <p className='footer-center'>GET IN TOUCH</p>
          <ul className='footer-flex'>
            <li>+1-221-112-300</li>
            <li>khushi@gmail.com</li>
          </ul>

        </div>
      </div>
      <div>
        <hr />
        <p className='footer' >
          Copyright-2025-All Rights Reserved
        </p>
      </div>
    </div>
  )
}

export default Footer
