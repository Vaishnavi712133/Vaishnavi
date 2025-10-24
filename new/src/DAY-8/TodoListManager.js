import React, { useContext } from "react";
import { TodoContext } from "../App";

function TodoListManager() {
  const { todos, setTodos, text, setText } = useContext(TodoContext);

  const addTodo = () => {
    if (text) setTodos([...todos, text]);
    setText("");
  };

  return (
    <div>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <button onClick={addTodo}> Add </button>
      <ul>{todos.map((t, i) => <li key={i}>{t}</li>)}</ul>
    </div>
  );
}

export default TodoListManager;

/* import React from 'react'
import { useContext } from 'react'
import { TodoContext } from '../
App'
function TodoListManager() {
  return (
    <div>
      <h1>Hello Manager</h1>
      <input type='text' placeholder='Add text' onChange={(e)=>{
        useContext.setInputValue(e.target.value);
      }}/>
      <button onClick={()=>{
        context.setList([...context.list,context.setInputValue])
      }}>On Change</button>
      <ol>
        {context.list.map((item)=>{
            return <li>{item}</li>
        })}
      </ol>
    </div>
  )
}

export default TodoListManager
 */