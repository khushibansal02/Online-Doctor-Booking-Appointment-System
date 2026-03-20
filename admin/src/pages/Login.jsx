import React, { useState } from 'react'

import { useContext } from 'react'
import { AdminContext } from '../context/AdminContext'
import axios from 'axios'
import { toast } from 'react-toastify'



const Login = () => {

  const [state , SetState] = useState('Admin')
  const [email , setEmail] = useState('')
  const [password , setPassword] = useState('')

  const {setAToken , backendUrl} = useContext(AdminContext)

  const onSubmitHandler = async (event) => {
    event.preventDefault()
    try{
      if(state === 'Admin'){

        const {data} = await axios.post(backendUrl + '/api/admin/login' , {email , password})
        if(data.success){
          localStorage.setItem('aToken' , data.token)
         setAToken(data.token)

        } else{
          toast.error(data.message)
        }


      } 
    } catch(error){

      console.log(error)

    }
  }

  return (
    <form onSubmit={onSubmitHandler} className='admin_div'>
      <div className='admin_card'> 
        <p className='title_admin'><span className='blue'>{state}</span>Login</p>
        <div className='width_admin'>
          <p>Email</p>

          <input onChange={(e) => setEmail(e.target.value)} value={email} className='input_admin' type="email" required/>
        </div>
        <div className='width_admin'>
          <p>Password</p>
          <input onChange={(e) => setPassword(e.target.value)} value={password} className='input_admin' type="password" required/>
        </div>
        <button  className='button_admin'>Login</button>
        {
          state === 'Admin'
          ? <p>Doctor Login <span className='link_admin' onClick={() => SetState('Doctor')}>Click here</span></p>
          : <p>Admin Login <span className='link_admin'  onClick={() => SetState('Admin')}>Click here</span></p>
        }
      </div>
    </form>
  )
}

export default Login
