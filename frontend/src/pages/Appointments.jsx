import React, { useContext,  useEffect,  useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import { assets } from '../assets/assets'
import RelatedDoctors from '../components/RelatedDoctors'
import { toast } from 'react-toastify'
import axios from 'axios'

export const Appointments = () => {

  const {docId} = useParams()
  const {doctors , currencySymbol , backendUrl , token , getDoctorData} = useContext(AppContext)
  const dayofweeks = ["SUN" , "MON" , "TUE" , "WED" , "THU" , "FRI" , "SAT"]

  const navigate = useNavigate()

  const [docInfo , setDocInfo] = useState(null)
  const [docSlots , setDocSlots] = useState([])
  const [slotIndex , setSlotIndex] = useState(0)
  const [slotTime , setSlotTime] = useState('')


 const fetchDocInfo = () => {
  const foundDoc = doctors.find(doc => doc._id === docId)
  if (foundDoc) {
    setDocInfo(foundDoc)
  }
}


  const getAvaliableSlots = async () => {

    setDocSlots([])

    let today = new Date()

    for(let i = 0 ; i<7;i++){
      let currentDate = new Date(today)
      currentDate.setDate(today.getDate() + i)

      let endTime = new Date()
      endTime.setDate(today.getDate() + i)
      endTime.setHours(21 , 0, 0 ,0)

      if(today.getDate() === currentDate.getDate()){
        currentDate.setHours(currentDate.getHours() > 10 ? currentDate.getHours() + 1 : 10)
        currentDate.setMinutes(currentDate.getMinutes() > 30 ? 30 : 0)
      } else {
        currentDate.setHours(10)
        currentDate.setMinutes(0)
      }

      let timeSlots = []

      while(currentDate < endTime){
        let formattedTime  = currentDate.toLocaleTimeString([], {hour : "2-digit" , minute : "2-digit"})

        let day = currentDate.getDate()
        let month = currentDate.getMonth() + 1 
        let year = currentDate.getFullYear()

        const slotDate = day + "_" + month + "_" + year
        const slotTime = formattedTime

        const isSlotAvailable =
  docInfo.slots_booked?.[slotDate]?.includes(slotTime)
    ? false
    : true


        if(isSlotAvailable){
          timeSlots.push({
          datetime : new Date(currentDate),
          time : formattedTime
        })

        }

        

        currentDate.setMinutes(currentDate.getMinutes() + 30)
      }

      setDocSlots(prev => [...prev, timeSlots])

    }

  }

  const bookAppointment = async () => {
  if (!token) {
    toast.warn('login to book appointment')
    return navigate('/login')
  }

  if (!slotTime) {
    toast.error('Please select a time slot')
    return
  }

  if (!docSlots[slotIndex] || docSlots[slotIndex].length === 0) {
    toast.error('No slots available')
    return
  }

  const date = docSlots[slotIndex][0].datetime

  const slotDate = `${date.getDate()}_${date.getMonth() + 1}_${date.getFullYear()}`

  try {
    console.log("TOKEN 👉", token);
    const { data } = await axios.post(
      backendUrl + '/api/user/book-appointment',
      { docId, slotDate, slotTime },
     {headers: { Authorization: `Bearer ${token}` }}
    )

    if (data.success) {
      toast.success(data.message)
      getDoctorData()
      navigate('/my-appointments')
    } else {
      toast.error(data.message)
    }
  } catch (error) {
    toast.error(error.message)
  }
}


  useEffect(()=>{
    fetchDocInfo()
  },[doctors,docId])

 useEffect(() => {
  if (docInfo) {
    getAvaliableSlots()
  }
}, [docInfo])


  useEffect(() => {
    console.log(docSlots)
  }, [docSlots])




  


  return docInfo &&  (
    <div>
      <div className='appointment_div'>
        <div>
          <img className='appointment_img ' src={docInfo.image} alt="" />
        </div>
        <div className='appointment_card'> 
          <p className='appointment_text'>
            {docInfo.name}
            <img className='imaging' src={assets.verified_icon} alt="" />tv 
          </p>
          <div className='appointment_row'>
            <p>{docInfo.degree} - {docInfo.speciality}</p>
            <button className='appointment_button '>{docInfo.experience}</button>
          </div>
          <div>
            <p className='appointment_label'>
              About <img src={assets.info_icon} alt="" /></p>
            <p className='appointment_about'>{docInfo.about}</p>
          </div>
          <p className='title_appointment'>
            Appointment fee: <span className='appointment'> {currencySymbol}{docInfo.fees}</span>
          </p>
        </div>
      </div>

      <div className='appointment_booking'>
        <p>Booking Slots</p>
        <div className='appointment_scroll'>
          {
            docSlots.length && docSlots.map((item , index) => (
              <div onClick={() => setSlotIndex(index)} className={`appointment_slot ${slotIndex === index ? 'appointment--slotting' : '' }`} key={index}>
                <p>{item[0] && dayofweeks[item[0].datetime.getDay()]}</p>
                <p>{item[0] && item[0].datetime.getDate()}</p>
              </div>
            )

              
            )
          }
        </div>
        <div className='appointment-container'>
  {docSlots.length > 0 &&
    docSlots[slotIndex]?.map((item, index) => (
      <p
        key={index}
        onClick={() => setSlotTime(item.time)}
        className={`time-slot-appointment ${
          item.time === slotTime
            ? 'time-slot-appointment--active'
            : 'time-slot-appointment--inactive'
        }`}
      >
        {item.time.toLowerCase()}
      </p>
    ))}
</div>

        <button onClick={bookAppointment} className='button-appoint '>Book an appointment</button>
      </div>

      <RelatedDoctors docId = {docId} speciality = {docInfo.speciality} />

    </div>
  )
}

export default Appointments
