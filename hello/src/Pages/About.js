import React from "react";
import { useEffect } from "react";
import {Link, useNavigate} from "react-router-dom"
import {LazyLoadImage} from "react-lazy-load-image-component"
import 'react-lazy-load-image-component/src/effects/blur.css';
function About() {
  //const navigate=useNavigate()
 /*  useEffect(()=>{
    setTimeout(() => {
      navigate("/")
    }, 5000);
},[]) */
  return (
    <div style={{background:'#cbf1feff'}}>
      <h1  className="vaishu">About Page</h1>
      <LazyLoadImage src="/logo192.png" effect="blur" wrapperProps={{style:{transitionDelay:"ls"}}}/>
      <br></br>
      <Link className="mugu" to='/'>Navigate to Home  </Link> 
      
    </div>
  );
}

export default About;
  