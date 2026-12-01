import { useState } from "react"
import { todoList } from "./todo"
import "./App.css"

function App() {
  const [open, setOpen] = useState(false)
  
  const{
    task,setTask,
    todos,
    addTask,toggleTask,deleteTask
  } = todoList()
  
  return (
    <>
    <nav className="navbar" >
    <a className="navbar-brand"> Todo-List webx3f0h </a>
    <button className="navbar-toggle"
      aria-label="Toggle menu"
      aria-expand={open}
      onClick={() => setOpen(!open)}
    >
      {open ? "x" : "☰"}
    </button>
      
    <ul className={`navbar-links ${open ? "open" : " "}`}>
      <li> <a href="https://github.com/snjx63b1">  About </a> </li>
      <li> <a href="https://github.com/snjx63b1/todo-webappx3f0h"> github </a> </li>
    </ul>
    </nav>

    <br />
    <br />
    
    <div className="container">
      
        <h1> TodoList : Create your task </h1>
        <br/>
        <div >
          <input type="text" 
            placeholder="Enter a task"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            style={{border:"none"}} className="input-text"
          />
          <br />
          <br />
          <button onClick={addTask} className="add-btn" >
            Add +
          </button>
        </div>
      
          <p> Add your first task </p>
  
        <br/>
      <div className="task-list" style={{backgroundColor:"#1d2269"}}>
      <h1 className="task-title"> Task list </h1>
      <br />
        
      <ul className="todo-list" >
        { todos.map((todo) => (        
          <li key={todo.id} className="todo-item" > 

          <input type="checkbox" checked={todo.completed} onChange={() => toggleTask(todo.id)} />
          <span className={`todo-text ${todo.completed ? "done":" "}`}> 
            {todo.text} 
          </span>
          <button className="todo-delete" onClick={() => deleteTask(todo.id)} > x </button>
          <br />
            
          </li>
            )
        )}
      </ul>
        
      </div>
      <br/>
    </div>
    <br/>
    <footer>
      Made with <a href="https://vite.dev/"style={{color:"#c5db20ff", textDecoration:"none"}} > vite </a> + <a href="https://react.dev/" style={{color:"#c5db20ff",textDecoration:"none"}} > React </a>
    </footer>

    </>
  )
}

export default App
