import React from 'react'
import { specialityData } from '../assets/assets'
import { Link } from "react-router-dom";

const SpecialityMenu = () => {
  return (
    <div className = "special" id='speciality'>
        <h1 className='specialli'>Find by Speciality</h1>
        <p className='special_list'>Simply browse through our extension list of trusted doctors , schedule your appointment hassale-free</p>
        <div className='special_image'>
            {specialityData.map((item , index)=>(
                <Link onClick = {()=>scrollTo(0,0)} className = "linking" key={index} to = {`/doctors/${item.speciality}`}>
                    <img className = "my-one" src = {item.image} alt="" />
                    <p>{item.speciality}</p>
                </Link>
            )
                
            )}
        </div>
      
    </div>
  )
}

export default SpecialityMenu
