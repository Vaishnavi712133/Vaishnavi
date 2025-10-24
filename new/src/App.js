/* import Button from "./componentes/Button";

function App(){
    return (
        <div>
            <h1>HelloWorld</h1>
            
            <Button title={"Welcome back"} discription={"Amazing"}></Button>
            <Button title={"Anyting"} discription={"Somthing"}></Button>
             
        </div>
    )
}
export default App;
 */

            /* {Button()}
            {Button()}
            {Button()}
            {Button()}
            {Button()} */

// PROPS
/* import { useState } from "react";
import Button from "./DAY7/Button";
import GlobProvider from './context/Globcontext';

function App() {
  const [name, setName] = useState("Dev");

  return (
    <GlobProvider>
      <div>
        <h1>Hello, {name}</h1>
        

        Pass setName to Button if you want to change state
        <Button
          title="Click Me"
          description="Change Name"
          setName={setName}
        />
      </div>
    </GlobProvider>
  );
}
export default App; */


//1.Create a TodoListManager.js File inside src/components
//2.Render that file inside App.js file.
//3.Create all the required states with the help of useState() in App.js File and Pass it inside context and use inside TodoListManager.js file with the help of useContext() Hook.

/* import React, { useState, createContext } from "react";
import TodoListManager from "./DAY-8/TodoListManager";


export const TodoContext = createContext();

function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  return (
    <TodoContext.Provider value={{ todos, setTodos, text, setText }}>
      <h2>Todo List</h2>
      <TodoListManager/>
    </TodoContext.Provider>
  );
}

export default App; */
/* 
import React, { useState } from 'react'
import TodoListManager from './DAY-8/TodoListManager'
import { createContext } from 'react';
export const TodoContext=createContext();

function App() {
  const [inputValue,setInputvalue]=useState();
  const [list,setList]=useState(["Go to Gym"]);

  let valueobj={
    inputValue:inputValue,
    setInputvalue:setInputvalue,
    list:list,
    setList:setList
  }
  return (
    <TodoContext.Provider value={valueobj}>
      <TodoListManager/>
    </TodoContext.Provider>
      
    
  )
}

export default App


 */
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './Pages/Home';
import About from './Pages/About';

function App() {
  return (
    <Router>
      <div>
        <nav>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
          </ul>
        </nav>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;