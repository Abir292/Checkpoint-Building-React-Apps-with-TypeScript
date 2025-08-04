import React from 'react';
import './App.css';
import InputFieled from './Components/InputFieled';
import { useState } from 'react';
import TodoList from './Components/TodoList';


 export interface Todo{
  id:number,
  todo:string
}
const App: React.FC=()=> {

  const [todo, settodo] = useState<string>("");
  
  const [todos, settodos] = useState<Todo[]>([])

  console.log(todos)
  return (
    <div className="App"  >
      <h1>Todo App</h1>
      <InputFieled todo={todo}  settodo={settodo}  todos={todos}  settodos={settodos}/>
      <TodoList  todos={todos}/>
    </div>
  );
}

export default App;
