import React from 'react'

function Button(props) {  // Props are always Object
    console.log("Props->>",props);
    return <button>{props.title}</button>
 /*  return (
    <div>
      <h2>{props.title}</h2>
      <p>{props.discription}</p>
      </div>
      
  ) */
}

export default Button;



