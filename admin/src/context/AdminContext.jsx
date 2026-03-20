import React, { createContext, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export const AdminContext = createContext();

const AdminContextProvider = (props) => {
  const [aToken, setAToken] = useState(localStorage.getItem("aToken")?localStorage.getItem('aToken'):'');
  const [doctors, setDoctors] = useState([]);
  const [appointments , setAppointments] = useState([])
  const [dashData , setDashData] = useState(false)

  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  console.log("Backend URL:", backendUrl)


  const getAllDoctors = async () => {
  try {
    const { data } = await axios.post(
      `${backendUrl}/api/admin/all-doctors`,
      {},
      { headers: { aToken } }
    );

      console.log("Response from backend:", data);

    if (data.success) {
      setDoctors(data.doctors);
      toast.success(data.message);
    } else {
       toast.error(data.message);
    }
  } catch (err) {
    console.error("❌ Error in getAllDoctors:", err);
    toast.error(err?.message || "Something went wrong");
  }
};


  const changeAvailability = async (docId) => {
    try {
      const { data } = await axios.post(
        backendUrl + "/api/admin/change-availability",
        { docId },
        { headers: { aToken } }
      );

      if (data.success) {
        toast.success("Availability updated");
        getAllDoctors();
      } else {
        toast.error(data.message);
      }
    } catch (err) {
       console.error("Error:", err);
  toast.error(err?.response?.data?.message || err?.message || "Something went wrong")
    }
  };

  const getAllAppointments = async () => {
    try {

      const {data} = await axios.get(backendUrl + '/api/admin/appointments' , { headers: { aToken } })

      if(data.success){
        setAppointments(data.appointments)
      } else{
        toast.error(data.message)
      }
      
    } catch (error) {
      toast.error(error)
      
    }
  }


  const cancelAppointment = async (appointmentId) => {
  try {
    const { data } = await axios.post(
      backendUrl + 'api/admin/cancel-appointment',
      { appointmentId },
      {
        headers: {
          aToken: aToken, // 🔥 explicitly pass
        },
      }
    )

    if (data.success) {
      toast.success(data.message)
      getAllAppointments() // refresh list
    } else { 
      toast.error(data.message)
    }

  } catch (error) {
    toast.error(error.response?.data?.message || 'Something went wrong')
  }
}

const getDashData = async () => {
  try {

    const {data} = await axios.get(backendUrl + '/api/admin/dashboard' , {headers:{aToken}})
    if(data.success){
      setDashData(data.dashData)
    } else {
      toast.error(data.message)
    }
    
  } catch (error) {
    toast.error(error.message)
  }
}

  const value = {
    aToken,
    setAToken,
    backendUrl,
    doctors,
    getAllDoctors,
    changeAvailability,
    appointments,
    setAppointments,
    getAllAppointments,
    cancelAppointment,
    dashData,setDashData,
    getDashData,
  };

  return (
    <AdminContext.Provider value={value}>
      {props.children}
    </AdminContext.Provider>
  );
};

export default AdminContextProvider;
