import React, { useContext, useState  } from 'react'
import {assets} from '../assets/assets.js'
import { AppContext } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'

export const MyProfile = () => {

  const {userData , setUserData , token , backendUrl , loadUserProfileData } = useContext(AppContext)

  const [isEdit , setIsEdit] = useState(false)

  const[image , setImage] = useState(false)




  const updateUserProfileData = async () => {
    try {

      const formData = new FormData()

      formData.append('name' , userData.name)
      formData.append('phone' , userData.phone)
      formData.append('address' , JSON.stringify(userData.address))
      formData.append('gender' , userData.gender)
      formData.append('dob' , userData.dob)

      image && formData.append('image' , image)

      const {data} = await axios.post( `${backendUrl}/api/user/update-profile` , formData ,{
        headers: {
          Authorization: `Bearer ${token}`, // ✅ MOST IMPORTANT
        },
      })

      if(data.success){
        toast.success(data.message)
        await loadUserProfileData()
        setIsEdit(false)
        setImage(false)
      } else{
        toast.error(data.message)
      }


      
    } catch (error) {
      console.log(error)
      toast.error(error.message)
      
    }
  }


  return userData && (
    <div className='container_profile'>

      {
        isEdit
        ? <label htmlFor="image">
          <div className='profile_updated'>

            <img className='profile_next' src = {image instanceof File ? URL.createObjectURL(image) : userData?.image || assets.default_profile} alt=""  />

            {!image && ( <img className='profile_pass' src={assets.upload_icon}alt="" />)}

            

          </div>
          <input onChange={(e) => setImage(e.target.files[0]) } type= "file" id = "image" hidden />
        </label>
        : <img className='profile_rounded' src={userData?.image || assets.default_profile} alt="" />
      }

      

      {
        isEdit
        ? <input className='element_profile' type = "text" value={userData.name} onChange={e => setUserData(prev =>({...prev , name:e.target.value}))} />
        : <p className='element_profile'>{userData.name}</p>
      }

      <hr className='my_profile' />

      <div>
        <p className='profile_para'>CONTACT INFORMATION</p>
        <div className='profile_class'>
          <p className='font-medium'>Email id:</p>
          <p className='text-blue-400'>{userData.email}</p>
          <p className='font-medium'>Phone:</p>
          {
        isEdit
        ? <input className='profile' type = "text" value = {userData.phone} onChange={e => setUserData(prev =>({...prev , phone:e.target.value}))} />
        : <p className='text-blue-400'>{userData.phone}</p>
      }
      <p className='font-medium'>Address</p>
      {
        isEdit
        ? <p>
          <input className='bg-gray-50'  onChange={(e) => setUserData(prev => ({...prev , address:{...prev.address, line1: e.target.value }}))} value={userData.address.line1} type="text"  />
          <br />
          <input className='bg-gray-50'  onChange={(e) => setUserData(prev => ({...prev , address:{...prev.address, line1: e.target.value }}))} value={userData.address.line2} type="text" />
        </p>
        :<p>
          {userData.address.line1}

          <br />

          {userData.address.line2}
          
          </p>
      }
        </div>
      </div>

      <div>
        <p className='profile_para'>BASIC INFORMATION</p>
        <div className='profile_class'>
          <p className='font-medium'> Gender : </p>
          {
        isEdit
        ? <select className='profile_div' onChange={(e) => setUserData(prev => ({...prev, gender:e.target.value}))} value={userData.gender}>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>
        : <p className='text-gray-400'>{userData.gender}</p>
      }

      <p className='font-medium'>Birthday:</p>

      {
        isEdit
        ? <input className='profile_div' type="date" onChange={(e) => setUserData(prev => ({...prev, dob:e.target.value}))} value={userData.dob} />
        : <p className='text-gray-400'>{userData.dob}</p>
      }

        </div>
      </div>

      <div className='mt-10'>
        {
          isEdit
          ? <button className='button_profile' onClick={updateUserProfileData}>Save Information</button>
          :<button onClick={() => setIsEdit(true)}>
      Edit
    </button>
          // :<button onClick={updateUserProfileData}>Edit</button>
        }
      </div>


    </div>
  )
}

export default MyProfile
