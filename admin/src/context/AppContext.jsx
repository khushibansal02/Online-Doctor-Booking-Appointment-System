import React from 'react'

import { createContext } from "react";


export const AppContext = createContext()

const AppContextProvider = (props) => {

    const currency = '$'

    const calculateAge = (dob) => {
  if (!dob) return "N/A";   // safety check

  const today = new Date();
  const birthDate = new Date(dob);

  let age = today.getFullYear() - birthDate.getFullYear();

  const monthDiff = today.getMonth() - birthDate.getMonth();
  const dayDiff = today.getDate() - birthDate.getDate();

  // Agar birthday abhi nahi aaya iss year
  if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
    age--;
  }

  return age;
};

    const months = [" ","Jan" , "Feb" , "Mar" , "Apr" , "May" , "June" , "July" , "Aug" , "Sep" ," Oct" , "Nov" , "Dec"]

  const slotDateFormat = (slotDate) =>{
    const dateArray = slotDate.split('_')
    return dateArray[0] + " " + months[Number(dateArray[1])] + " " + dateArray[2]

  }

    const value = {
        calculateAge,
        slotDateFormat,
        currency,


    }

    return (
        <AppContext.Provider value = {value}>

            {props.children}

        </AppContext.Provider>
    )

}

export default AppContextProvider