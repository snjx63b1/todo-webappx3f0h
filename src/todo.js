import { useState } from 'react'
import { useStorage } from './localstorage'
export function todoList() {
  //
  // Todo List main logic part
  //
  const [task, setTask] = useState("")
  const [todos, setTodos] = useStorage("todos",[])
  
  const addTask = (id) => {
    id.preventDefault()

    if(task.trim() === "") return;
    const newTodo = {
      id:Date.now(),
      text:task.trim(),
      completed: false,
    }   
    setTodos((prevTodo) => [...prevTodo, newTodo])
    setTask("")
  }

  // Toggle mark as complete
  const toggleTask = (id) => {
    setTodos(todos.map((todo) => 
      todo.id === id ? { ...todo, completed : !todo.completed } :todo
    ))
  }

  // Delete a Task
  const deleteTask = (id) => {
    setTodos((prevTodo) => 
      prevTodo.filter((todo => todo.id !== id))
    )
  } 


  return {
    task,setTask,todos,setTodos,
    addTask,toggleTask,deleteTask
  } 

}

