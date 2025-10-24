/* import { useState } from "react";
function Counter(){
    const [count,setCount]=useState(0);
    return(
        <div>
           
            <button onClick={()=>{
                setCount(count+1);
                console.log("Button Cliked! Count:",count+1);
            }}>Click me</button>
        </div>

    );
}
export default Counter;  */

/* import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>
        Click me
      </button>
    </div>
  );
}
export default Counter; */

import { useState } from "react";
function Counter(){
    
    let [count,setCount]=useState(0);
    return(
        <div>
           ---------------------------------------------------------------
            <p>You Clicked {count} times.</p>
            
            <button onClick={()=>{
                setCount(count+1)
                console.log("Button Clicked! Count:",count+1);
            }}>Click me</button>
        </div>
    );
}
export default Counter;


/* import { useState } from "react";
function Shows(){
    const [show,setShow]=useState(0);
    return (
        <div>
            {show && <h1>Hello World!</h1>}

            <button onClick={()=>{
                if(show===true){
                    setShow(false);
                }
                else{
                    setShow(true);
                }
            }}>Click Meeeeeeee</button>
        </div>
    )
}
export default Shows; */