/* import React from 'react'

function Forms() {
  return (
    <div>
      <form>
        <labal for="fullname">Full name</labal>
        <input id="fullname" placeholder="Enter your Name" type="text"/>
      </form>
    </div>
  );
}

export default Forms */


import React, { useState } from 'react'
import { useRef } from 'react'

function Form() {

    let fullnameInputRef = useRef()
    const [list,setList]=useState([])
  return (
    <div>
        <form onSubmit={(event)=>{
            event.preventDefault();
             //console.log(fullnameInputRef.current.value)
             let inputValue=fullnameInputRef.current.value;

             setList([...list,inputValue]);

        }}>
      <label for="fullname">Full Name:</label> 
      <input id="fullname"
       placeholder='Enter Your Name' 
       type='text' 
       ref={fullnameInputRef}/>
       
       <ol>
        {
            list.map((item)=>{
                return <li>{item}</li>
            })

        }
       </ol>




       <button>Submit</button>
      </form>

      
      {/* <button onClick={()=>{
        console.log(fullnameInputRef.current.value)
      }}> Submit </button> */}
    </div>
  )
}

export default Form
