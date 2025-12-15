import React, { useState,createContext } from 'react'
import { Field, Form, Formik } from 'formik'
import Tableform from './Tableform'
export const Buttoncontex=createContext()
const Table = () => {
    const [list,setlist]=useState([])
    const [ini,setini] =useState({
        name:"",
        surname:"",
        age:"",
        course:"",
        time:""
    })

    const handelsumbit =(values,{resetForm}) =>{
        setlist([...list,values])
        // resetForm()
        // console.log(values);
        
    }

  return (
    <div>
     <Buttoncontex.Provider value={{list,handelsumbit}}>
       
     <Formik
     enableReinitialize
     initialValues={ini}
     onSubmit={handelsumbit}
     >
       <Form>
    
        <Field name="name" placeholder="Enter Name"></Field> <br /> <br />
        <Field name="surname" placeholder="Enter SurName"></Field> <br /><br />
        <Field name="age" placeholder="Enter Age"></Field> <br /><br />
        <Field name="course" placeholder="Enter Course"></Field> <br /><br />
        <Field name="time"  placeholder="Enter Time"></Field> <br /><br />
        <button type="submit">Submit</button>
       </Form>
     </Formik>
      <Tableform></Tableform>
     </Buttoncontex.Provider>
    </div>
  )
}

export default Table
