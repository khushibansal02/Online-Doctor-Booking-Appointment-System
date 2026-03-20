import React from 'react'
import { assets } from '../assets/assets'

export const About = () => {
  return (
    <div>
      <div className='about_div'>
        <p>ABOUT <span className='about_para '>US</span></p>
      </div>

      <div className='about_layout'>
        <img className='responsive-about' src={assets.about_image} alt="" />
        <div className='about_flex'>
          <p>Welcome to Prescripto , Your trusted Partner in Managing Your HealthCare Needs Conveniently And Efficiently
            At Prescripto, We Understand The Challenges Individuals Face When it Comes To Scheduling Doctor 
            Appointments And Managing Their Health Records</p>
          <p>Prescripto Is Committed To Excellence In HealthCare Technology. We Continuously Strive To Enhance Our
            Platform , Integrating The Latest Advancements To Improve User Experience And Deliver Superior Services.
            Whether You're Booking Your First Appointment or Managing Ongoing Care, Prescripto Is Here To Support You
            Every Step Of the Way </p>
          <b className='bold'>Our Vision</b>
          <p>Our Vision At Prescripto Is To create A Seamless HealthCare Experience For Every User. We Aim To Bridge The
            Gap Between Patients And HealthCare Providers, Making It Easier For You To Access The Care You Need, When 
            You Need it.
          </p>
        </div>
      </div>

      <div className='about-text'>
        <p>WHY <span className='about-next' >CHOOSE US </span></p>
      </div>

      <div className='flex-layout-about '>
        <div className='card-about'>
          <b>Efficiency</b>
          <p>Streamlined appointment scheduling that fits into your busy lifestyle</p>

        </div>
        <div className='card-about'>
          <b>Convenience:</b>
          <p>Access to network of trusted healthcare professionals in your area</p>
          
        </div>
        <div className='card-about'>
          <b>Personalization:</b>
          <p>Tailored recommendations and reminders to help you stay on top of your health </p>

        </div>
      </div>

    </div>
  )
}

export default About
