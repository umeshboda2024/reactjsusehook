import React, { createContext, useState } from 'react'
import Usecontenx from './Usecontenx'

export const Buttoncontex=createContext()
const Process = () => {
    const [no,setno] =useState(100)

    const incre =() =>{
        setno(no+1)
    }
    const decre =() =>{
        setno( no -1)
    }
  return (
    <div>
      <Buttoncontex.Provider value={{no,incre,decre}}>
        <Usecontenx>

        </Usecontenx>
      </Buttoncontex.Provider>
    </div>
  )
}

export default Process
