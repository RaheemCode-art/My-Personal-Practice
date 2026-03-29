import React, { useState } from 'react'

function MyTodolist() {
    const [inputText, setInputText] = useState("")
    const [list, setList] = useState([ ])
    const addTask = ()=>{
        setList([...list, inputText])
        setInputText("")


    }
  return (
    
    <div className="todo-list">
      <h1>To do list</h1>
    <input value={inputText} onChange={(e)=>setInputText(e.target.value)} type="text" className="todo-input" />
    <button onClick={addTask} className="todo-button">Add Task</button>
    {list.map((task, index) =>(
        <h3 key={index} className="todo-item">{index + 1}.{task} </h3>
    ))}

      
    </div>
  )
}

export default MyTodolist
