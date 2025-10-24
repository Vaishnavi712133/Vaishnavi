/* import React from 'react'
import {BrowserRouter,Routes,Route} from "react-router-dom"
import Home from './Pages/Home';
import About from './Pages/About';

function App() {
  return (
    <BrowserRouter>
    <Routes>
    <Route path='/' element={<Home/>}/>
    <Route path='/about' element={<About/>}/>
    </Routes>
    </BrowserRouter>
  );
}

export default App; */
/* 
import React, { useState } from 'react'

function App() {
  const name=ProcessingInstruction.env.REACT_APP_NAME
  const counter=Number(ProcessingInstruction.env.REACT_APP_COUNT)
  console.log(name);
  const [count,setCount]=useState()
  return (
    <div>
      counter
    </div>
  )
}
export default App */
import React, { useEffect, useState } from 'react'

function App() {
  const [imgData, setImgData] = useState("");

  async function getData() {
    try {
      const response = await fetch("https://api.thecatapi.com/v1/images/search"); // Example API for cat images; replace with your desired API URL
      const data = await response.json();
      console.log(data[0].url);
      setImgData(data[0].url);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  }

  useEffect(() => {
    getData();
  }, []);

  return (
    <div>
      {imgData ? (
        <img src={imgData} alt="Fetched Image" style={{ maxWidth: '100%', height: 'auto' }} />
      ) : (
        <p>Loading image...</p>
      )}
    </div>
  );
}

export default App;