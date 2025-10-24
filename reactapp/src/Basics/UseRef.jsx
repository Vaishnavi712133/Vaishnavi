import { useRef } from "react"

function UseRef(){
    const inputref=useRef();

    function focusInput(){
        console.log("Button Cliked!");
        console.log("Input element:", inputref.current);
        inputref.current.focus();
    }
    return(
        <div>
            <input ref={inputref} placeholder="Type something......."/>
            <button onClick={focusInput} >Foucs Input</button>
            </div>
    );
}
export default UseRef;