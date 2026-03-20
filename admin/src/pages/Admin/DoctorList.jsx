import React from 'react'
import { useContext } from 'react'
import { AdminContext } from '../../context/AdminContext'
import { useEffect } from 'react'

const DoctorList = () => {

  const {doctors , aToken , getAllDoctors , changeAvailability} = useContext(AdminContext)

  useEffect(()=>{
    if(aToken){
      getAllDoctors()
    }
  } , [aToken])

  console.log("Doctors from context:", doctors);
  return (
    <div className='doctor-list-div'>
  <h1 className='minimum'>All Doctors</h1>
  <div className='my'>
    {doctors.map((item, index) => (
      <div className='my-doctor-card' key={index}>
        <img className='my-life' src={item.image} alt="" />
        <div className='p-4'>
          <p className='my-text-add'>Dr. {item.name}</p>
          <p className='my-text-way'>{item.speciality}</p>
          <div className='my-add-input'>
            <input
              onChange={() => changeAvailability(item._id)}
              type="checkbox"
              checked={item.available}
            />
            <p>Available</p>
          </div>
        </div>
      </div>
    ))}
  </div>
</div>

  )
}

export default DoctorList
