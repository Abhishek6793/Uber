import React, { useState, useEffect, useContext } from 'react'
import { Link } from 'react-router-dom';
import { CaptainDataContext } from '../context/CaptainContext';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Captainsignup = () => {
  const [firstName, setFirstname] = useState("");
  const [lastName, setLastname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userData, setUserData] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [vehicleColor, setVehicleColor] = useState("");
  const [vehiclePlate, setVehiclePlate] = useState("");
  const [vehicleCapacity, setVehicleCapacity] = useState("");
  const [vehicleType, setVehicleType] = useState("");

  const navigate = useNavigate();

  const {captain, setCaptain}=useContext(CaptainDataContext);

  const submitHandler = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const newCaptain = {
      fullname: {
        firstname: firstName, 
        lastname: lastName
      },
      email: email, 
      password: password,
      vehicle: {
        color: vehicleColor,
        plate: vehiclePlate,  
        capacity: Number(vehicleCapacity),
        vehicleType: vehicleType
        //type: vehicleType
      }
    }

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/captains/register`,
        newCaptain,
        { headers: { 'Content-Type': 'application/json' } }
      );

      if (response.status === 201) {
        const data = response.data;
        setCaptain(data.captain);
        localStorage.setItem('token', data.token);
        navigate('/captain-home');
      }
    } catch (err) {
      // Show a friendly error message
      const server = err.response?.data;
      if (server?.errors?.length) {
        setError(server.errors[0].msg || 'Please check your inputs and try again.');
      } else if (server?.message) {
        setError(server.message);
      } else {
        setError('Registration failed. Please try again.');
      }
      console.error('Captain register error:', err);
    } finally {
      setLoading(false);
    }

    // clear fields (optional: only if not loading)
    setFirstname("");
    setLastname("");
    setEmail("");
    setPassword("");
    setVehicleColor("");
    setVehiclePlate("");
    setVehicleCapacity("");
    setVehicleType("");

  };

  useEffect(() => {
    if (Object.keys(userData).length > 0) {
      console.log("captain userData state updated:", userData);
    }
  }, [userData]);

  return (
    <div className="py-5 px-5 h-screen flex flex-col justify-between bg-white text-gray-800">
      <div>
        <img
          className="w-20 mb-8"
          src="https://www.svgrepo.com/show/505031/uber-driver.svg"
          alt="Uber logo"
        />
        <form  onSubmit={submitHandler}>
          <h3 className="text-xl w-full font-medium mb-2 text-gray-900">What's our Captain's name</h3>
          <div className="flex gap-4 mb-6">
            <input
              required
              className="bg-gray-50 w-1/2 rounded px-4 py-3 border border-gray-300 text-base placeholder:text-gray-400 text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-100"
              type="text"
              placeholder="First name"
              value={firstName}
              onChange={(e) => setFirstname(e.target.value)}
            />
            <input
              required
              className="bg-gray-50 w-1/2 rounded px-4 py-3 border border-gray-300 text-base placeholder:text-gray-400 text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-100"
              type="text"
              placeholder="Last name"
              value={lastName}
              onChange={(e) => setLastname(e.target.value)}
            />
          </div>

          <h3 className="text-xl font-medium mb-2 text-gray-900">What's our Captain's email</h3>
          <input
            required
            className="bg-gray-50 mb-6 rounded px-4 py-3 border border-gray-300 w-full text-base placeholder:text-gray-400 text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-100"
            type="email"
            placeholder="email@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <h3 className="text-xl font-medium mb-2 text-gray-900">Enter Password</h3>

          <input
            required
            className="bg-gray-50 mb-6 rounded px-4 py-3 border border-gray-300 w-full text-base placeholder:text-gray-400 text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-100"
            type="password"
            placeholder="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          
          <h3 className="text-xl font-medium mb-2 text-gray-900">Vehicle Details</h3>

          <div className="flex gap-4 mb-6">
            <input
              required
              className="bg-gray-50 w-1/2 rounded px-4 py-3 border border-gray-300 text-base placeholder:text-gray-400 text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-100"
              type="text"
              placeholder="Vehicle Color"
              value={vehicleColor}
              onChange={(e) => setVehicleColor(e.target.value)}
            />
            <input
              required
              className="bg-gray-50 w-1/2 rounded px-4 py-3 border border-gray-300 text-base placeholder:text-gray-400 text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-100"
              type="text"
              placeholder="Vehicle Plate"
              value={vehiclePlate}
              onChange={(e) => setVehiclePlate(e.target.value)}
            />
          </div>

          <div className="flex gap-4 mb-6">
            <input
              required
              className="bg-gray-50 w-1/2 rounded px-4 py-3 border border-gray-300 text-base placeholder:text-gray-400 text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-100"
              type="number"
              placeholder="Vehicle Capacity"
              value={vehicleCapacity}
              onChange={(e) => setVehicleCapacity(e.target.value)}
            />
            <select
              required
              className="bg-gray-50 w-1/2 rounded px-4 py-3 border border-gray-300 text-base text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-100"
              value={vehicleType}
              onChange={(e) => setVehicleType(e.target.value)}
            >
              <option value="" disabled>
                Select Vehicle Type
              </option>
              <option value="car">Car</option>
              <option value="auto">Auto</option>
              <option value="motorcycle">Motorcycle</option>
            </select>
          </div>


          <button
            type="submit"
            className="bg-[#111] text-white font-semibold mb-3 rounded px-4 py-2 w-full text-lg"
          >
            create Captain Account
          </button>
        </form>

        <p className="text-center text-sm text-gray-600">
          Already have an account?{' '}
          <Link to="/captain-login" className="text-indigo-600 hover:underline">
            Sign In
          </Link>
        </p>
      </div>
      <div>
        <p className="text-[10px] leading-tight text-gray-600">This site is protected by reCAPTCHA and the Google
          <a href="https://policies.google.com/privacy" className="text-indigo-600"> Privacy Policy </a>
          and
          <a href="https://policies.google.com/terms" className="text-indigo-600"> Terms of Service </a>
          apply.
        </p>
      </div>
    </div>
  )
}

export default Captainsignup
