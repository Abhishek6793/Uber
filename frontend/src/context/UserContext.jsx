import React, { createContext, useState } from 'react'

//ek context banaao jisse userData paas ho sake;

export const UserDataContext = createContext();

//UserDataContext.Provider is used to provide data to all components
//The ({ children }) means it receives whatever components you wrap inside it.
const UserContext = ({children}) => {
    const [user, setUser] = useState(
        {
            email:' ',
            fullName:{
                firstName:' ',
                lastName:' '
            }
        }
    );
    

  return (
    <div>
        
      <UserDataContext.Provider value={{user,setUser}} >
        {children}
      </UserDataContext.Provider>
    
    </div>
  )
}

export default UserContext
