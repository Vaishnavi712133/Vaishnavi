// Functional Component Example with useEffect for Mount/Unmount Logging

import { useEffect, useState } from "react";

function App2(props) {
    const[count,setCount]=useState(0);
  useEffect(() => {
    console.log("App2 Component is Mounted"); // Did Mount

    // Cleanup function: Runs on unmount 
    /* return () => {
      console.log("App2 is Unmounted"); // Will Unmount
    }; */
    console.log("Something is updated!")
  }, [count]); 

  return (
    <div>
      <h1 className="mugu">Hello from Funtion Components {count}</h1>
      <button className="vaishu" onClick={()=>setCount(count+1)}>update</button>
      
    </div>
  );
}

export default App2;


