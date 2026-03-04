import React from 'react'

const Navbar = () => {

   const count = useSelector(state => state.counter.value);
  return (
    <nav className='flex items-center justify-between px-7 bg-slate-900 text-white'>
        <ul className='flex items-center gap-8 text-2xl py-4'>
            <li>CounterApp</li>
            <li>TodoApp</li>
        </ul>
        <ul>
            <li>Count: {count}</li>
            <li>All Todos: 10</li>
            <li>Completed: 4</li>
        </ul>
    </nav>
  )
}

export default Navbar