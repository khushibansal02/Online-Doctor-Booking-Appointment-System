import React, { useContext, useEffect, useState } from 'react'
import {AppContext} from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'


const MyAppointments = () => {
  const { backendUrl , token , getDoctorData } = useContext(AppContext)

  const [appointments , setAppointments] = useState([])

  const months = [" ","Jan" , "Feb" , "Mar" , "Apr" , "May" , "June" , "July" , "Aug" , "Sep" ," Oct" , "Nov" , "Dec"]

  const slotDateFormat = (slotDate) =>{
    const dateArray = slotDate.split('_')
    return dateArray[0] + " " + months[Number(dateArray[1])] + " " + dateArray[2]

  }

  const getUserAppointments = async () => {
  if (!token || token.length < 10) return; // 🔥 IMPORTANT

  try {
    const { data } = await axios.get(
      backendUrl + "/api/user/appointments",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (data.success) {
      setAppointments(data.appointments.reverse());
    } else {
      toast.error(data.message);
    }
  } catch (error) {
    toast.error("Unauthorized, please login again" , error);
  }
};

  const cancelAppointment = async (appointmentId) => {
  try {
    const { data } = await axios.post(
      backendUrl + '/api/user/cancel-appointment',
      { appointmentId },
      
       {headers: {
  Authorization: `Bearer ${token}`,
}}
      
    )

    if (data.success) {
      toast.success(data.message)
      getUserAppointments()
      getDoctorData()
    } else {
      toast.error(data.message)
    }
  } catch (error) {
    toast.error(error.message)
  }
}


  useEffect(() => {
  if (token && token.length > 10) {
    getUserAppointments();
  }
}, [token]);


  return (
    <div>
      <p className='element_my_appointment'>My Appointments</p>
      <div>
        {appointments.slice(0,2).map((item , index) => (
          <div className='appointment-grid' key={index}>
            <div>
              <img className='element_grid' src={item.docData.image} alt="" />
            </div>
            <div className='element_div'>
              <p className='element_para'>{item.docData.name}</p>
              <p>{item.docData.speciality}</p>
              <p className='elements_in_div'>Address:</p>
              <p className='text-xs'>{item.docData.address.line1}</p>
              <p className='text-xs'>{item.docData.address.line2}</p>
              <p className='text-xs'><span className='element_special'>Date & Time:</span> {slotDateFormat(item.slotDate)} | {item.slotTime}
</p>
            </div>
            <div> 
              
            </div>
            <div className='eligible'>
              {!item.cancelled && <button className='my_appointment_button  '>Pay Online</button> }
              {!item.cancelled && <button onClick={() => cancelAppointment(item._id)} className='my_appointment_button   '>Cancel appointment</button>}
              {!item.cancelled && <button className='element_cancel'>Appointment Cancelled</button>}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default MyAppointments
