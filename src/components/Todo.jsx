import { useContext } from "react";
import { MdDeleteForever } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
import TodoContext from "../context/TodoContext";
import { useState } from "react";
import { IoCheckmarkCircle } from "react-icons/io5";


const Todo = ({ todo }) => {

    const [isEditing, setIsEditing] = useState(false);
    const [editedValue, setEditedValue] = useState(todo.text);

    const { allTodos, setAllTodos } = useContext(TodoContext);

    const handleDelete = () => {
        setAllTodos(allTodos.filter(t => t.id != todo.id))
    }

    const handleUpdateTodo = () =>{
        const newArr = allTodos.map(t => {
            if(t.id == todo.id){
               const updatedTodo = {
                    ...t,
                    text: editedValue
               }
               return updatedTodo;
            } else{
                return t;
            }
        })
        setAllTodos(newArr);
        setIsEditing(false);
    }

    return (
        <div className='p-4 rounded-xl flex justify-between items-center bg-blue-100 mb-4'>

            {
                isEditing
                    ? <div>
                        <input type="text" className="border bg-white text-2xl p-1"
                        onChange={e => setEditedValue(e.target.value)} 
                        value={editedValue} />
                    </div>
                    : <div className="text-2xl"> {todo.text}</div>
            }

            <div>
                {
                    isEditing
                        ? <button type="button" className='p-2 bg-green-100 text-green-600 rounded-xl font-bold text-xl cursor-pointer' onClick={handleUpdateTodo}><IoCheckmarkCircle /></button>
                        : <button type="button" className='p-2 bg-yellow-100 text-yellow-600 rounded-xl font-bold text-xl cursor-pointer' onClick={() => setIsEditing(true)}><FaEdit /></button>
                }

                <button type="button" className='p-2 bg-red-100 text-red-600 rounded-xl font-bold text-xl cursor-pointer' onClick={handleDelete}><MdDeleteForever /></button>
            </div>
        </div>
    )
}

export default Todo