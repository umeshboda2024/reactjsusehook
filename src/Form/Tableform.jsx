import React from 'react'
import { useContext } from 'react'
import { Buttoncontex } from './Table'

const Tableform = () => {
     const {list}=useContext(Buttoncontex)
  return (
    <div>
        <table border={1}>
           <tr>
            <td>Name</td>
            <td>Surname</td>
            <td>age</td>
            <td>course</td>
            <td>Time</td>
           </tr>

            {
                list.map((item,index) =>
                (
                    <tr>
                        <td>{item.name}</td>
                        <td>{item.surname}</td>
                        <td>{item.age}</td>
                        <td>{item.course}</td>
                        <td>{item.time}</td>
                    </tr>
                )
                )
            }
        </table>
      
    </div>
  )
}

export default Tableform
