import React, { useState, useEffect, useContext } from "react";
import { Link,useNavigate } from "react-router-dom";
import axios from "axios";
import {UserDataContext} from "../context/userContext";

//jo new user create hua usko mongodb tak bhejne ke liye axios use karte hain.

const UserSignup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState(""); 
  const [firstName, setFirstname] = useState("");
  const [lastName, setLastname] = useState("");
  const [userData, setUserData] = useState({});

  const navigate = useNavigate();

  const {user,setUser}=useContext(UserDataContext);



  //'e' represents the form submission event that occurred when the user clicked the submit button or pressed Enter.
  const submitHandler = async (e) => {
    e.preventDefault(); //isse reloading of page rukh jaata hai.
    const newUser = {
      fullname:{
        firstname:firstName,
        lastname:lastName
      },
      email:email,
      password:password
    }

    const response= await axios.post(`${import.meta.env.VITE_BASE_URL}/users/register`,newUser);
    
    //201 means resource created successfully
    if(response.status===201){
      const data=response.data;
      setUser(data.user);
      localStorage.setItem('token',data.token);
      navigate('/home');
    }

    //form submit karne pe sara field khali ho jaaye.
    setEmail("");
    setPassword("");
    setFirstname("");
    setLastname("");
  } 
  return (
    <div className="p-7 h-screen flex flex-col justify-between">
      <div>
        <img
          className="w-16 mb-10"
          src="https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.png"
          alt="Uber logo"
        />
        <form onSubmit ={submitHandler}>
          <h3 className="text-lg font-medium mb-2">What's your name</h3>
          <div className="flex gap-4 mb-6">
            <input
              required
              className="bg-[#eeeeee] w-1/2  rounded px-4 py-2 border  text-lg placeholder:text-base"
              type="text"
              placeholder="First name"
              value={firstName}
              onChange={(e)=>{
                setFirstname(e.target.value);
              }}
            />
            <input
              required
              className="bg-[#eeeeee] w-1/2  rounded px-4 py-2 border  text-lg placeholder:text-base"
              type="text"
              placeholder="Last name"
              value={lastName}
              onChange={(e)=>{
                setLastname(e.target.value);
              }}
            />
          </div>

          <h3 className="text-lg font-medium mb-2">What's your email</h3>
          <input
            required
            className="bg-[#eeeeee] mb-6 rounded px-4 py-2 border w-full text-lg placeholder:text-base"
            type="email"
            placeholder="email@example.com"
            value={email}
            onChange={(e)=>{
              setEmail(e.target.value);
            }}
          />

          <h3 className="text-lg font-medium mb-2">Enter Password</h3>

          <input
            required
            className="bg-[#eeeeee] mb-6 rounded px-4 py-2 border w-full text-lg placeholder:text-base"
            type="password"
            placeholder="password"
            value={password}
            onChange={(e)=>{
              setPassword(e.target.value);
            }}
          />
          <button
            type="submit"
            className="bg-[#111] text-white font-semibold mb-3 rounded px-4 py-2 w-full text-lg"
          >
            create account
          </button>
        </form>

        <p className="text-center">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600">
            Sign In
          </Link>
        </p>
      </div>
      <div>
        <p className="text-[10px] leading-tight">By proceeding, you consent to get calls, WhatsApp or SMS 
          messages, including by automated means, from Uber and its affiliates to the number provided.
        </p>
      </div>
    </div>
  );
};

export default UserSignup;
