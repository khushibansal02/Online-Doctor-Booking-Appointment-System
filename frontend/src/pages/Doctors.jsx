import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const Doctors = () => {
  const { speciality } = useParams();
  const navigate = useNavigate();

  const { doctors } = useContext(AppContext);

  const [filterDoc, setFilterDoc] = useState([]);
  const [showFilter, setShowFilter] = useState(false);

  useEffect(() => {
    if (speciality) {
      setFilterDoc(
        doctors.filter((doc) => doc.speciality === speciality)
      );
    } else {
      setFilterDoc(doctors);
    }
  }, [doctors, speciality]);

  return (
    <div>
      <p className="text-gray-600">
        Browse Through the doctors speciality
      </p>

      <div className="doctor-top-div">
        <button
          className={`filter-btn ${
            showFilter ? "filter-btn--active" : "filter-btn--inactive"
          }`}
          onClick={() => setShowFilter((prev) => !prev)}
        >
          Filters
        </button>

        <div className="doctoring">
          {[
            "General physician",
            "Gynecologist",
            "Dermatologist",
            "Pediatricians",
            "Neurologist",
            "Gastroenterologist",
          ].map((item) => (
            <p
              key={item}
              onClick={() =>
                speciality === item
                  ? navigate("/doctors")
                  : navigate(`/doctors/${item}`)
              }
              className={`doctor-top-para ${
                speciality === item
                  ? "bg-indigo-100 text-black"
                  : ""
              }`}
            >
              {item}
            </p>
          ))}
        </div>

        <div className="doctor-top-grid">
          {filterDoc.length > 0 ? (
            filterDoc.map((item) => (
              <div
                key={item._id}
                onClick={() =>
                  navigate(`/appointment/${item._id}`)
                }
                className="doctor-card"
              >
                <img
                  className="bg-blue-50"
                  src={item.image}
                  alt={item.name}
                />
                <div className="bg">
                  <div className="doctor-info">
                    <p></p>
                    <p>Available</p>
                  </div>
                  <p className="doctor-text">{item.name}</p>
                  <p className="doctor-text-2">
                    {item.speciality}
                  </p>
                </div>
              </div>
            ))
          ) : (
            <p>No doctors found</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Doctors;
