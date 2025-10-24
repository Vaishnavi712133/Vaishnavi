import React from "react";
import { useEffect } from "react";
import {Link, useNavigate} from "react-router-dom"
function About() {
  const navigate=useNavigate()
  useEffect(()=>{
    setTimeout(() => {
      navigate("/")
    }, 5000);
  },[])
  return (
    <div>
      <h1>About Page</h1>
      <Link to='/'>Home page link </Link>
      
    </div>
  );
}

export default About;
