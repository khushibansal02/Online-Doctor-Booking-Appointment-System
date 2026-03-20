import React, { useContext, useState } from 'react'
import { assets } from '../../assets/assets'
import { AdminContext } from '../../context/AdminContext'
import {toast} from 'react-toastify'

import axios from 'axios'
const AddDoctor = () => {

    const [docImg , setDocImg] = useState(false)
    const [name , setName] = useState('')
    const [email , setEmail] = useState('')
    const [password , setPassword] = useState('')
    const [experience , setExperience] = useState('')
    const [fees , setFees] = useState('')
    const [speciality , setSpeciality] = useState(false)
    const [about , setAbout] = useState('')
    const [degree , setDegree] = useState('')
    const [address1 , setAddress1] = useState('')
    const [address2 , setAddress2] = useState('')

    const {backendUrl , aToken} = useContext(AdminContext)

    const onSubmitHandler = async (event) => {

        event.preventDefault()

        try{
            if(!docImg){
                return toast.error('Image Not Selected')
            }

            const formData = new FormData()
            formData.append('image' , docImg)
            formData.append('name' , name)
            formData.append('email' , email)
            formData.append('password' , password)
            formData.append('experience' , experience)
            formData.append('fees' , Number(fees))
            formData.append('speciality' , speciality)
            formData.append('degree' , degree)
            formData.append('address' , JSON.stringify({line1: address1 , line2:address2}))

            formData.forEach((value , key) => {
                console.log(`${key} : ${value}`)
            })

            const {data} = await axios.post(backendUrl + '/api/admin/add-doctor' , formData , {headers : (aToken)})

            if(data.success){
                toast.success(data.message)
                setDocImg(false)
                setName('')
                setPassword('')
                setEmail('')
                setAddress1('')
                setAddress2('')
                setDegree('')
                setAbout('')
                setFees('')

            } else{
                toast.error(data.message)
                console.log('error occurred')
            }


 } catch (error) {
            console.log(error)
        }


    }
    
  return (
    <form onSubmit={onSubmitHandler} className='adding'>
        <p className='content'>Add Doctor</p>
        <div className='my-add-doctor'>
            <div className='my-flex-container-add'>
            <label htmlFor="doc-img">
                <img className='my-button-add-doctor' src={ docImg  ? URL.createObjectURL(docImg): assets.upload_area} alt="" />
            </label>
            <input onChange={(e) => setDocImg(e.target.files[0])} type="file" id='doc-img' hidden />
            <p>Upload Doctor <br/>picture</p>
            </div>

            <div className='my-container-add-doctor'>
                <div className='my-add'>
                    <div className='my-addition'>
                        <p>Doctor Name</p>
                        <input onChange={(e) => setName(e.target.value)} value={name} className='pixel' type="text" placeholder='Name' required />
                    </div>

                    <div className='my-addition'>
                        <p>Doctor Email</p>
                        <input onChange={(e) => setEmail(e.target.value)} value={email}  type="email" placeholder='Email' required />
                    </div>

                    <div className='my-addition'>
                        <p>Doctor Password</p>
                        <input onChange={(e) => setPassword(e.target.value)} value={password}   type="password" placeholder='Password' required />
                    </div>
                    <div className='my-addition'>
                        <p>Experienced</p>
                        <select onChange={(e) => setExperience(e.target.value)} value={experience}   name="" id="">
                            <option value="1 Year">1 Year </option>
                            <option value="2 Year">2 Year </option>
                            <option value="3 Year">3 Year </option>
                            <option value="4 Year">4 Year </option>
                            <option value="5 Year">5 Year </option>
                            <option value="6 Year">6 Year </option>
                            <option value="7 Year">7 Year </option>
                            <option value="8 Year">8 Year </option>
                            <option value="9 Year">9 Year </option>
                            <option value="10 Year">10 Year </option>
                            
                        </select>
                    </div>
                    <div className='my-addition'>
                        <p>Fees</p>
                        <input onChange={(e) => setFees(e.target.value)} value={fees}  type="number" placeholder='Fees' required />
                    </div>
                </div>

                <div className='current'>
                    <div className='my-addition'>
                        <p>Speciality</p>
                        <select onChange={(e) => setSpeciality(e.target.value)} value={speciality}   name="" id="">
                            <option value="General physician">General physician</option>
                            <option value="Gynecologist">Gynecologist</option>
                            <option value="Dermatologist">Dermatologist</option>
                            <option value="Pediatricians">Pediatricians</option>
                            <option value="Neurologist">Neurologist</option>
                            <option value="Gastroenterologist">Gastroenterologist</option>
                        </select>
                    </div>
                    <div className='my-addition'>
                        <p>Education</p>
                        <input onChange={(e) => setDegree(e.target.value)} value={degree}  type="text" placeholder='Education' required />
                    </div>

                     <div className='my-addition'>
                        <p>Address</p>
                        <input onChange={(e) => setAddress1(e.target.value)} value={address1}  type="text" placeholder='Address 1' required />
                        <input onChange={(e) => setAddress2(e.target.value)} value={address2}  type="text" placeholder='Address2' required />
                    </div>
                </div>
            </div>

            <div>
                <p className='add-margin'>About Doctor</p>
                <textarea onChange={(e) => setAbout(e.target.value)} value={about}  className='w-full px-4 pt-2 border rounded' type="text" placeholder='Write about doctor' rows={5} required />
            </div>
 
            <button className='my-linking'>Add Doctor</button>

            </div>
    </form>
  )
}

export default AddDoctor
