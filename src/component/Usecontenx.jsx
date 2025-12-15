import React, { useContext } from 'react'
import { Buttoncontex } from './Process'

const Usecontenx = () => {
    const {no,incre,decre}=useContext(Buttoncontex)
  return (
    <div>
      <h1>{no}</h1>
      <button onClick={incre}>++++</button>
      <button onClick={decre}>----</button>
    </div>
  )
}

export default Usecontenx
