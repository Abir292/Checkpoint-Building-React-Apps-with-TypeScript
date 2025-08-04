import React from 'react'
import { Interface } from 'readline';
import { Todo } from '../App';

interface Props{
todo:string;
settodo:React.Dispatch<React.SetStateAction<string>>;
todos: Todo[];
settodos:React.Dispatch<React.SetStateAction<Todo[]>>;

}
const InputFieled = ({todo , settodo , todos , settodos }: Props)  => {

    const handleadd = () => {

        settodos([...todos, {id:Math.random() , todo} ])
    }
  return (
    <div  className='input'>
<input  type="text" placeholder='add task'  onChange={(e)=>settodo(e.target.value)}/>
<button onClick={()=> handleadd()}>Add</button>

    </div>
  )
}

export default InputFieled