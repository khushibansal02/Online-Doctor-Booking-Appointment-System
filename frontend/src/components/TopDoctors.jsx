import React, { useContext } from 'react'

import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

const TopDoctors = () => {

  const navigate = useNavigate()
  const {doctors} = useContext(AppContext)
  return (
    <div className='doctor_top'>
      <h1 className='top_link'>Top Doctors To Book</h1>
      <p className='doctor_para'>Simply browse through our extensive list of thrusted doctors</p>
      <div className='doctors-grid'>
        {doctors.slice(0,10).map((item , index) =>(
            <div onClick={()=>{navigate(`/appointment/${item._id}`) ; scrollTo(0,0)}} className='doctor-card' key={index}>
                <img className='bg-blue-50' src={item.image} alt="" />
                <div className='bg'>
                    <div className='doctor-info '> 
                        <p></p> <p>Available</p>
                    </div>
                    <p className='doctor-text'>{item.name}</p>
                    <p className='doctor-text-2'>{item.speciality}</p>
                </div>
            </div>

        ))}
      </div>
      <button onClick={()=>{navigate('/doctors'); scrollTo(0,0)}} className='doctor-button'>more</button>
    </div>
  )
}

export default TopDoctors
