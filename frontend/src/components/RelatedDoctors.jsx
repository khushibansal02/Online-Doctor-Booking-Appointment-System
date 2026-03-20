import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext'
import { useNavigate } from 'react-router-dom'

const RelatedDoctors = ({speciality , docId}) => {

    const {doctors} = useContext(AppContext)
    const navigate = useNavigate()

    const [relDoc , setRelDocs] = useState([]) 

    useEffect(() =>{
        if (doctors.length > 0 && speciality) {
            const doctorsData = doctors.filter((doc) => doc.speciality === speciality && doc._id !== docId)    
            setRelDocs(doctorsData)
         }
    } , [doctors, speciality, docId])



  return (
    <div className='doctor_top'>
      <h1 className='top_link'>Top Doctors To Book</h1>
      <p className='doctor_para'>Simply browse through our extensive list of thrusted doctors</p>
      <div className='doctors-grid'>
        {relDoc.slice(0,5).map((item , index) =>(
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

export default RelatedDoctors
