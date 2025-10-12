import React, { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import "remixicon/fonts/remixicon.css";
import LocationSearchPanel from "../components/LocationSearchPanel";
import VehiclePanel from "../components/VehiclePanel";
import ConfirmRide from "../components/ConfirmRide";
import LookingForDriver from "../components/LookingForDriver";
import WaitingForDriver from "../components/WaitingForDriver";

gsap.registerPlugin(useGSAP);

const Home = () => {
  const [pickup, setPickup] = React.useState("");
  const [destination, setDestination] = React.useState("");
  const [panelOpen, setPanelOpen] = React.useState(false);
  const confirmRidePanelRef=useRef(null);
  const vehiclePanelRef=useRef(null);
  const vehicleFoundRef=useRef(null);
  const panelRef = useRef(null);
  const panelCloseRef = useRef(null);
  const waitingForDriverRef = useRef(null);


  const [vehiclePanel, setVehiclePanel] = useState(false);
  const [confirmRidePanel, setConfirmRidePanel] = useState(false);
  const [vehicleFound,setVehicleFound] = useState(false);
  const [waitingForDriver,setWaitingForDriver] = useState(false);
  
  


  const submitHandler = (e) => {
    e.preventDefault();
    const pickup = e.target[0].value;
    const destination = e.target[1].value;
    console.log(pickup, destination);
  };

  useGSAP(
    function () {
      if (panelOpen) {
        gsap.to(panelRef.current, {
          height: "70%",
          duration: 0.5,
          padding: 24,
        });
        gsap.to(panelCloseRef.current, {
          opacity: 1,
          duration: 0.5,
        });
      } else {
        gsap.to(panelRef.current, {
          height: "0%",
          duration: 0.5,
          padding: 0,
        });
        gsap.to(panelCloseRef.current, {
          opacity: 0,
          duration: 0.5,
        });
      }
    },
    [panelOpen]
  );

  // Ensure vehicle panel starts hidden off-canvas
  useGSAP(function(){
    if (vehiclePanelRef.current) {
      gsap.set(vehiclePanelRef.current, { transform: 'translateY(100%)' });
    }
  }, [])

  // Corrected logic: true => show (0%), false => hide (100%)
  useGSAP(function(){
    if (vehiclePanelRef.current) {
      gsap.to(vehiclePanelRef.current, {
        transform: vehiclePanel ? 'translateY(0%)' : 'translateY(100%)',
        duration: 0.5,
        ease: 'power2.out'
      })
    }
  },[vehiclePanel])

  useGSAP(function(){
    if (confirmRidePanelRef.current) {
      gsap.to(confirmRidePanelRef.current, {
        transform: confirmRidePanel ? 'translateY(0%)' : 'translateY(100%)',
        duration: 0.5,
        ease: 'power2.out'
      })
    }
  },[confirmRidePanel])

  useGSAP(function(){
    if (vehicleFoundRef.current) {
      gsap.to(vehicleFoundRef.current, {
        transform: vehicleFound ? 'translateY(0%)' : 'translateY(100%)',
        duration: 0.5,
        ease: 'power2.out'
      })
    }
  },[vehicleFound])

  useGSAP(function(){
    if (waitingForDriverRef.current) {
      gsap.to(waitingForDriverRef.current, {
        transform: waitingForDriver ? 'translateY(0%)' : 'translateY(100%)',
        duration: 0.5,
        ease: 'power2.out'
      })
    }
  },[waitingForDriver])



  return (
    <div className="h-screen relative overflow-hidden">
      <img
        className="w-16 absolute left-5 top-5"
        src="https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.png"
        alt="Uber logo"
      />
      <div  className="h-screen w-screen">
        {/* image for temporary use */}
        <img
          className="h-full w-full object-cover"
          src="https://imgs.search.brave.com/QbwP-N1LIIKCyoioHlS9pI-juXR5xq0jmWY8r3Q-Vdw/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMjE4/ODI2MzMxMC92ZWN0/b3IvY2FyLW5hdmln/YXRpb24tZGlyZWN0/aW9uLW1hcC1yaWRl/LXNoYXJlLWNhcnBv/b2xpbmctdHJhdmVs/LWRyaXZpbmctY2l0/eS1tYXAuanBnP3M9/NjEyeDYxMiZ3PTAm/az0yMCZjPU1OYldn/dGxQY3JWbEFmYnJq/LTlHeEhKUlF2VWhY/dnpiVHNSYXhsNEhS/S3M9"
        />
      </div>
      <div className="flex flex-col justify-end h-screen absolute top-0 w-full ">
        <div className="h-[30%] p-6 bg-white relative">
          <h5
            ref={panelCloseRef}
            onClick={() => {
              setPanelOpen(false);
            }}
            className="absolute opacity-0 right-6 top-6 text-2xl"
          >
            <i className="ri-arrow-down-wide-line"></i>
          </h5>

          <h4 className="text-2xl font-semibold">Find a trip</h4>
          <form
            onSubmit={(e) => {
              submitHandler(e);
            }}
          >
            <div className="line absolute h-16 w-1 top-[45%] left-8 bg-gray-900 rounded-full"></div>
            <input
              onClick={() => {
                setPanelOpen(true);
              }}
              value={pickup}
              onChange={(e) => {
                setPickup(e.target.value);
              }}
              className="bg-[#eee] px-12 py-2 text-lg rounded-lg w-full mt-4"
              type="text"
              placeholder="Add a pick-up location"
            />
            <input
              //two-way binding
              //Data binding means connecting your UI (view) and your code (data/model) so that changes in one automatically update the other.
              //Two-way binding means that changes in the UI update the data/model, and changes in the data/model update the UI.
              onClick={() => {
                setPanelOpen(true);
              }}
              value={destination}
              onChange={(e) => {
                setDestination(e.target.value);
              }}
              className="bg-[#eee] px-12 py-2 text-lg rounded-lg w-full mt-3"
              type="text"
              placeholder="Enter your destination"
            />
          </form>
        </div>
        <div ref={panelRef} className=" bg-white h-0">
          <LocationSearchPanel panelOpen={panelOpen} setPanelOpen={setPanelOpen} vehiclePanel={vehiclePanel} setVehiclePanel={setVehiclePanel}/>
        </div>
      </div>
      <div ref={vehiclePanelRef} className="fixed w-full z-10 bottom-0  bg-white px-3 py-10 pt-12">
        <VehiclePanel setConfirmRidePanel={setConfirmRidePanel} setVehiclePanel={setVehiclePanel}/>
        {/* ye jo setVehiclePanel hai vahi props ke roop me jaa rha hai VehiclePanel.jsx me */}
      </div>

      <div ref={confirmRidePanelRef} className="fixed w-full z-10 bottom-0  bg-white px-3 py-6 pt-12">
         <ConfirmRide  setConfirmRidePanel={setConfirmRidePanel} setVehicleFound={setVehicleFound} />
        {/* ye jo setVehiclePanel hai vahi props ke roop me jaa rha hai VehiclePanel.jsx me */}
      </div>

      <div ref={vehicleFoundRef}  className="fixed w-full z-10 bottom-0  bg-white px-3 py-6 pt-12">
        <LookingForDriver setVehicleFound={setVehicleFound}/>
        
      </div>

      <div ref={waitingForDriverRef}   className="fixed w-full z-10 bottom-0  bg-white px-3 py-6 pt-12">
        <WaitingForDriver waitingForDriver={waitingForDriver}/>
        
      </div>


    </div>
  );
};

export default Home;
