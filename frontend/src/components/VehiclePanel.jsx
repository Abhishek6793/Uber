import React from 'react'

const VehiclePanel = (props) => {
  return (
    <div>
      <h5 className='p-1 text-center w-[93%] absolute top-0 cursor-pointer' onClick={()=>{
          props.setVehiclePanel(false);
        }}><i className="text-3xl text-gray-200 ri-arrow-down-wide-line"></i></h5>
        <h3 className="text-2xl font-semibold mb-5">Choose a Vehicle</h3>

        <div onClick={()=>{
            props.setConfirmRidePanel(true)
        }} className="flex items-center justify-between w-full rounded-xl  border-2 active:border-black  bg-white p-3 mb-3 shadow-sm">
          <div className="flex items-center gap-3 min-w-0">
            <img
              className="h-10 w-14 object-contain"
              src="https://imgs.search.brave.com/zgCMleW4WJIjBMdsiG8w5QScpZWuUp5CsI8hcCtsSTA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jbGlw/YXJ0LWxpYnJhcnku/Y29tL25ld19nYWxs/ZXJ5LzUxNjk2MF93/aGl0ZS1jYXItcG5n/LnBuZw"
              alt="UberGo"
            />
            <div className="ml-1 flex-1 min-w-0">
              <h4 className="font-semibold text-base text-gray-900">
                UberGo
                <span className="ml-2 inline-flex items-center gap-1 text-gray-600 text-sm align-middle">
                  <i className="ri-user-3-fill" />4
                </span>
              </h4>
              <h5 className="text-sm text-gray-500 leading-5">2 mins away</h5>
              <p className="text-xs text-gray-500">Affordable, compact rides</p>
            </div>
          </div>
          <div className="px-3 py-1 rounded-lg border border-gray-300 bg-white text-gray-900 font-semibold text-base">
            ₹193.20
          </div>
        </div>

        <div onClick={()=>{
            props.setConfirmRidePanel(true)
        }}  className="flex items-center justify-between w-full rounded-xl  border-2 active:border-black bg-white p-3 mb-3 shadow-sm">
          <div className="flex items-center gap-3 min-w-0">
            <img
              className="h-10 w-14 object-contain"
              src="https://imgs.search.brave.com/7R4kzJlgvbWEhxdS2EUbZDwXBYs2oOnHfjw7FWJ7PNo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jbi1n/ZW8xLnViZXIuY29t/L2ltYWdlLXByb2Mv/Y3JvcC9yZXNpemVj/cm9wL3VkYW0vZm9y/bWF0PWF1dG8vd2lk/dGg9NTUyL2hlaWdo/dD0zNjgvc3JjYjY0/PWFIUjBjSE02THk5/MFlpMXpkR0YwYVdN/dWRXSmxjaTVqYjIw/dmNISnZaQzkxWkdG/dExXRnpjMlYwY3k4/eVl6ZG1ZVEU1TkMx/ak9UVTBMVFE1WWpJ/dE9XTTJaQzFoTTJJ/NE5qQXhNemN3WmpV/dWNHNW4"
              alt="UberGo"
            />
            <div className="ml-1 flex-1 min-w-0">
              <h4 className="font-semibold text-base text-gray-900">
                Moto
                <span className="ml-2 inline-flex items-center gap-1 text-gray-600 text-sm align-middle">
                  <i className="ri-user-3-fill" />1
                </span>
              </h4>
              <h5 className="text-sm text-gray-500 leading-5">3 mins away</h5>
              <p className="text-xs text-gray-500">Affordable, compact rides</p>
            </div>
          </div>
          <div className="px-3 py-1 rounded-lg border border-gray-300 bg-white text-gray-900 font-semibold text-base">
            ₹65
          </div>
        </div>

        <div onClick={()=>{
            props.setConfirmRidePanel(true)
        }} className="flex items-center justify-between w-full rounded-xl  border-2 active:border-black bg-white p-3 mb-3 shadow-sm">
          <div className="flex items-center gap-3 min-w-0">
            <img
              className="h-10 w-14 object-contain"
              src="https://p7.hiclipart.com/preview/81/588/14/auto-rickshaw-car-electric-vehicle-three-wheeler-auto-rickshaw-thumbnail.jpg"
              alt="UberAuto"
            />
            <div className="ml-1 flex-1 min-w-0">
              <h4 className="font-semibold text-base text-gray-900">
                UberAuto
                <span className="ml-2 inline-flex items-center gap-1 text-gray-600 text-sm align-middle">
                  <i className="ri-user-3-fill" />3
                </span>
              </h4>
              <h5 className="text-sm text-gray-500 leading-5">5 mins away</h5>
              <p className="text-xs text-gray-500">Affordable, Auto rides</p>
            </div>
          </div>
          <div className="px-3 py-1 rounded-lg border border-gray-300 bg-white text-gray-900 font-semibold text-base">
            ₹118.20
          </div>
        </div>

    </div>
  )
}

export default VehiclePanel
