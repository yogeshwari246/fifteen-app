
import { useState } from 'react'

const AddTodo = () => {

    const [userInput, setUserInput] = useState('');

    return (
        <div className='my-10'>
            <input type="text" className='text-3xl p-2 rounded-xl w-full border mb-5' placeholder='Type todo here..' onChange={e => setUserInput(e.target.value)} />

            <div className="text-center">
                <button type="button" className='bg-blue-400 text-2xl p-2 rounded-xl cursor-pointer'>Add</button>
            </div>
        </div>
    )
}

export default AddTodo