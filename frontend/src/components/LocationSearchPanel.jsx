import React from "react";

const LocationSearchPanel = (props) => {
  //sample array for LocationSearchPanel


  const locations = [
    "24B, Near Kapoor's cafe, Sheryians Coding School, Bhopal",
    "22B, Near Malhotra's cafe, Sheryians Coding School, Bhopal",
    "24B, Near Singhaniya's cafe, Sheryians Coding School, Bhopal",
    "24B, Near Sharma's cafe, Sheryians Coding School, Bhopal",
    "24B, Near Kumar's cafe, Sheryians Coding School, Bhopal",
  ];
  return (
    <div>
      {/*this is just a sample data */}

      {locations.map(function (element, index) {
        return (
          <div onClick={()=>{
            props.setVehiclePanel(true)
            props.setPanelOpen(false);
          }} key={`${element}-${index}`} className="flex gap-4 border-2 p-3 border-white hover:border-gray-300 active:border-black rounded-xl items-center my-2 justify-start cursor-pointer">
            <h2 className="bg-[#eee] h-8 flex items-center justify-center w-20 rounded-full">
              <i className="ri-map-pin-fill "></i>
            </h2>
            <h4 className="text-lg font-medium">
             {element}
            </h4>
          </div>
        );
      })}
    
    </div>
  );
};

export default LocationSearchPanel;
