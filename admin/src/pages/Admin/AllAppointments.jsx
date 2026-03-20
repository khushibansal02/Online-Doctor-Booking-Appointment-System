import React, { useContext, useEffect } from "react";
import { AdminContext } from "../../context/AdminContext";
import { AppContext } from "../../context/AppContext";
import { assets } from "../../assets/assets";

const AllAppointments = () => {
  const {
    aToken,
    appointments,
    getAllAppointments,
    cancelAppointment,
  } = useContext(AdminContext);

  const {
    calculateAge,
    slotDateFormat,
    currency,
  } = useContext(AppContext);

  useEffect(() => {
    if (aToken) {
      getAllAppointments();
    }
  }, [aToken]);

  return (
    <div className="doctor_appoint">
      <p className="doctor_list">All Appointments</p>

      <div className="doctor_add">
        {/* Header */}
        <div className="element_doctor">
          <p>#</p>
          <p>Patient</p>
          <p>Age</p>
          <p>Date & Time</p>
          <p>Doctor</p>
          <p>Fees</p>
          <p>Action</p>
        </div>

        {/* Appointments List */}
        {appointments.length === 0 ? (
          <p style={{ padding: "20px" }}>No appointments found</p>
        ) : (
          appointments.map((item, index) => (
            <div key={item._id} className="doctor_appointment">
              <p className="doctors_add">{index + 1}</p>

              {/* Patient */}
              <div className="error">
                <img
                  className="app_app"
                  src={item.userData?.image}
                  alt=""
                />
                <p>{item.userData?.name}</p>
              </div>

              {/* Age */}
              <p className="element_adding">
                {calculateAge(item.userData?.dob)}
              </p>

              {/* Date & Time */}
              <p>
                {slotDateFormat(item.slotDate)} | {item.slotTime}
              </p>

              {/* Doctor */}
              <div className="bug">
                <img
                  className="appreciate"
                  src={item.docData?.image}
                  alt=""
                />
                <p>{item.docData?.name}</p>
              </div>

              {/* Fees */}
              <p>{currency}{item.amount}</p>

              {/* Action */}
              {item.cancelled ? (
                <p className="element">Cancelled</p>
              ) : (
                <img
                  onClick={() => cancelAppointment(item._id)}
                  className="element_error"
                  src={assets.cancel_icon}
                  alt="cancel"
                />
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AllAppointments;