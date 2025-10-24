import { useState } from "react"

function UseState(){
    const [count,setCount]=useState(0);
    return (
        <div>
            <h1>Count: {count}!</h1>
            <button onClick={()=>{
                console.log("Button Clicked");
                setCount(count+1)
                }}>click me</button>
        </div>

    );
}
export default UseState;