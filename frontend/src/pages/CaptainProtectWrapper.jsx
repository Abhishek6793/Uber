import React, { useContext, useEffect, useState } from "react";
import { CaptainDataContext } from "../context/CaptainContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";

//ye wrapper component hai jo check karega ki user login hai ya nahi
//agar login hai to hi children component render hoga
//agar login nahi hai to navigate karke login page pe bhej dega
const CaptainProtectWrapper = ({ children }) => {
  //const {user}=useContext(UserDataContext); ->refresh karne pe user data lost ho jaata hai isliye localStorage se token se lete hain
  const token = localStorage.getItem("token");

  const navigate = useNavigate();

  const { captain, setCaptain } = useContext(CaptainDataContext);
  const [isLoading, setIsLoading] = useState(true);

  //isme hum token se check kar rahe hain aur ye bhi check kar
  //rahe hain ki captain object empty to nahi hai

  useEffect(() => {
    if (!token) {
      navigate("/captain-login");
    }

    axios
      .get(`${import.meta.env.VITE_BASE_URL}/captains/profile`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((response) => {
        if (response.status === 200) {
          setCaptain(response.data.captain);
          setIsLoading(false);
        }
      })
      .catch((err) => {
        console.log(err);
        localStorage.removeItem("token");
        navigate("/captain-login");
      });
  }, [token]);

  //upar wala code se ye dekh rahe hain ki
  //wo token valid hai ya nahi ya wo token captain ka hai ya nahi.

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return <>{children}</>;
};

export default CaptainProtectWrapper;
