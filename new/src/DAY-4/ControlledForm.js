/* import { useState } from "react"


function ControlledForm() {
    let [fullname,setFullname]=useState("");
  return (
    <div>
        <form onSubmit={(event)=>{
            console.log(fullname);

        }}>
            <input placeholder='Full name' onChange={(event)=>{
                console.log(event.target.value);

            }}/>

        </form>
    </div>
  )
}

export default ControlledForm;
 */

/* import { useState } from "react"
function ControlledForm(){
    const [formData,setfromData]=useState({
        fullname:"",
        email:"",
        age:15
    })
    return(
        <div>
            <form>
                <input type="text" placeholder="Enter Name" name="fullname" value={formData.fullname}
                onChange={(event)=>{
                    setfromData({
                        ...formData,
                        fullname:event.target.value
                    })

                }}/>
                <input type="email" placeholder="Enter Email" name="email" value={formData.email}
                onChange={(event)=>{
                    setfromData({
                        ...formData,
                        email:event.target.value
                    })

                }}/>
                <input type="number" placeholder="Enter Age" name="age" value={formData.age}
                onChange={(event)=>{
                    setfromData({
                        ...formData,
                        age:event.target.value
                    })

                }}/>
            </form>
            <button onClick={()=>{
                console.log(formData)
            }}>Click me</button>
            
        </div>
    )
}
export default ControlledForm;  */
 



import { useState } from "react"
function ControlledForm(){
    const [formData,setfromData]=useState({
        fullname:"",
        email:"",
        age:15,
    });
    const [error,setError]=useState({
        fullnameError:"",
        emailError:"",
        ageError:"",
    })

    function handleChange(event){
        /* console.log(event.target.name)
        console.log(event.target.value) */
        setfromData({
            ...formData,
            [event.target.name]:event.target.value
        });
    }
      function handleSubmit(event) {
        event.preventDefault();
        let newError={};
        if(formData.fullname.length===0){
            newError.fullnameError="Fullname is Required"
        }
        if(formData.email.length===0){
            newError.fullnameError="Email is Required"
        }
        if(formData.age===0){
            newError.fullnameError="Age is Required"
        }
        setError(newError);

       /*  console.log(formData);

        if(formData.fullname.length === 0){
            console.log("Inside Full name IF Conditon")
            setError({...error,fullnameError:"Full name is required"});
            console.log(error);
        }
        if(formData.email.length === 0){
            setError({...error,emailError:"Email is required"});
        }
 */
    }
    return(
        <div>
            <form  onSubmit={handleSubmit}>
                <input 
                type="text " 
                placeholder="Enter Name" 
                name="fullname" 
                value={formData.fullname}
                onChange={handleChange}/>
                <p>{error.fullnameError.length > 0 ? error.fullnameError:null}</p>
                <input 
                type="email" 
                placeholder="Enter Email" 
                name="email" 
                value={formData.email}
                onChange={handleChange}/>
                <p>{error.emailError.length > 0 ? error.emailError : null}</p>
                <input 
                type="number" 
                placeholder="Enter number" 
                name="number" 
                value={formData.error}
                onChange={handleChange}/>

                <input type="number" placeholder="Enter Age" name="age" value={formData.age}
                onChange={handleChange}/>
            </form>
            <button className="vas" onClick={()=>{
                console.log(formData)
            }}>Click me</button>
            
        </div>
    )
}
export default ControlledForm;
