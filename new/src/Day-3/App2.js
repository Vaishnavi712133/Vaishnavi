 /* function App2(){
     return ( 
        <div>
             -------- -------------------------------------------------------            
              <h1>Hii........</h1>         
              </div>
    ) 
 }
 export default App2;  */

import React from 'react'

/* function App2() {
  return (
    <div>
      <img src="/cat.jpeg"
      alt="Cat"
      width="300"/>
    </div>
  );
}

export default App2; */

import React, { useState } from 'react';

function App2() {
  const [darkMode, setDarkMode] = useState(true); // ✅ define darkMode

  return (
    <div
      style={darkMode ? { background: "black", color: "white", height: "100vh" } 
                      : { backgroundColor: "white", color: "black", height: "100vh" }}
    >
      <h1>{darkMode ? "Dark Mode" : "Light Mode"}</h1>
      <button onClick={() => setDarkMode(!darkMode)}>
        Toggle Mode
      </button>
    </div>
  );
}

export default App2;
